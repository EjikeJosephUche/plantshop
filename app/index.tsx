import { View, Text, ImageBackground, Image } from 'react-native';
import SplashScreen from '../components/SplashScreen';
import React, { useState, useEffect } from 'react';
import { router } from 'expo-router';
const HomeScreen = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Simulate a loading process (e.g., fetching data, loading resources)
    setTimeout(() => {
      setIsLoading(false);
      router.replace('/(auth)/sign-up');
    }, 2000);
  }, []);
  if (!isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <SplashScreen />
        <Text className="text-black">Loading...</Text>
      </View>
    );
  }
  return;
};

export default HomeScreen;
