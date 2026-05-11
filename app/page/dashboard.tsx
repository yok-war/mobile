import { Link } from "expo-router";
import { Text } from "@react-navigation/elements";
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import React, { useState, useMemo, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import RoomCard from "../components/RoomCard";


export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  const [rooms, setRooms] = useState([
    {
      id: "r1",
      name: "Standard Room",
      price: "Rp. 5.999",
      normalPrice: "Rp. 5.999",
      size: "5.68 m2",
      type: "Standard",
      status: "Available",
      image: require("../../assets/images/amankila.jpg"),
    },
    {
      id: "r2",
      name: "Deluxe Room",
      price: "Rp. 8.500",
      normalPrice: "Rp. 9.000",
      size: "7.20 m2",
      type: "Deluxe",
      status: "Booked",
      image: require("../../assets/images/amankila.jpg"),
    },
    {
      id: "r3",
      name: "Suite",
      price: "Rp. 12.000",
      normalPrice: "Rp. 14.000",
      size: "12.00 m2",
      type: "Suite",
      status: "Available",
      image: require("../../assets/images/amankila.jpg"),
    },
  ]);

  const [rooms2, setRooms2] = useState([
    {
      id: "s1",
      name: "Economy",
      price: "Rp. 3.200",
      normalPrice: "Rp. 3.500",
      size: "4.00 m2",
      type: "Economy",
      status: "Available",
      image: require("../../assets/images/amankila.jpg"),
    },
    {
      id: "s2",
      name: "Family",
      price: "Rp. 10.500",
      normalPrice: "Rp. 12.000",
      size: "14.00 m2",
      type: "Family",
      status: "Available",
      image: require("../../assets/images/amankila.jpg"),
    },
    {
      id: "s3",
      name: "Penthouse",
      price: "Rp. 22.000",
      normalPrice: "Rp. 25.000",
      size: "28.00 m2",
      type: "Premium",
      status: "Booked",
      image: require("../../assets/images/amankila.jpg"),
    },
  ]);

  function handleDelete(id: string) {
    // remove from first list
    setRooms((prev) => prev.filter((r) => r.id !== id));
    // remove from second list
    setRooms2((prev) => prev.filter((r) => r.id !== id));
  }
  const { width } = useWindowDimensions();
  const isTwoCol = width >= 700;
  const [searchText, setSearchText] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchText.trim()), 250);
    return () => clearTimeout(t);
  }, [searchText]);

  const filteredRooms = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return rooms;
    return rooms.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.type || "").toLowerCase().includes(q) ||
        (r.size || "").toLowerCase().includes(q)
    );
  }, [rooms, debouncedQuery]);

  const filteredRooms2 = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return rooms2;
    return rooms2.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.type || "").toLowerCase().includes(q) ||
        (r.size || "").toLowerCase().includes(q)
    );
  }, [rooms2, debouncedQuery]);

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
      <ScrollView contentContainerStyle={{ padding: 20 }} style={{ flex: 1 }}>
        <View style={[styles.searchWrapper, searchFocused && styles.searchFocused]}>
          <Ionicons name="search" size={18} color="#8aaea4" style={styles.searchIcon} />
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Cari kamar, tipe, ukuran..."
            placeholderTextColor="#9aa39a"
            style={styles.searchInput}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")}> 
              <Text style={styles.clearButton}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={[styles.grid, isTwoCol && styles.gridTwo]}>
          {filteredRooms.map((room) => (
              <View key={room.id} style={[styles.gridItem, isTwoCol ? styles.gridItemTwo : styles.gridItemOne]}>
              <RoomCard room={room} onDelete={handleDelete} highlight={debouncedQuery} />
            </View>
          ))}
        </View>

          <Text style={styles.sectionTitle}>Rekomendasi</Text>
          <View style={[styles.grid, isTwoCol && styles.gridTwo]}>
            {filteredRooms2.map((room) => (
              <View key={room.id} style={[styles.gridItem, isTwoCol ? styles.gridItemTwo : styles.gridItemOne]}>
                <RoomCard room={room} onDelete={handleDelete} highlight={debouncedQuery} />
              </View>
            ))}
          </View>
        </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#C4DAD2",
    // alignItems: 'center',
  },
  ptxMin: {
    fontSize: 10,
    color: "#E9EFEC",
    marginLeft: "25%",
  },
  ptx: {
    fontSize: 12,
    color: "#E9EFEC",
    marginLeft: "25%",
  },
  logo: {
    width: 60,
    height: 60,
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
  navLink: {
    paddingHorizontal: 12,
    paddingVertical: 6,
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
  line: {
    display: "flex",
    height: 3,
    width: 30,
    marginVertical: 5,
    backgroundColor: "#E9EFEC",
    borderRadius: 5,
  },
  search: {
    height: 45,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 25,
    color: "#797979",
  },
  /* legacy card removed; modern styles follow */
  text: {
    fontFamily: "arial",
    fontStyle: "italic",
    fontWeight: "bold",
    color: "#E9EFEC",
    fontSize: 18,
    marginHorizontal: 35,
    marginVertical: 20,
  },
  lineCard: {
    width: "90%",
    height: 2,
    backgroundColor: "#fff",
    alignSelf: "center",
  },
  containerInfo: {
    backgroundColor: "#0D897A",
    width: "90%",
    height: 45,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
    borderColor: "#fff",
    borderBlockColor: "white",
    borderWidth: 1,
  },
  info: {
    width: "30%",
  },
  lineInfo: {
    backgroundColor: "white",
    width: 1,
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    height: "80%",
  },
  buttonContainer: {
    width: "100%",
    height: "12%",
    marginRight: 50,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignSelf: "center",
    // backgroundColor: "blue",
    // paddingTop: 8,
  },
  button: {
    fontSize: 15,
    color: "#fff",
    width: 70,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: "red",
  },

  button2: {
    fontSize: 15,
    color: "#fff",
    width: 70,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginLeft: 30,
    borderRadius: 10,
    backgroundColor: "#3488AC",
    alignSelf: "center",
  },
  /* Modern card styles */
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 0,
    marginTop: 24,
    alignSelf: "center",
    // shadow Android
    elevation: 6,
    // shadow iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "transparent",
  },
  roomName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16423C",
  },
  priceBadge: {
    backgroundColor: "#0D897A",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  priceText: {
    color: "#fff",
    fontWeight: "700",
  },
  imageWrap: {
    width: "100%",
    height: 200,
    backgroundColor: "#eee",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  statusPill: {
    position: "absolute",
    left: 12,
    bottom: 12,
    backgroundColor: "rgba(13,137,122,0.95)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  cardBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  infoLeft: {
    flex: 1,
    paddingRight: 8,
  },
  infoCenter: {
    flex: 1,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  infoRight: {
    flex: 1,
    paddingLeft: 8,
    alignItems: "flex-end",
  },
  labelSmall: {
    fontSize: 12,
    color: "#7a7a7a",
  },
  priceSmall: {
    fontSize: 14,
    color: "#16423C",
    fontWeight: "700",
    marginTop: 4,
  },
  sectionTitle: {
    marginTop: 18,
    fontSize: 16,
    fontWeight: "700",
    color: "#16423C",
    marginBottom: 8,
  },
  /* grid / responsive helpers */
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridTwo: {
    gap: 8,
  },
  gridItem: {
    marginBottom: 12,
  },
  gridItemOne: {
    width: "100%",
  },
  gridItemTwo: {
    width: "48%",
  },
  /* search UI */
  searchWrapper: {
    width: "100%",
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 28,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    marginBottom: 12,
  },
  searchFocused: {
    borderWidth: 1,
    borderColor: "#0D897A",
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
    color: "#8aaea4",
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 8,
    color: "#16423C",
  },
  clearButton: {
    fontSize: 16,
    color: "#9aa39a",
    paddingHorizontal: 8,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 12,
    backgroundColor: "#fff",
  },
  btnEdit: {
    backgroundColor: "#0D897A",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnEditText: {
    color: "#fff",
    fontWeight: "700",
  },
  btnDelete: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#e06464",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnDeleteText: {
    color: "#e06464",
    fontWeight: "700",
  },
});
