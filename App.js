// Importa o React
import React from "react";

// Importa o NavigationContainer
// Ele é o "container raiz" da navegação
import { NavigationContainer } from "@react-navigation/native";

// Importa a função para criar navegação em pilha (Stack)
import { createStackNavigator } from "@react-navigation/stack";

// Importa as telas do app
import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";

// Cria o Stack Navigator
// Stack será usado para definir as telas e a navegação
const Stack = createStackNavigator();

// Componente principal da aplicação
export default function App() {
  return (
    // Envolve toda a aplicação com o container de navegação
    <NavigationContainer>

      {/* Define o tipo de navegação (Stack) */}
      <Stack.Navigator
        // Define a tela inicial do app
        initialRouteName="Home"
      >

        {/* Tela Home */}
        <Stack.Screen name="Home" component={Home} />

        {/* Tela Services */}
        <Stack.Screen name="Services" component={Services} />

        {/* Tela Booking */}
        <Stack.Screen name="Booking" component={Booking} />

        {/* Tela Contact */}
        <Stack.Screen name="Contact" component={Contact} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

