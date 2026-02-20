// Importa o React para criar componentes
import React from "react";

// Importa componentes básicos do React Native
// View: container (como uma div)
// Text: texto na tela
// TouchableOpacity: botão clicável com efeito de opacidade
import { View, Text, TouchableOpacity } from "react-native";

// Importa os estilos personalizados do menu
import menuStyles from "../styles/menuStyles";

// Cria o componente Menu
// Recebe a prop navigation (do React Navigation)
export default function Menu({ navigation }) {
  return (
    // Container principal do menu
    <View style={menuStyles.container}>

      {/* Área onde ficam os itens do menu */}
      <View style={menuStyles.menu}>

        {/* Botão que navega para a tela Home */}
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={menuStyles.menuItem}>Início</Text>
        </TouchableOpacity>

        {/* Botão que navega para a tela Services */}
        <TouchableOpacity onPress={() => navigation.navigate('Services')}>
          <Text style={menuStyles.menuItem}>Serviços</Text>
        </TouchableOpacity>

        {/* Botão que navega para a tela Booking */}
        <TouchableOpacity onPress={() => navigation.navigate('Booking')}>
          <Text style={menuStyles.menuItem}>Agendamento</Text>
        </TouchableOpacity>

        {/* Botão que navega para a tela Contact */}
        <TouchableOpacity onPress={() => navigation.navigate('Contact')}>
          <Text style={menuStyles.menuItem}>Contato</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

