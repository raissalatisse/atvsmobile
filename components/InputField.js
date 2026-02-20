// Importa o React (necessário para criar componentes)
import React from "react";

// Importa o TextInput (campo de texto)
// e o StyleSheet (para criar estilos)
import { TextInput, StyleSheet } from "react-native";

// Cria um componente funcional chamado InputField
// Ele recebe props: placeholder, value e onChangeText
export default function InputField({ placeholder, value, onChangeText }) {
  return (
    // TextInput é o campo onde o usuário digita
    <TextInput
      // Aplica o estilo definido abaixo
      style={styles.input}

      // Texto que aparece quando o campo está vazio
      placeholder={placeholder}

      // Valor atual do input (controlado pelo estado)
      value={value}

      // Função chamada sempre que o texto muda
      onChangeText={onChangeText}
    />
  );
}

// Criação dos estilos usando StyleSheet
const styles = StyleSheet.create({
  input: {
    // Espessura da borda
    borderWidth: 1,

    // Cor da borda
    borderColor: "#ccc",

    // Espaçamento interno
    padding: 10,

    // Margem vertical (em cima e embaixo)
    marginVertical: 5,

    // Arredondamento das bordas
    borderRadius: 5
  }
});
