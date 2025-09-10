import { ImageBackground, Image } from 'react-native';
import React from 'react';

const SplashScreen = () => {
  return (
    <ImageBackground
      source={require('../assets/backgroundImage.jpg')}
      className="h-full w-full flex-1 resize items-center justify-center blur-md"
      resizeMode="cover">
      <Image source={require('../assets/logo_green.png')} className="h-64 w-64" />
    </ImageBackground>
  );
};

export default SplashScreen;
