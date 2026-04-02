import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons, FontAwesome } from "@expo/vector-icons";

export default function Home() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View style={styles.header}>
          <Image
            source={{
              uri: "https://assets.elanco.com/8e0bf1c2-1ae4-001f-9257-f2be3c683fb1/c7def80a-f7f2-4c7d-8b9c-54457698071b/feline-cat-finger.jpg?w=3840&q=75&auto=format",
            }}
            style={styles.imagem}
            resizeMode="contain"
          ></Image>
          <Text style={styles.textoHeader}>Seja bem vindo!</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Image
            source={{
              uri: "https://static.vecteezy.com/ti/vetor-gratis/p1/6926221-ilustracaoial-de-logotipo-da-empresa-de-gatos-vetor.jpg",
            }}
            style={styles.bannerImage}
            resizeMode="cover"
          ></Image>

          <Text style={styles.descricaoEmpresa}>
            Somos uma empresa dedicada ao bem-estar do seu gatinho com produtos de qualidade para o dia a dia.
          </Text>

          <Text style={styles.textoBotoes}>Escolha uma opcao:</Text>

          <View style={styles.navigation}>
            <Pressable
              onPress={() => navigation.navigate("Produtos")}
              style={styles.button}
            >
              <FontAwesome name="shopping-bag" size={20} color="white" />
              <Text style={{ color: "white", fontSize: 18 }}>Produtos</Text>
            </Pressable>
            <Pressable
              onPress={() => navigation.navigate("Contatos")}
              style={styles.button}
            >
              <MaterialIcons name="phone" size={20} color="white" />
              <Text style={{ color: "white", fontSize: 18 }}>Contatos</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  imagem: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  textoHeader: {
    fontSize: 24,
    fontWeight: "bold",
  },
  textoBotoes: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "bold",
  },
  descricaoEmpresa: {
    marginTop: 12,
    width: "80%",
    textAlign: "center",
    fontSize: 15,
  },
  bannerImage: {
    width: "80%",
    aspectRatio: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#3a4761",
    marginTop: 8,
    backgroundColor: "#f3f4f6",
  },
  button: {
    backgroundColor: "#10142c",
    width: "40%",
    height: 48,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  navigation: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "80%",
    columnGap: 1,
  },
});
