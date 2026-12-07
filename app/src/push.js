import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { api } from "./api";
import { IS_EXPO_GO } from "./config";

const TOKEN_KEY = "brewmap.pushToken";
export const remotePushUnavailableInExpoGo = Platform.OS === "android" && IS_EXPO_GO;

export async function getSavedPushToken() {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function forgetSavedPushToken() {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

export async function enableAnnouncementPush() {
  if (remotePushUnavailableInExpoGo) {
    throw new Error("Remote cafe announcements are not supported in Expo Go on Android. Use an Android development build to enable push notifications.");
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("announcements", {
      name: "Cafe announcements",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const current = await Notifications.getPermissionsAsync();
  const permission = current.status === "granted" ? current : await Notifications.requestPermissionsAsync();
  if (permission.status !== "granted") throw new Error("Allow notifications in your device settings to receive cafe announcements.");

  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) throw new Error("The Expo project ID is missing from this app build.");
  const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
  await api.registerPushToken(token);
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function disableAnnouncementPush() {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) await api.unregisterPushToken(token);
  await forgetSavedPushToken();
}
