import { COLORS } from "@/constants/colors";
import { Stack } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: COLORS.background,
        },

        contentStyle: {
          backgroundColor: COLORS.background,
        },

        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="index" options={{ headerTitle: "All Films" }} />
      <Stack.Screen name="[id]" options={{ headerTitle: "Film Details" }} />
    </Stack>
  );
};

export default Layout;
