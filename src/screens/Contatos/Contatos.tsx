import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button, Linking } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Contatos() {

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.contactCard}>
        <Text style={styles.title}>Nossos meios de contato:</Text>
        <Text style={styles.contactText}>Email: contato@cutecat.com</Text>
        <Text style={styles.contactText}>Telefone: (19) 3828-9450</Text>
        <Text style={styles.contactText}>
          Endereço: Rua dos Gatos, 659, Gatolandia, Brasil
        </Text>

        <Button title="Fale Conosco" onPress={() => Linking.openURL("https://wa.me/5519999999999")}
/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  contactCard: {
    width: 320,
    height: 320,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 16,
    backgroundColor: "#f9fafb",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  contactText: {
    textAlign: "center",
  },
});