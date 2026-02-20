import React from "react";
import { View, Text } from "react-native";
import Menu from "../components/Menu";
import menuStyles from "../styles/menuStyles";

export default function Home({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff0f5", padding: 20 }}> 
      {/* Fundo suave rosa claro com padding para alinhar o conteúdo */}
      <Menu navigation={navigation} />
      <Text style={menuStyles.title}>
        Bem-vinda(o)!
      </Text>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        {/* Centralizando o conteúdo */}
        <Text style={menuStyles.text}>
          Venha aumentar sua autoestima com a gente
          Escolha os nossos serviços e agende seu horário agora!
        </Text>
      </View>
    </View>
  );
}
