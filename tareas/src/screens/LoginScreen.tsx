import React, { useState } from "react";
import {View,Text,TouchableOpacity,StyleSheet,SafeAreaView,} from "react-native";
import { useAuth } from "../context/AuthContext";

const LoginScreen = () => {
  
  const [selectedRole, setSelectedRole] = useState<"admin" | "common" | null>(
    null
  );

  const { login } = useAuth();

  
  const handleLogin = () => {
    if (!selectedRole) return;
    login(selectedRole);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <Text style={styles.subtitle}>Seleccione su rol</Text>

      {/* Radio Button simulado para rol Admin */}
      <TouchableOpacity
        style={[styles.roleButton,
          selectedRole === "admin" && styles.roleButtonSelected,
        ]}
        onPress={() => setSelectedRole("admin")}
      >
        <View style={styles.radioCircle}>
          {selectedRole === "admin" && <View style={styles.radioDot} />}
        </View>
        <Text
          style={[
            styles.roleText,
            selectedRole === "admin" && styles.roleTextSelected,
          ]}
        >
          Admin
        </Text>
      </TouchableOpacity>

      {/* Radio Button simulado para rol Common */}
      <TouchableOpacity
        style={[
          styles.roleButton,
          selectedRole === "common" && styles.roleButtonSelected,
        ]}
        onPress={() => setSelectedRole("common")}
      >
        <View style={styles.radioCircle}>
          {selectedRole === "common" && <View style={styles.radioDot} />}
        </View>
        <Text
          style={[
            styles.roleText,
            selectedRole === "common" && styles.roleTextSelected,
          ]}
        >
          Common
        </Text>
      </TouchableOpacity>

      {/* Botón de ingreso — deshabilitado si no se eligió rol */}
      <TouchableOpacity
        style={[styles.loginButton, !selectedRole && styles.loginButtonDisabled]}
        onPress={handleLogin}
        disabled={!selectedRole}
      >
        <Text style={styles.loginButtonText}>Ingresar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 32,
  },
  roleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: "100%",
    marginBottom: 16,
  },
  roleButtonSelected: {
    borderColor: "#4f46e5",
    backgroundColor: "#eef2ff",
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#4f46e5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#4f46e5",
  },
  roleText: {
    fontSize: 16,
    color: "#555",
    fontWeight: "500",
  },
  roleTextSelected: {
    color: "#4f46e5",
    fontWeight: "700",
  },
  loginButton: {
    marginTop: 24,
    backgroundColor: "#4f46e5",
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  loginButtonDisabled: {
    backgroundColor: "#a5b4fc",
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});

export default LoginScreen;