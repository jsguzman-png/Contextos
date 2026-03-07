import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useAuth } from "../context/AuthContext";

const HomeScreen = () => {
  const { logout, role } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>
        Bienvenido, usuario <Text style={styles.roleText}>{role}</Text>
      </Text>
      <Text style={styles.description}>Estás en la pantalla principal.</Text>

      {/* Botón de Logout para volver a Login */}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#166534",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 17,
    color: "#555",
    marginBottom: 8,
  },
  roleText: {
    fontWeight: "bold",
    color: "#4f46e5",
  },
  description: {
    fontSize: 15,
    color: "#777",
    marginBottom: 40,
  },
  logoutButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default HomeScreen;
