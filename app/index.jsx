import { Text, View, Image, Button, Linking, Pressable, ImageBackground } from "react-native";

export default function Index() {
  return (
    <ImageBackground
      source={require("../assets/background.jpeg")}
      style={{
        height: "100%", width: "100%", padding: 20, flex: 1, justifyContent: "center", alignItems: "center"
      }}
      resizeMode="cover"
    >
      <View style={{ backgroundColor: "#EFD8D6", height: 410, width: 300, borderRadius: 10, alignItems: "center", paddingTop: 30 }}>

        <Image source={require("../assets/profile image.jpeg")} style={{ height: 150, width: 150, borderRadius: 75, padding: 10 }} resizeMode="cover">
        </Image>
        <Text style={{ color: "grey", fontSize: 20 }}>ADYA TIWARI</Text>
        <Text style={{ color: "grey", fontSize: 17 }}>Learning.Testing.Improving</Text>

        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 15, marginTop: 30 }}>

          <Pressable
            onPress={() => Linking.openURL("https://github.com/tiwari22123")}
          >
            <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/25/25231.png" }} style={{ height: 40, width: 40, borderRadius: 20, padding: 8 }}>
            </Image>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL("https://www.linkedin.com/in/adya-tiwari-85522b348/")}
          >
            <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/174/174857.png" }} style={{ height: 40, width: 40, borderRadius: 20, padding: 8 }}>
            </Image>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL("")}
          >
            <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png" }} style={{ height: 40, width: 40, borderRadius: 20, padding: 8 }}>
            </Image>
          </Pressable>
        </View>

      </View>

    </ImageBackground>
  );
}