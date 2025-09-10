import { View, Text, TextInput, StyleProp, TextStyle, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  title: string;
  placeholder: string;
  customStyle?: StyleProp<string | TextStyle>;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  textContentType?: 'none' | 'emailAddress' | 'password' | 'username';
};
const Input = ({ title, placeholder, customStyle, keyboardType, textContentType }: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className={style.container}>
      <View className={style.textContainer}>
        <Text className={style.title}>{title}</Text>
      </View>
      <View className={style.textInputContainer}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#c4c4c4"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={!showPassword}
          keyboardType={keyboardType || 'default'}
          textContentType={textContentType}
          className={`${style.textInput} ${customStyle}`}
        />
        {textContentType === 'password' && (
          <TouchableOpacity
            className={style.inputIconContainer}
            onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <Ionicons name="eye-off" size={26} color="#c4c4c4" />
            ) : (
              <Ionicons name="eye" size={26} color="#c4c4c4" />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Input;

const style = {
  container: `w-full`,
  textContainer: `flex-row mb-2`,
  textInput: `mb-4 border-neutral rounded-xl px-4 py-3 border-gray-500 border-2 text-base font-medium text-black`,
  textInputContainer: `relative`,
  inputIconContainer: `absolute right-4 top-[24] -translate-y-1/2`,
  title: `font-manrope-semibold text-black`,
};
