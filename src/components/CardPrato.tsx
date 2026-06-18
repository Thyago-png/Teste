import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../styles/theme';

// Definindo o que cada card de prato precisa receber
interface CardPratoProps {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem: any;
  onPressAdd?: () => void;
}

export function CardPrato({ nome, descricao, preco, imagem, onPressAdd }: CardPratoProps) {
  // Formata o preço para a moeda local (R$)
  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco);

  return (
    <View style={styles.card}>
      {/* Imagem do Prato */}
     <Image 
        source={typeof imagem === 'string' ? { uri: imagem } : imagem} 
        style={styles.image} 
        resizeMode="cover"
        />

      {/* Conteúdo do Texto */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{nome}</Text>
        <Text style={styles.description} numberOfLines={2}>{descricao}</Text>
        
        {/* Rodapé do Card com Preço e Botão de Adicionar */}
        <View style={styles.footer}>
          <Text style={styles.price}>{precoFormatado}</Text>
          
          <TouchableOpacity 
            style={styles.addButton} 
            activeOpacity={0.7}
            onPress={onPressAdd}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface, // Azul um pouco mais claro que o fundo
    borderRadius: 16,
    width: '48%', // Garante que caibam 2 por linha com um espacinho entre eles
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    
    // Sombra para dar um efeito de profundidade leve
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: '#102a4d', // Placeholder caso a imagem demore a carregar
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 4,
    height: 32, // Mantém o tamanho fixo para alinhar os preços
    lineHeight: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary, // Nosso dourado chamativo
  },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.background, // Fundo escuro pro texto do '+' destacar bem
    fontSize: 18,
    fontWeight: 'bold',
    bottom: 1, // Ajuste milimétrico para centralizar o sinal de + no iOS/Android
  },
});