import { Drawer } from "expo-router/drawer";
// import { View, Image } from "react-native"; 
export default function RootLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: "#16423C" },
        headerTintColor: "#fff",
        drawerActiveTintColor: "#6A9C89",
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        options={{
          title: "Dashboard",
        }}
      />
      <Drawer.Screen
        name="Tambah"
        options={{
          title: "Tambah",
        }}
      />
      <Drawer.Screen
        name="Logout"
        options={{
          title: "Logout",
        }}
      />
      <Drawer.Screen
        name="Hapus"
        options={{
          drawerItemStyle: {display: 'none'},
        }}
      />

    </Drawer>
  );
}
