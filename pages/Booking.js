// Importa o React e o hook useState (para controlar estado)
import React, { useState } from "react";

// Importa componentes básicos do React Native
// View: container
// Text: texto na tela
// Button: botão simples
import { View, Text, Button } from "react-native";

// Importa o componente Menu (menu de navegação)
import Menu from "../components/Menu";

// Importa o componente InputField (campo de input reutilizável)
import InputField from "../components/InputField";

// Cria o componente Booking (tela de agendamento)
// Recebe navigation para permitir navegação entre telas
export default function Booking({ navigation }) {

  // Estado para armazenar o nome digitado
  const [nome, setNome] = useState("");

  // Estado para armazenar o telefone digitado
  const [telefone, setTelefone] = useState("");

  return (
    // Container principal da tela
    <View>

      {/* Exibe o menu no topo da tela */}
      <Menu navigation={navigation} />

      {/* Título da tela */}
      <Text>Agendamento</Text>

      {/* Campo de input para o nome */}
      <InputField
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      {/* Campo de input para o telefone */}
      <InputField
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
      />

      {/* Botão de confirmação do agendamento */}
      <Button
        title="Confirmar"
        onPress={() => alert("Agendamento enviado!")}
      />

    </View>
  );
}
