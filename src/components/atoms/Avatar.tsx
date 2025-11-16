import React from 'react';
import {View, Image, StyleSheet, Text} from 'react-native';

interface AvatarProps {
  imageUrl?: string;
  name: string;
  size?: number;
}

export const Avatar: React.FC<AvatarProps> = ({imageUrl, name, size = 40}) => {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);

  return (
    <View style={[styles.container, {width: size, height: size, borderRadius: size / 2}]}>
      {imageUrl ? (
        <Image source={{uri: imageUrl}} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={[styles.initials, {fontSize: size * 0.4}]}>{initials}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#128C7E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#fff',
    fontWeight: '600',
  },
});
