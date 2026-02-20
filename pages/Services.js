// Importa o React para criar o componente
import React from "react";

// Importa componentes básicos do React Native
// View: container da tela
// Text: exibe textos na interface
import { View, Text } from "react-native";

// Importa o componente Menu (menu de navegação)
import Menu from "../components/Menu";

// Cria o componente Services (tela de serviços)
// Recebe navigation para permitir navegação entre telas
export default function Services({ navigation }) {
  return (
    // Container principal da tela
    <View>

      {/* Exibe o menu no topo da tela */}
      <Menu navigation={navigation} />

      {/* Texto com a lista de serviços do salão */}
      <Text>
        Lista de serviços do salão:{"\n"}
        corte curto{"\n"}
        corte longo{"\n"}
        corte medio
      </Text>

    </View>
  );
}

