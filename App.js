import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = ["Reading", "Gaming", "Basketball", "Cooking"];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3a3a3a" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.profileImage} accessibilityLabel="Male profile icon">
          <View style={styles.avatarHead} />
          <View style={styles.avatarBody} />
        </View>
        <Text style={styles.name}>Einre jhay timotyfiloteo</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.paragraph}>
          Hi! I am a second-year IT student who loves building mobile apps and
          learning new tools. I enjoy turning ideas into working projects, and
          I am currently learning React Native and MongoDB. My goal is to
          become a full-stack developer who can build apps people actually use.
          In my free time I like to explore new technologies, watch tutorials,
          and practice by making small projects with my classmates.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        {hobbies.map((hobby) => (
          <Text key={hobby} style={styles.hobby}>
            {"\u2022"} {hobby}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        <Image
          source={{ uri: "https://picsum.photos/300/200" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Einre jhay timotyfiloteo</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#3a3a3a" },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    backgroundColor: "#3a3a3a",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "flex-end",
    overflow: "hidden",
    marginBottom: 12,
  },
  avatarHead: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#3a3a3a",
    marginBottom: 4,
  },
  avatarBody: {
    width: 62,
    height: 34,
    borderTopLeftRadius: 31,
    borderTopRightRadius: 31,
    backgroundColor: "#3a3a3a",
  },
  name: { fontSize: 22, fontWeight: "bold", color: "#ffffff" },
  course: { fontSize: 14, color: "#cccccc", marginTop: 4 },
  body: { flex: 1, backgroundColor: "#f4f4f4" },
  bodyContent: { padding: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: { fontSize: 14, color: "#444444", lineHeight: 20 },
  hobby: { fontSize: 14, color: "#444444", marginVertical: 2 },
  onlineImage: { width: 300, height: 200, borderRadius: 10, marginBottom: 24 },
  footer: {
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3a3a3a",
  },
  footerText: { fontSize: 12, color: "#ffffff" },
});