import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

export default function PCalculo({ navigation: navegacion }) {
  const [base, establecerBase] = useState("");
  const [altura, establecerAltura] = useState("");

  const calcularArea = () => {
    const valorBase = parseFloat(base);
    const valorAltura = parseFloat(altura);

    if (
      isNaN(valorBase) ||
      isNaN(valorAltura) ||
      valorBase <= 0 ||
      valorAltura <= 0
    ) {
      Alert.alert("Datos invalidos", "Ingresa valores numericos positivos.", [
        { text: "Aceptar" },
      ]);
      return;
    }
    const area = (valorBase * valorAltura) / 2;
    navegacion.navigate("Resultado", {
      base: valorBase,
      altura: valorAltura,
      area: area,
    });
  };

  return (
    <ScrollView contentContainerStyle={estilos.contenedor}>
      <View style={estilos.tarjeta}>
        <Text style={estilos.etiqueta}>Base (cm)</Text>
        <TextInput
          style={estilos.campoTexto}
          keyboardType="numeric"
          placeholder="Ej: 10"
          value={base}
          onChangeText={establecerBase}
          placeholderTextColor="#9CA3AF"
        />
        <Text style={estilos.etiqueta}>Altura (cm)</Text>
        <TextInput
          style={estilos.campoTexto}
          keyboardType="numeric"
          placeholder="Ej: 5"
          value={altura}
          onChangeText={establecerAltura}
          placeholderTextColor="#9CA3AF"
        />
        <TouchableOpacity style={estilos.boton} onPress={calcularArea}>
          <Text style={estilos.textoBoton}>Calcular Area</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: "#F0F7FF",
    justifyContent: "center",
    padding: 20,
  },
  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    elevation: 4,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  campoTexto: {
    borderWidth: 1.5,
    borderColor: "#003580",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: "#1A1A1A",
    marginBottom: 16,
  },
  boton: {
    backgroundColor: "#003580",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  textoBoton: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
