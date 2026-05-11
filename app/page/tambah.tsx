import { Link } from "expo-router";
import { Text } from "@react-navigation/elements";
import {
  Image,
  StyleSheet,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useState } from "react";

export default function TambahKamar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [namaKamar, setNamaKamar] = useState("");
  const [harga, setHarga] = useState("");
  const [hargaPromo, setHargaPromo] = useState("");
  const [status, setStatus] = useState("");
  const [ukuran, setUkuran] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const handleTambah = (): void => {
    if (!namaKamar || !harga || !status || !ukuran) {
      Alert.alert("Error", "Semua field harus diisi!");
      return;
    }
    Alert.alert("Sukses", "Kamar berhasil ditambahkan!");
    // Reset form
    setNamaKamar("");
    setHarga("");
    setHargaPromo("");
    setStatus("");
    setUkuran("");
    setDeskripsi("");
  }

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

      <View style={styles.headerSection}>
        <Text style={styles.pageTitle}>Tambah Kamar</Text>
      </View>

      <ScrollView style={{ margin: 20, marginBottom: 100 }}>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Nama Kamar</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: Standard Room"
            value={namaKamar}
            onChangeText={setNamaKamar}
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Harga</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 5999"
            value={harga}
            onChangeText={setHarga}
            keyboardType="numeric"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Harga Promo (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 4999"
            value={hargaPromo}
            onChangeText={setHargaPromo}
            keyboardType="numeric"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Status</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: available atau not available"
            value={status}
            onChangeText={setStatus}
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Ukuran (m2)</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 5.68"
            value={ukuran}
            onChangeText={setUkuran}
            keyboardType="decimal-pad"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Deskripsi (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Masukkan deskripsi kamar"
            value={deskripsi}
            onChangeText={setDeskripsi}
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
          />

          <TouchableOpacity
            style={styles.buttonTambah}
            onPress={handleTambah}
          >
            <Text style={styles.buttonText}>Tambah Kamar</Text>
          </TouchableOpacity>

          <Link href={"./dashboard"} style={{ alignSelf: "center", marginTop: 15 }}>
            <Text style={styles.buttonBatal}>Kembali</Text>
          </Link>
        </View>
      </ScrollView>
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
  navTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E9EFEC",
  },
  logo: {
    width: 60,
    height: 60,
  },
  formContainer: {
    backgroundColor: "#6A9C89",
    borderRadius: 10,
    padding: 20,
    marginTop: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#E9EFEC",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    height: 45,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 14,
    color: "#333",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: 10,
  },
  buttonTambah: {
    backgroundColor: "#0D897A",
    borderRadius: 8,
    paddingVertical: 12,
    marginTop: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fff",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  buttonBatal: {
    fontSize: 14,
    color: "#fff",
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#8B5A5A",
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "transparent",
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#16423C",
  },
});
