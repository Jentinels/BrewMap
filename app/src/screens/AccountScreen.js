import React, { useEffect, useState } from "react";
import { Button, Card, Screen, Tag, Text, Title, Banner } from "../ui";
import { API_URL, OFFLINE_DEMO } from "../config";
import { useAuth } from "../auth";
import { space } from "../theme";
import { disableAnnouncementPush, enableAnnouncementPush, getSavedPushToken, remotePushUnavailableInExpoGo } from "../push";

const ROLE = { user: "Cafe-goer", owner: "Cafe owner", admin: "Administrator" };

// Account tab, shared by every role.
export default function AccountScreen() {
  const { user, logout, exitGuest } = useAuth();
  const [pushEnabled, setPushEnabled] = useState(false);
  const [pushBusy, setPushBusy] = useState(false);
  const [pushError, setPushError] = useState("");

  useEffect(() => {
    if (OFFLINE_DEMO || remotePushUnavailableInExpoGo || user?.role !== "user") return;
    getSavedPushToken().then((token) => setPushEnabled(!!token)).catch((error) => setPushError(error.message));
  }, [user?.id, user?.role]);

  const togglePush = async () => {
    setPushBusy(true);
    setPushError("");
    try {
      if (pushEnabled) await disableAnnouncementPush();
      else await enableAnnouncementPush();
      setPushEnabled(!pushEnabled);
    } catch (error) {
      setPushError(error.message || "Could not update notification settings.");
    } finally {
      setPushBusy(false);
    }
  };

  return (
    <Screen>
      <Title>Account</Title>
      {user ? (
        <>
          <Card>
            <Text bold size={18}>{user.name}</Text>
            <Text muted style={{ marginBottom: space.sm }}>{user.email}</Text>
            <Tag label={ROLE[user.role]} />
          </Card>
          {OFFLINE_DEMO ? <Banner tone="warn">Offline demo: your cafes, favorites, and edits stay on this phone. Push notifications, password recovery, and delivery links need internet.</Banner> : null}
          {user.role === "user" ? (
            remotePushUnavailableInExpoGo ? (
              <Banner tone="warn">Remote cafe announcements require an Android development build. Announcements remain available on cafe profiles in Expo Go.</Banner>
            ) : !OFFLINE_DEMO ? <>
              {pushError ? <Banner tone="error">{pushError}</Banner> : null}
              <Button
                label={pushEnabled ? "Turn off cafe announcements" : "Enable cafe announcements"}
                kind="secondary"
                onPress={togglePush}
                loading={pushBusy}
                style={{ marginBottom: space.md }}
              />
              <Text size={12} muted style={{ marginBottom: space.md }}>Only cafes you’ve favorited can send you announcement notifications.</Text>
            </> : null
          ) : null}
          <Button label="Log out" kind="secondary" onPress={logout} />
        </>
      ) : (
        <>
          <Text muted style={{ marginBottom: space.md }}>You are browsing as a guest. Log in to save favorites and write reviews.</Text>
          <Button label="Log in or create account" onPress={exitGuest} />
        </>
      )}
      {!OFFLINE_DEMO ? <Text size={11} muted style={{ marginTop: space.xl }}>Server: {API_URL}</Text> : null}
    </Screen>
  );
}
