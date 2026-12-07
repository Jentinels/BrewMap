import { Router } from "express";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { rateLimit } from "express-rate-limit";
import { PasswordReset, User } from "../models.js";
import { forgotPasswordSchema, loginSchema, pushTokenSchema, registerSchema, resetPasswordSchema } from "../schemas.js";
import { publicUser, requireAuth, signToken } from "../middleware.js";
import { isEmailConfigured, sendPasswordResetEmail } from "../email.js";

const router = Router();
const forgotPasswordLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});
const resetPasswordLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

router.post("/register", async (req, res) => {
  const body = registerSchema.parse(req.body);
  if (await User.exists({ email: body.email })) return res.status(409).json({ error: "That email is already registered" });
  const user = await User.create({ name: body.name, email: body.email, role: body.role, passwordHash: await bcrypt.hash(body.password, 10) });
  res.status(201).json({ token: signToken(user), user: publicUser(user) });
});

router.post("/login", async (req, res) => {
  const body = loginSchema.parse(req.body);
  const user = await User.findOne({ email: body.email });
  const ok = user && !user.disabled && (await bcrypt.compare(body.password, user.passwordHash));
  if (!ok) return res.status(401).json({ error: "Wrong email or password" });
  res.json({ token: signToken(user), user: publicUser(user) });
});

router.post("/forgot-password", forgotPasswordLimit, async (req, res) => {
  const { email } = forgotPasswordSchema.parse(req.body);
  if (!isEmailConfigured()) return res.status(503).json({ error: "Password recovery is not configured on this server" });

  const user = await User.findOne({ email, disabled: false });
  if (user) {
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await PasswordReset.deleteMany({ user: user._id });
    await PasswordReset.create({ user: user._id, tokenHash, expiresAt: new Date(Date.now() + 60 * 60 * 1000) });
    try {
      await sendPasswordResetEmail(email, token);
    } catch (error) {
      await PasswordReset.deleteOne({ tokenHash });
      console.error("Could not send BrewMap password reset email", error);
    }
  }
  res.status(202).json({ message: "If an account exists for that email, a reset link has been sent." });
});

router.post("/reset-password", resetPasswordLimit, async (req, res) => {
  const { token, password } = resetPasswordSchema.parse(req.body);
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const reset = await PasswordReset.findOneAndDelete({ tokenHash, expiresAt: { $gt: new Date() } });
  if (!reset) return res.status(400).json({ error: "This password reset link is invalid or expired" });

  const result = await User.updateOne(
    { _id: reset.user, disabled: false },
    { $set: { passwordHash: await bcrypt.hash(password, 10) } },
  );
  await PasswordReset.deleteMany({ user: reset.user });
  if (!result.matchedCount) return res.status(400).json({ error: "This password reset link is invalid or expired" });
  res.json({ message: "Password reset. You can now log in." });
});

router.put("/push-token", requireAuth, async (req, res) => {
  const { token } = pushTokenSchema.parse(req.body);
  await User.updateMany({ _id: { $ne: req.user._id }, pushTokens: token }, { $pull: { pushTokens: token } });
  await User.updateOne({ _id: req.user._id }, { $addToSet: { pushTokens: token } });
  res.status(204).end();
});

router.delete("/push-token", requireAuth, async (req, res) => {
  const { token } = pushTokenSchema.parse(req.body);
  await User.updateOne({ _id: req.user._id }, { $pull: { pushTokens: token } });
  res.status(204).end();
});

router.get("/me", requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

export default router;
