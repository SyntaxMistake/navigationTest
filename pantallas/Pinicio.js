import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function PInicio({ navigation: navegacion }) {
  const irACalculo = () => {
    navegacion.navigate("Calculo");
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.icono}>📐</Text>
      <Text style={estilos.titulo}>Calculadora</Text>
      <Text style={estilos.subtitulo}>Area del Triangulo</Text>
      <Text style={estilos.formulaTexto}>Area = (base x altura) / 2</Text>
      <TouchableOpacity style={estilos.boton} onPress={irACalculo}>
        <Text style={estilos.textoBoton}>Iniciar calculo</Text>
      </TouchableOpacity>
    </View>
  );
}
const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#f3fff0",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  icono: { fontSize: 72, marginBottom: 16 },
  titulo: { fontSize: 28, fontWeight: "bold", color: "#003580" },
  subtitulo: { fontSize: 20, color: "#374151", marginBottom: 12 },
  formulaTexto: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#6B7280",
    marginBottom: 40,
  },
  boton: {
    backgroundColor: "#003580",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 40,
  },
  textoBoton: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
