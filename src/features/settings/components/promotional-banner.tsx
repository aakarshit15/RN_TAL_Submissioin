import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';

export const PromotionalBanner: React.FC = () => {
  return (
    <View style={styles.promoCard}>
      <View style={styles.promoTopRow}>
        <View style={styles.promoTextCol}>
          <Text style={styles.promoSub}>3 days free trial for</Text>
          <Text style={styles.promoPrice}>₹1</Text>
          <Text style={styles.promoDesc}>Then ₹299/month</Text>
        </View>
        
        <Image 
          source={require('@assets/settings/images/settings-girl.png')} 
          style={styles.promoGirlImage} 
          contentFit="contain"
        />
      </View>

      <Pressable style={styles.promoButton}>
        <Text style={styles.promoButtonText}>START 3 DAYS TRIAL @ ₹1</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  promoCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 20,
    padding: spacing.l,
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  promoTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.m,
    position: 'relative',
    height: 100,
  },
  promoTextCol: {
    justifyContent: 'center',
    zIndex: 2,
  },
  promoSub: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  promoPrice: {
    color: '#FFD700',
    fontSize: 42,
    fontWeight: '800',
    marginBottom: 2,
  },
  promoDesc: {
    color: '#A0A0A0',
    fontSize: 13,
  },
  promoGirlImage: {
    position: 'absolute',
    right: 0,
    bottom: -20,
    width: 140,
    height: 120,
    zIndex: 1,
  },
  promoButton: {
    backgroundColor: '#FAECD5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#E6D3B6',
    zIndex: 3,
  },
  promoButtonText: {
    color: '#63471A',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.5,
  },
});
