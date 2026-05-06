import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function App() {
  const [valor, setValor] = useState("");
  const [origem, setOrigem] = useState("BRL");
  const [destino, setDestino] = useState("USD");
  const [resultado, setResultado] = useState(null);
  const [historico, setHistorico] = useState([]);

  const moedas = {
    BRL: { nome: "Real", taxa: 1, img: "https://flagcdn.com/w40/br.png" },
    USD: { nome: "Dólar", taxa: 5.0, img: "https://flagcdn.com/w40/us.png" },
    EUR: { nome: "Euro", taxa: 5.5, img: "https://flagcdn.com/w40/eu.png" },
    GBP: { nome: "Libra", taxa: 6.2, img: "https://flagcdn.com/w40/gb.png" },
  };

  const formatar = (valor, moeda) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: moeda,
    }).format(valor);
  };

  const converter = () => {
    if (!valor || isNaN(valor)) {
      alert("Digite um valor válido");
      return;
    }

    if (origem === destino) {
      alert("Moedas devem ser diferentes");
      return;
    }

    const valorBase = valor / moedas[origem].taxa;
    const convertido = valorBase * moedas[destino].taxa;

    setResultado(convertido);

    const novoHistorico = {
      id: Date.now().toString(),
      texto: `${formatar(valor, origem)} → ${formatar(
        convertido,
        destino
      )}`,
    };

    setHistorico([novoHistorico, ...historico]);
  };

  const resetar = () => {
    setValor("");
    setResultado(null);
    setHistorico([]);
  };

  const trocarMoedas = () => {
    const temp = origem;
    setOrigem(destino);
    setDestino(temp);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💱 Conversor de Moedas</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      {/* Origem */}
      <View style={styles.row}>
        <Image source={{ uri: moedas[origem].img }} style={styles.flag} />
        <Picker
          selectedValue={origem}
          style={styles.picker}
          onValueChange={(itemValue) => setOrigem(itemValue)}
        >
          {Object.keys(moedas).map((moeda) => (
            <Picker.Item
              key={moeda}
              label={moedas[moeda].nome}
              value={moeda}
            />
          ))}
        </Picker>
      </View>

      {/* Botão Swap */}
      <TouchableOpacity style={styles.swap} onPress={trocarMoedas}>
        <Text>🔄 Trocar</Text>
      </TouchableOpacity>

      {/* Destino */}
      <View style={styles.row}>
        <Image source={{ uri: moedas[destino].img }} style={styles.flag} />
        <Picker
          selectedValue={destino}
          style={styles.picker}
          onValueChange={(itemValue) => setDestino(itemValue)}
        >
          {Object.keys(moedas).map((moeda) => (
            <Picker.Item
              key={moeda}
              label={moedas[moeda].nome}
              value={moeda}
            />
          ))}
        </Picker>
      </View>

      <Button title="Converter" onPress={converter} />

      <View style={{ marginVertical: 10 }}>
        <Button title="Resetar" color="red" onPress={resetar} />
      </View>

      {resultado !== null && (
        <Text style={styles.resultado}>
          {formatar(resultado, destino)}
        </Text>
      )}

      <Text style={styles.subtitulo}>Histórico</Text>

      <FlatList
        data={historico}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.texto}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  subtitulo: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  picker: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 10,
  },
  flag: {
    width: 30,
    height: 20,
    marginLeft: 10,
  },
  swap: {
    alignItems: "center",
    marginVertical: 10,
  },
  resultado: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    color: "green",
  },
  item: {
    backgroundColor: "#fff",
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
  },
});