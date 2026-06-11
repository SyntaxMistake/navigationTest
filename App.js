import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Pinicio from "./pantallas/Pinicio.js";
import Pcalculo from "./pantallas/Pcalculo.js";
import Presultado from "./pantallas/Presultado.js";

const Cajón = createDrawerNavigator();

export default function Aplicacion() {
  return (
    <NavigationContainer>
      <Cajón.Navigator
        initialRouteName="Inicio"
        screenOptions={{
          headerStyle: { backgroundColor: "#6ad068" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "bold", fontSize: 18 },
          drawerActiveTintColor: "#6ad068",
          drawerInactiveTintColor: "#333333",
          drawerStyle: { backgroundColor: "#f5f5f5", width: 240 },
        }}
      >
        <Cajón.Screen
          name="Inicio"
          component={Pinicio}
          options={{ title: "Área del Triángulo" }}
        />
        <Cajón.Screen
          name="Calculo"
          component={Pcalculo}
          options={{ title: "Ingresar Datos" }}
        />
        <Cajón.Screen
          name="Resultado"
          component={Presultado}
          options={{ title: "Resultado" }}
        />
      </Cajón.Navigator>
    </NavigationContainer>
  );
}
