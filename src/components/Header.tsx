import React from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export function Header() {
  return (
    <View style={styles.container}>
      {/* Imagem da logo oficial do Peixe do Filhinho */}
      <Image 
        source={require('../../assets/logo.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  logo: {
    width: width * 0.9, // Garante que a logo fique proporcional em qualquer tela
    height: 200,
  },
});