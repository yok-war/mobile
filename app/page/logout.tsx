import {
  StyleSheet,
  Image,
  Text,
  View,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { useRouter, Link } from "expo-router";
import React, { useState } from "react";

export default function Logout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const navigation = useNavigation();
  const router = useRouter();

  const handleLogout = () => {
    navigation.dispatch(DrawerActions.closeDrawer());
    router.push("/");
  };
  const handleCancel = () => {
    navigation.dispatch(DrawerActions.closeDrawer());
    router.push("/page/dashboard");
  };

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <View>
          <Image
            style={styles.logo}
            source={require("../../assets/images/logo.png")}
          />
        </View>
        <TouchableOpacity
          style={styles.hamburger}
          onPress={() => setMenuOpen(!menuOpen)}
        >
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>
      </View>
      {menuOpen && (
        <View style={styles.navMenu}>
          <TouchableOpacity 
            style={[
              styles.navLinkMobile,
              hoveredMenu === "dashboard" && styles.navLinkHover
            ]}
            onPress={() => {}}
            onPressIn={() => setHoveredMenu("dashboard")}
            onPressOut={() => setHoveredMenu(null)}
          >
            <Link href={"./dashboard"} style={{ width: "100%" }}>
              <Text style={[
                styles.navText,
                hoveredMenu === "dashboard" && styles.navTextHover
              ]}>Dashboard</Text>
            </Link>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.navLinkMobile,
              hoveredMenu === "tambah" && styles.navLinkHover
            ]}
            onPress={() => {}}
            onPressIn={() => setHoveredMenu("tambah")}
            onPressOut={() => setHoveredMenu(null)}
          >
            <Link href={"./tambah"} style={{ width: "100%" }}>
              <Text style={[
                styles.navText,
                hoveredMenu === "tambah" && styles.navTextHover
              ]}>Tambah</Text>
            </Link>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.navLinkMobile,
              hoveredMenu === "logout" && styles.navLinkHover
            ]}
            onPress={() => {}}
            onPressIn={() => setHoveredMenu("logout")}
            onPressOut={() => setHoveredMenu(null)}
          >
            <Link href={"./logout"} style={{ width: "100%" }}>
              <Text style={[
                styles.navText,
                hoveredMenu === "logout" && styles.navTextHover
              ]}>Logout</Text>
            </Link>
          </TouchableOpacity>
        </View>
      )}
      <View style={styles.contentContainer}>
        <View style={styles.card}>
          <Text style={styles.text}>Yakin Ingin Keluar?</Text>
          <View style={styles.btnContainer}>
            <Pressable onPress={handleLogout}>
              <Text
                style={{
                  backgroundColor: "#b70300ff",
                  color: "#fff",
                  alignSelf: "center",
                  paddingHorizontal: 20,
                  paddingVertical: 8,
                  borderRadius: 50,
                }}
              >
                Logout
              </Text>
            </Pressable>
            <Pressable onPress={handleCancel}>
              <Text
                style={{
                  backgroundColor: "#006925ff",
                  color: "#fff",
                  alignSelf: "center",
                  paddingHorizontal: 26,
                  paddingVertical: 8,
                  borderRadius: 50,
                }}
              >
                Batal
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#C4DAD2",
  },
  navbar: {
    height: "8%",
    width: "100%",
    padding: "5%",
    backgroundColor: "#16423C",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  navMenu: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#16423C",
    paddingVertical: 10,
    paddingHorizontal: 0,
    gap: 0,
    width: "50%",
    position: "absolute",
    right: -10,
    top: "8%",
    zIndex: 1000,
    height: "auto",
    borderRadius: 10,
  },
  navLinkMobile: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#16423C",
  },
  navLinkHover: {
    backgroundColor: "#0D897A",
  },
  navText: {
    fontSize: 14,
    color: "#E9EFEC",
    fontWeight: "500",
  },
  navTextHover: {
    color: "#FFD700",
  },
  hamburger: {
    padding: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  hamburgerLine: {
    width: 25,
    height: 3,
    backgroundColor: "#E9EFEC",
    borderRadius: 2,
  },
  logo: {
    width: 60,
    height: 60,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  btnContainer: {
    width: 250,
    justifyContent: "space-evenly",
    flexDirection: "row",
    marginTop: 50,
  },
  card: {
    marginTop: -80,
    height: 300,
    width: 300,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "500",
  },
});
