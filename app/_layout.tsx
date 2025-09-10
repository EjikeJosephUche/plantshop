import { View, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import '../global.css';
import SplashScreen from '../components/SplashScreen';
import { Stack } from 'expo-router';

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    'Manrope-Regular': require('../assets/fonts/Manrope-Regular.ttf'),
    'Manrope-SemiBold': require('../assets/fonts/Manrope-SemiBold.ttf'),
    'Manrope-Medium': require('../assets/fonts/Manrope-Medium.ttf'),
  });
  if (!fontsLoaded) {
    return <SplashScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* <SignUp /> */}
      <Stack.Screen name="/(auth)" />
      {/* <Stack.Screen name="(auth)/sign-up" /> */}
    </Stack>
  );
};

export default RootLayout;
