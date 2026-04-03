import React from 'react';
import { StyleSheet } from 'react-native';
import { Logo } from './Logo';

export const Logos = () => (
  <>
    <Logo 
      source={require('@assets/auth/welcome/images/swiggy.png')} 
      style={styles.posSwiggy} 
      logoStyle={styles.swiggyLogo} 
    />
    <Logo 
      source={require('@assets/auth/welcome/images/microsoft.png')} 
      style={styles.posMicrosoft} 
      logoStyle={styles.microsoftLogo} 
    />
    <Logo 
      source={require('@assets/auth/welcome/images/google.png')} 
      style={styles.posGoogle} 
      logoStyle={styles.googleLogo} 
    />
    <Logo 
      source={require('@assets/auth/welcome/images/zomato.png')} 
      style={styles.posZomato} 
      logoStyle={styles.zomatoLogo} 
    />
    <Logo 
      source={require('@assets/auth/welcome/images/amazon.png')} 
      style={styles.posAmazon} 
      logoStyle={styles.amazonLogo} 
    />
  </>
);

const styles = StyleSheet.create({
  googleLogo: {
    width: '90%',
    height: '90%',
  },
  swiggyLogo: {
    width: '140%',
    height: '140%',
  },
  zomatoLogo: {
    width: '100%',
    height: '100%',
  },
  amazonLogo: {
    width: '80%',
    height: '80%',
  },
  microsoftLogo: {
    width: '80%',
    height: '80%',
  },
  posSwiggy: {
    top: 10,
    left: -5,
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  posMicrosoft: {
    top: -10,
    right: 25,
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  posGoogle: {
    top: 95,
    right: -20,
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  posZomato: {
    bottom: 0,
    right: 15,
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  posAmazon: {
    bottom: 35,
    left: -25,
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});
