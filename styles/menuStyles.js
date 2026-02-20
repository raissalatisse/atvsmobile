import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    backgroundColor: "#ffe6f0", // Rosa claro de fundo
    padding: 20,
  },
  menu: {
    marginVertical: 20, // Espaço para o menu
    borderRadius: 15,
    backgroundColor: "#ffccd9", // Rosa suave para o menu
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  menuItem: {
    fontSize: 18,
    marginBottom: 12, // Distância entre os itens
    color: "#d63384", // Rosa forte para destaque
    fontWeight: "600",
    textAlign: "center", // Centralizando o texto do item do menu
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center", // Centralizando o título
    marginBottom: 25,
    color: "#b83280", // Tom mais escuro de rosa
  },
  text: {
    fontSize: 16,
    textAlign: "center", // Centralizando o texto
    color: "#c75d7a", // Rosa suave para contraste
  },
});
