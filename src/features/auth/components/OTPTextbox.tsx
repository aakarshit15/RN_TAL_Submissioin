import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { OTPTextboxProps } from '../types';

export const OTPTextbox: React.FC<OTPTextboxProps> = ({
  otp,
  onChangeOTP,
  otpLength = 6,
}) => {
  const [isOtpFocused, setIsOtpFocused] = useState(false);
  const otpInputRef = useRef<TextInput>(null);

  return (
    <>
      <Text variant="caption" style={styles.label}>Enter the OTP</Text>
      <TextInput
        ref={otpInputRef}
        style={styles.hiddenOtpInput}
        keyboardType="number-pad"
        maxLength={otpLength}
        value={otp}
        onChangeText={onChangeOTP}
        autoComplete="sms-otp"
        textContentType="oneTimeCode"
        onFocus={() => setIsOtpFocused(true)}
        onBlur={() => setIsOtpFocused(false)}
      />

      <Pressable
        style={styles.otpContainer}
        onPress={() => otpInputRef.current?.focus()}
      >
        {Array.from({ length: otpLength }).map((_, index) => {
          const isFilled = index < otp.length;
          const isActive =
            isOtpFocused &&
            (index === otp.length || (index === otpLength - 1 && otp.length === otpLength));

          const digit = otp[index] || '-';

          let boxStyle = styles.otpBoxEmpty;
          if (isActive) {
            boxStyle = styles.otpBoxActive;
          } else if (isFilled) {
            boxStyle = styles.otpBoxFilled;
          }

          return (
            <View key={index} style={[styles.otpBoxBase, boxStyle]}>
              <Text style={styles.otpText}>{digit}</Text>
            </View>
          );
        })}
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  label: {
    color: colors.textPrimary,
    marginTop: spacing.xl,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  hiddenOtpInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  otpBoxBase: {
    width: 48,
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpBoxEmpty: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  otpBoxFilled: {
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  otpBoxActive: {
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1.5,
    borderColor: colors.textPrimary,
  },
  otpText: {
    fontSize: 22,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});