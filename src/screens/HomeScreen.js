import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import * as Notifications from "expo-notifications";

import { registerForPushNotificationsAsync } from "../service/notificationService";

export default function HomeScreen() {
  const [expoPushToken, setExpoPushToken] = useState("");

  const notificationListener = useRef(null);
  const responseListener = useRef(null);

  useEffect(() => {
    registerForPushNotificationsAsync().then((token) => {
      if (token) {
        setExpoPushToken(token);
      }
    });

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Notification received:", notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("Notification response:", response);
      });

    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  async function sendLocalNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "💧 Hydro Reminder",
        body: "Saatnya minum air putih! Tubuh kamu butuh hidrasi sekarang.",
        sound: "water_bubble.wav",
        data: {
          type: "water-reminder",
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
        channelId: "water-reminder",
      },
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>💧</Text>

        <Text style={styles.title}>Hydro Reminder</Text>

        <Text style={styles.subtitle}>
          Aplikasi pengingat minum air berbasis Expo Notification dan Firebase.
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Manfaat Minum Air</Text>
          <Text style={styles.infoText}>
            Jaga tubuh tetap segar, fokus belajar, dan terhindar dari dehidrasi.
          </Text>
        </View>

        <Text style={styles.label}>Expo Push Token:</Text>

        <View style={styles.tokenBox}>
          <Text style={styles.token}>
            {expoPushToken || "Token belum tersedia"}
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={sendLocalNotification}>
          <Text style={styles.buttonText}>Ingatkan Minum Air</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Tekan tombol untuk mengirim notifikasi.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#e0f2fe",
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    fontSize: 72,
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#075985",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#334155",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#f0f9ff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#bae6fd",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0369a1",
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: "#334155",
    lineHeight: 18,
  },
  label: {
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 8,
  },
  tokenBox: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  token: {
    fontSize: 11,
    color: "#475569",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#0284c7",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 999,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 14,
    textAlign: "center",
  },
});
