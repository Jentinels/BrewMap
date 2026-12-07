import React, { useState } from "react";
import { api, errorMessage } from "../api";
import { Banner, Button, Field, Screen, Text, Title } from "../ui";

export default function ResetPasswordScreen({ route }) {
  const token = route.params?.token;
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);

  const submit = async () => {
    setError("");
    if (password !== confirmation) return setError("The passwords do not match.");
    setBusy(true);
    try {
      await api.resetPassword(token, password);
      setComplete(true);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <Title>Reset password</Title>
      {error ? <Banner tone="error">{error}</Banner> : null}
      {!token ? (
        <Banner tone="error">This reset link is incomplete. Request a new one from the login screen.</Banner>
      ) : complete ? (
        <Text>Your password has been changed. You can now log in with the new password.</Text>
      ) : (
        <>
          <Field label="New password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" placeholder="At least 8 characters" />
          <Field label="Confirm new password" value={confirmation} onChangeText={setConfirmation} secureTextEntry autoCapitalize="none" />
          <Button label="Save new password" onPress={submit} loading={busy} disabled={password.length < 8 || !confirmation} />
        </>
      )}
    </Screen>
  );
}
