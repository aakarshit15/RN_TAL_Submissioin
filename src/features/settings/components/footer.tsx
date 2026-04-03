import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';

export const Footer: React.FC = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>App version v2.14.2</Text>
      <Text style={styles.footerText}>Made with ❤ from India</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  footerText: {
    color: '#A0A0A0',
    fontSize: 13,
    marginBottom: 4,
    fontWeight: '500',
  },
});
