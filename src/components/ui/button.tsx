import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, View, ImageSourcePropType } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { Text } from './text';
import { typography } from '@/theme/typography';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  isLoading?: boolean;
  icon?: ImageSourcePropType;
}

export const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  isLoading = false,
  icon 
}: ButtonProps) => {
  
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={isLoading}
      activeOpacity={0.8}
      style={[
        styles.container, 
        isPrimary ? styles.primary : styles.outline
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={isPrimary ? colors.background : colors.primary} />
      ) : (
        <View style={styles.contentContainer}>
          {icon && (
            <Image 
              source={icon} 
              style={styles.icon} 
              contentFit="contain"
            />
          )}
          <Text 
            variant="body" 
            style={{ 
              color: isPrimary ? colors.background : colors.primary,
              fontFamily: typography.fonts.inter.semiBold,
              fontSize: 18,
            }}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16, 
    paddingHorizontal: spacing.l,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: spacing.s,
  },
  primary: {
    backgroundColor: colors.primary,
    borderBottomWidth: 6,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)', 
    shadowColor: colors.primary,
    shadowOffset: { width: 2, height: 3 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 4,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
});