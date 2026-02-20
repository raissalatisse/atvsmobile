// Importa o React para criar o componente
import React from "react";

// Importa componentes básicos do React Native
// View: container da tela
// Text: texto exibido para o usuário
import { View, Text } from "react-native";

// Importa o componente Menu (menu de navegação)
import Menu from "../components/Menu";

// Cria o componente Contact (tela de contato)
// Recebe navigation para permitir navegação entre telas
export default function Contact({ navigation }) {
  return (
    // Container principal da tela
    <View>

      {/* Exibe o menu no topo da tela */}
      <Menu navigation={navigation} />

      {/* Texto com informações de contato */}
      <Text>Entre em contato: (11) 99999-9999</Text>

    </View>
  );
}
