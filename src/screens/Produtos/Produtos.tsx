import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
  Alert,
  Button,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Produtos() {
  const [qtd1, setQtd1] = useState(1);
  const [qtd2, setQtd2] = useState(1);
  const [qtd3, setQtd3] = useState(1);
  const [qtd4, setQtd4] = useState(1);
  const [qtd5, setQtd5] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.listContainer}>

        <View style={styles.cardProduto}>
          <Image
            source={{ uri: "https://cobasi.vteximg.com.br/arquivos/ids/818262/racao-golden-gatos-adultos-sabor-carne-1kg.jpg?v=638127777113830000" }}
            style={styles.img}
            resizeMode="cover"
          />
          <Text style={styles.subtitulo}>Racao Golden 1kg</Text>
          <Text style={styles.valorNormal}>Valor normal: R$ 89,90</Text>
          <Text style={styles.valorPix}>Valor no PIX: R$ 79,90</Text>
          <View style={styles.contador}>
            <Button title="-" onPress={() => setQtd1(qtd1 > 1 ? qtd1 - 1 : 1)} />
            <Text style={styles.subtitulo}>{qtd1}</Text>
            <Button title="+" onPress={() => setQtd1(qtd1 + 1)} />
          </View>
          <Pressable style={styles.botaoCarrinho} onPress={() => Alert.alert("Sucesso", "Racao Golden 1kg adicionado ao carrinho")}>
            <Text style={styles.textoBotaoCarrinho}>Adicionar ao carrinho</Text>
          </Pressable>
        </View>

        {/* Produto 2 */}
        <View style={styles.cardProduto}>
          <Image
            source={{ uri: "https://cdn.awsli.com.br/600x450/1226/1226108/produto/158227619/areia-higi-nica-pipicat-classic-para-gatos---4kg-0cuuhxph55.jpg" }}
            style={styles.img}
            resizeMode="cover"
          />
          <Text style={styles.subtitulo}>Areia Higienica 4kg</Text>
          <Text style={styles.valorNormal}>Valor normal: R$ 42,00</Text>
          <Text style={styles.valorPix}>Valor no PIX: R$ 37,80</Text>
          <View style={styles.contador}>
            <Button title="-" onPress={() => setQtd2(qtd2 > 1 ? qtd2 - 1 : 1)} />
            <Text style={styles.subtitulo}>{qtd2}</Text>
            <Button title="+" onPress={() => setQtd2(qtd2 + 1)} />
          </View>
          <Pressable style={styles.botaoCarrinho} onPress={() => Alert.alert("Sucesso", "Areia Higienica 4kg adicionado ao carrinho")}>
            <Text style={styles.textoBotaoCarrinho}>Adicionar ao carrinho</Text>
          </Pressable>
        </View>

        {/* Produto 3 */}
        <View style={styles.cardProduto}>
          <Image
            source={{ uri: "https://down-br.img.susercontent.com/file/sg-11134201-7rdx3-lyybgrezhbxz21" }}
            style={styles.img}
            resizeMode="cover"
          />
          <Text style={styles.subtitulo}>Brinquedo Ratinho</Text>
          <Text style={styles.valorNormal}>Valor normal: R$ 25,00</Text>
          <Text style={styles.valorPix}>Valor no PIX: R$ 22,50</Text>
          <View style={styles.contador}>
            <Button title="-" onPress={() => setQtd3(qtd3 > 1 ? qtd3 - 1 : 1)} />
            <Text style={styles.subtitulo}>{qtd3}</Text>
            <Button title="+" onPress={() => setQtd3(qtd3 + 1)} />
          </View>
          <Pressable style={styles.botaoCarrinho} onPress={() => Alert.alert("Sucesso", "Brinquedo Ratinho adicionado ao carrinho")}>
            <Text style={styles.textoBotaoCarrinho}>Adicionar ao carrinho</Text>
          </Pressable>
        </View>

        {/* Produto 4 */}
        <View style={styles.cardProduto}>
          <Image
            source={{ uri: "https://blog-static.petlove.com.br/wp-content/uploads/2015/08/arranhador-para-gato.jpg" }}
            style={styles.img}
            resizeMode="cover"
          />
          <Text style={styles.subtitulo}>Arranhador</Text>
          <Text style={styles.valorNormal}>Valor normal: R$ 149,90</Text>
          <Text style={styles.valorPix}>Valor no PIX: R$ 134,91</Text>
          <View style={styles.contador}>
            <Button title="-" onPress={() => setQtd4(qtd4 > 1 ? qtd4 - 1 : 1)} />
            <Text style={styles.subtitulo}>{qtd4}</Text>
            <Button title="+" onPress={() => setQtd4(qtd4 + 1)} />
          </View>
          <Pressable style={styles.botaoCarrinho} onPress={() => Alert.alert("Sucesso", "Arranhador adicionado ao carrinho")}>
            <Text style={styles.textoBotaoCarrinho}>Adicionar ao carrinho</Text>
          </Pressable>
        </View>

        {/* Produto 5 */}
        <View style={styles.cardProduto}>
          <Image
            source={{ uri: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRqo4QYW6An2vzz7Dnikdo7ik2Ps5kEXaCEFrTBWGLx10SUBQ5c50dhn-jg1-0qBdOLHJiXIMHdY5kKpWhORCiZN8KaD2eOM09jcBtl9j4By_Y1-DBUw_hDYRXRoxi3eQPaeJcj6HI&usqp=CAc" }}
            style={styles.img}
            resizeMode="cover"
          />
          <Text style={styles.subtitulo}>Cama Confort Gatos</Text>
          <Text style={styles.valorNormal}>Valor normal: R$ 119,90</Text>
          <Text style={styles.valorPix}>Valor no PIX: R$ 107,91</Text>
          <View style={styles.contador}>
            <Button title="-" onPress={() => setQtd5(qtd5 > 1 ? qtd5 - 1 : 1)} />
            <Text style={styles.subtitulo}>{qtd5}</Text>
            <Button title="+" onPress={() => setQtd5(qtd5 + 1)} />
          </View>
          <Pressable style={styles.botaoCarrinho} onPress={() => Alert.alert("Sucesso", "Cama Confort Gatos adicionado ao carrinho")}>
            <Text style={styles.textoBotaoCarrinho}>Adicionar ao carrinho</Text>
          </Pressable>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  listContainer: {
    alignItems: "center",
    paddingVertical: 16,
    gap: 14,
  },
  cardProduto: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#ffffff",
  },
  img: {
    width: "100%",
    height: 160,
    borderRadius: 8,
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },
  valorNormal: {
    fontSize: 15,
    color: "#111827",
  },
  valorPix: {
    fontSize: 15,
    color: "#0f766e",
    fontWeight: "bold",
    marginBottom: 10,
  },
  contador: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginBottom: 10,
  },
  botaoCarrinho: {
    backgroundColor: "#10142c",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  textoBotaoCarrinho: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
  },
});