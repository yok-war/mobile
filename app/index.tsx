import {
  StyleSheet,
  Image,
  Text,
  View,
  TextInput,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Index() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validUsername = "admin";
  const validPassword = "123";

  const handleLogin = () => {
    if (username === validUsername && password === validPassword) {
      setMessage("Login success");
      setTimeout(() => {
        router.replace("/page/dashboard");
      }, 1800);
    } else {
      setMessage("username or passowrd is wrong");
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.loginContainer}>
        <Image
          style={{ width: "25%", height: "25%", alignSelf: "center" }}
          source={require("../assets/images/logo.png")}
        />
        <Text style={styles.textBold}>Login</Text>
        <Text style={styles.text}>Login as admin to Adita Hotels</Text>
        <TextInput
          style={styles.input}
          placeholder="username"
          value={username}
          onChangeText={setUsername}
        ></TextInput>
        <TextInput
          style={styles.input}
          placeholder="password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        ></TextInput>
        <Pressable style={styles.button} onPress={handleLogin}>
          <Text
            style={{ color: "#fff", fontWeight: "bold", alignSelf: "center" }}
          >
            Login
          </Text>
        </Pressable>
        {message ? (
          <Text
            style={{ textAlign: "center", color: "#dadadaff", marginTop: "5%" }}
          >
            {message}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#175a51ff",
    alignItems: "center",
    justifyContent: "center",
  },
  loginContainer: {
    marginTop: -50,
    width: "85%",
    minHeight: 500,
    maxHeight: 800,
    backgroundColor: "#16423C",
    borderRadius: 10,
    alignContent: "center",
  },
  textBold: {
    color: "#E9EFEC",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  text: {
    textAlign: "center",
    color: "#E9EFEC",
    marginBottom: "10%",
  },
  button: {
    marginTop: "10%",
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: "80%",
    textAlign: "center",
    alignSelf: "center",
    backgroundColor: "#0073ffff",
    color: "#fff",
    borderRadius: 5,
  },
  input: {
    marginTop: "5%",
    borderRadius: 5,
    alignSelf: "center",
    width: "80%",
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#fff",
    color: "#474747ff",
  },
});
