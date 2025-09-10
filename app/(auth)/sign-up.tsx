import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { RadioButton } from 'react-native-paper';
import { useState } from 'react';

import Input from 'components/CustomInput';
import CustomButton from 'components/CustomButton';
import { Link } from 'expo-router';

const SignUp = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [radioChecked, setRadioChecked] = useState({ agree: false, status: 'unchecked' });
  return (
    <ScrollView
      className={styles.Container}
      contentContainerClassName="items-center justify-center">
      <Image
        source={require('../../assets/logo_green.png')}
        className={styles.logo}
        resizeMode="cover"
      />
      <Text className={styles.text}>Create a new account</Text>
      <Input
        title="Email Address"
        placeholder="Enter your email address"
        customStyle="mb-4"
        keyboardType="email-address"
        textContentType="emailAddress"
      />
      <Input
        title="Password"
        placeholder="Enter your password"
        customStyle="mb-4"
        keyboardType="default"
        textContentType="password"
      />
      <Input
        title="Confirm Password"
        placeholder="Confirm your password"
        customStyle="mb-4"
        keyboardType="default"
        textContentType="password"
      />
      <View className={`text-[#c4c4c4]`}>
        <View className={` w-full text-lg`}>
          <View></View>
          <View className={styles.termsContainer}>
            <RadioButton
              value={radioChecked.agree ? 'agree' : 'disagree'}
              status={radioChecked.agree ? 'checked' : 'unchecked'}
              onPress={() => setRadioChecked({ ...radioChecked, agree: !radioChecked.agree })}
            />

            <View className={`ml-2 w-[90%] flex-grow`}>
              <Text className="font-manrope-semibold mb-4 flex-wrap text-[#c4c4c4]">
                I&apos;ve read and agreed to{' '}
                <Link href="/user-agreement">
                  <Text className={styles.textLink}>User Agreement</Text>
                </Link>{' '}
                and{' '}
                <Link href="/privacy-policy">
                  <Text className={styles.textLink}>Privacy Policy</Text>
                </Link>
              </Text>
            </View>
          </View>
        </View>
      </View>
      <CustomButton title="Sign Up" />
      <Text className={`mt-3 text-[#c4c4c4]`}>other way to sign up</Text>
      <View className={`mt-4 flex-row`}>
        <TouchableOpacity className={`rounded-full border border-[#c4c4c4] bg-white p-3`}>
          <Image source={require('../../assets/google_G_logo.png')} className={`h-10 w-10`} />
        </TouchableOpacity>
        <TouchableOpacity className={`ml-4 rounded-full border border-[#c4c4c4] bg-white  p-3`}>
          <Image source={require('../../assets/facebook_f_logo.png')} className={`h-10 w-10`} />
        </TouchableOpacity>
      </View>
      <View className={`mt-8 flex-row`}>
        <Text className={`text-[#c4c4c4]`}>Don&apos;t have an account? </Text>
        <Link href="/sign-in">
          <Text className={styles.textLink}>Sign in</Text>
        </Link>
      </View>
    </ScrollView>
  );
};

const styles = {
  Container: `p-8`,
  logo: `h-[150px] w-[200px] mb-4`,
  text: `font-manrope-semibold font-600 text-2xl text-primary p-8`,
  textLink: `text-primary font-manrope-semibold`,
  termsContainer: `mt-4 flex-row items-start`,
};

export default SignUp;
