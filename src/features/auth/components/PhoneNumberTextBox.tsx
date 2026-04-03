import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image } from 'expo-image';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { PhoneNumberTextBoxProps } from '../types';

export const PhoneNumberTextBox: React.FC<PhoneNumberTextBoxProps> = ({ phone, onChangePhone }) => (
  <>    
    <Text variant="caption" style={styles.label}>Phone number</Text>
    <View style={styles.phoneInputContainer}>
      <View style={styles.countryCode}>
        <Text style={styles.countryCodeText}>🇮🇳 +91</Text>
        <Image
          source={require('@assets/auth/login/icons/dropdown-login.png')}
          style={styles.dropdownIcon}
          contentFit="contain"
        />
      </View>

      <View style={styles.divider} />

      <TextInput
        style={styles.phoneInput}
        placeholder="8812014288"
        keyboardType="phone-pad"
        maxLength={10}
        value={phone}
        onChangeText={onChangePhone}
        placeholderTextColor={colors.textDisabled}
        
      />
    </View>
    <Text variant="caption" style={styles.helperText}>
      Please enter a valid 10-digit mobile number.
    </Text>
  </>
);

const styles = StyleSheet.create({
  label: {
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    height: 56,
    marginBottom: spacing.s,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.m,
    justifyContent: 'center',
  },
  countryCodeText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  dropdownIcon: {
    width: 12,
    height: 12,
    marginLeft: 6,
  },
  divider: {
    width: 1,
    height: '60%',
    backgroundColor: colors.border,
  },
  phoneInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: spacing.m,
    fontSize: 16,
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  helperText: {
    marginTop: spacing.xs,
    color: colors.backgroundSecondary,
  },
});