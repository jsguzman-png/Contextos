import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import TabNavigator from "./TabNavigator";
import { useAuth } from "../context/AuthContext";

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const { isLoggedIn } = useAuth();

  return (
     <Stack.Navigator
    id="RootStack"
    screenOptions={{ headerShown: false }}
  >
    {!isLoggedIn ? (
      <Stack.Screen name="Login" component={LoginScreen} />
    ) : (
      <Stack.Screen name="MainTabs" component={TabNavigator} />
    )}
  </Stack.Navigator>
  );
};

export default RootNavigator;