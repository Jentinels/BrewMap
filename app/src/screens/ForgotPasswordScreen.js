import React, { useState } from "react";
import { api, errorMessage } from "../api";
import { Banner, Button, Field, Screen, Text, Title } from "../ui";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await api.requestPasswordReset(email.trim());
      setSent(true);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <Title>Forgot password?</Title>
      {error ? <Banner tone="error">{error}</Banner> : null}
      {sent ? (
        <Text>If an account exists for that email, a password reset link has been sent.</Text>
      ) : (
        <>
          <Text muted style={{ marginBottom: 16 }}>Enter your account email and we’ll send you a reset link.</Text>
          <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
          <Button label="Send reset link" onPress={submit} loading={busy} disabled={!email.trim()} />
        </>
      )}
    </Screen>
  );
}
