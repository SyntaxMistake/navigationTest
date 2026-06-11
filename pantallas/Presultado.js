import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function PResultado({ route: ruta, navigation: navegacion }) {
  // Extrae los parámetros recibidos
  const { base, altura, area } = ruta.params || { base: 0, altura: 0, area: 0 };

  const volverAlInicio = () => {
    navegacion.navigate("Inicio"); // limpia pantalla
  };

  return (
    <ScrollView contentContainerStyle={estilos.contenedor}>
      <View style={estilos.tarjeta}>
        <Text style={estilos.titulo}>Resultado del Cálculo</Text>

        {/* Datos ingresados */}
        <View style={estilos.fila}>
          <Text style={estilos.nombreDato}>Base:</Text>
          <Text style={estilos.valorDato}>{base} cm</Text>
        </View>
        <View style={estilos.fila}>
          <Text style={estilos.nombreDato}>Altura:</Text>
          <Text style={estilos.valorDato}>{altura} cm</Text>
        </View>

        {/* Resultado */}
        <View style={estilos.cajaResultado}>
          <Text style={estilos.textoFormula}>Área = (Base × Altura) / 2</Text>
          <Text style={estilos.textoFormula}>
            Área = ({base} × {altura}) / 2
          </Text>
          <Text style={estilos.valorArea}>{area.toFixed(2)} cm²</Text>
        </View>

        <TouchableOpacity style={estilos.boton} onPress={volverAlInicio}>
          <Text style={estilos.textoBoton}>🏠 Nuevo Cálculo</Text>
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
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#003580",
    textAlign: "center",
    marginBottom: 20,
  },
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  nombreDato: { fontSize: 15, color: "#6B7280", fontWeight: "600" },
  valorDato: { fontSize: 15, color: "#1A1A1A" },
  cajaResultado: {
    marginTop: 20,
    backgroundColor: "#E8F5E9",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  textoFormula: {
    fontSize: 13,
    color: "#374151",
    fontStyle: "italic",
    marginBottom: 4,
  },
  valorArea: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#007A5E",
    marginTop: 10,
  },
  boton: {
    marginTop: 24,
    backgroundColor: "#003580",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  textoBoton: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
