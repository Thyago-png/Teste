import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { COLORS } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';

export function Perfil() {
  // Simulando dados do usuário logado
  const usuario = {
    nome: 'Thyago',
    email: 'thyago@email.com',
    pontosFidelidade: 120
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Topo: Informações do Usuário */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{usuario.nome.charAt(0)}</Text>
        </View>
        <Text style={styles.userName}>{usuario.nome}</Text>
        <Text style={styles.userEmail}>{usuario.email}</Text>
      </View>

      {/* Card do Programa de Fidelidade */}
      <View style={styles.fidelidadeCard}>
        <View style={styles.fidelidadeInfo}>
          <Text style={styles.fidelidadeTitle}>Clube do Filhinho 🐟</Text>
          <Text style={styles.fidelidadePoints}>{usuario.pontosFidelidade} pontos</Text>
          <Text style={styles.fidelidadeSub}>Faltam 30 pontos para ganhar uma porção de batata!</Text>
        </View>
        <Ionicons name="trophy" size={40} color={COLORS.primary} />
      </View>

      {/* Seção: Configurações e Opções */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Minha Conta</Text>

        {/* Item 1: Endereços */}
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="location-outline" size={22} color={COLORS.primary} />
            <Text style={styles.menuItemText}>Meus Endereços de Entrega</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>

        {/* Item 2: Cartões */}
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="card-outline" size={22} color={COLORS.primary} />
            <Text style={styles.menuItemText}>Formas de Pagamento</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>

        {/* Item 3: Histórico */}
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="receipt-outline" size={22} color={COLORS.primary} />
            <Text style={styles.menuItemText}>Histórico de Pedidos</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Botão de Sair */}
      <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
        <Ionicons name="log-out-outline" size={20} color="#ff4444" />
        <Text style={styles.logoutText}>Sair da Conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  fidelidadeCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fidelidadeInfo: {
    flex: 1,
    marginRight: 12,
  },
  fidelidadeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  fidelidadePoints: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginVertical: 4,
  },
  fidelidadeSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  menuSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
    marginBottom: 40,
    paddingVertical: 12,
  },
  logoutText: {
    color: '#ff4444',
    fontSize: 15,
    fontWeight: '600',
  },
});