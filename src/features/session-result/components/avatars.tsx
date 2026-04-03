import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

export const Avatars: React.FC = () => {
  return (
    <View style={styles.avatarContainer}>
      <Image 
        source={require('@assets/session-result/icons/boy.png')} 
        style={[styles.avatar, styles.avatarLeft]} 
        contentFit="cover" 
      />
      <Image 
        source={require('@assets/session-result/icons/girl.png')} 
        style={[styles.avatar, styles.avatarRight]} 
        contentFit="cover" 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 4,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFF',
  },
  avatarLeft: {
    zIndex: 1, 
  },
  avatarRight: {
    marginLeft: -16,
    zIndex: 2,
  },
});
