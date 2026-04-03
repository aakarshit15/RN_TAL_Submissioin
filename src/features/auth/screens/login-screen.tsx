import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/types';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';

import { LoginText } from '../components/LoginText';
import { PhoneNumberTextBox } from '../components/PhoneNumberTextBox';
import { OTPTextbox } from '../components/OTPTextbox';
import { LoginButton } from '../components/LoginButton';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const OTP_LENGTH = 6;

export const LoginScreen = ({ navigation }: Props) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  const isFormValid = phone.length === 10 && otp.length === OTP_LENGTH;

  const handleLogin = () => {
    if (isFormValid) {
      navigation.getParent()?.navigate('Main');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.content}>
          <LoginText />

          <PhoneNumberTextBox phone={phone} onChangePhone={setPhone} />

          <OTPTextbox otp={otp} onChangeOTP={setOtp} otpLength={OTP_LENGTH} />
        </View>

        <LoginButton onPress={handleLogin} disabled={!isFormValid} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.l,
    justifyContent: 'space-between',
  },
  content: {
    paddingTop: spacing.xl,
  },
});
