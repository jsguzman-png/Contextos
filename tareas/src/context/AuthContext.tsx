import React, { createContext, useContext, useState } from "react";

type Role = "admin" | "common" | null;

interface AuthContextType {
  role: Role;
  isLoggedIn: boolean;
  login: (selectedRole: "admin" | "common") => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<Role>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  
  const login = (selectedRole: "admin" | "common") => {
    setRole(selectedRole);
    setIsLoggedIn(true);
  };

  
  const logout = () => {
    setRole(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ role, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};