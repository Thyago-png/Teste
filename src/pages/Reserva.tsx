import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { COLORS } from '../styles/theme';

export function Reserva() {
  const [nome, setNome] = useState('');
  const [pessoas, setPessoas] = useState('2');
  const [ambiente, setAmbiente] = useState('Externa'); // Externa ou Interna
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('');

  const handleFazerReserva = () => {
    if (!nome || !data || !horario) {
      Alert.alert('Ops!', 'Por favor, preencha o seu nome, a data e o horário da reserva.');
      return;
    }

    Alert.alert(
      'Reserva Solicitada! 🎉',
      `Opa, está agendado, ${nome}!\n\n📅 Dia: ${data}\n⏰ Hora: ${horario}\n👥 Mesa para: ${pessoas} pessoas\n📍 Ambiente: Deck ${ambiente === 'Externa' ? 'Externo 🐟' : 'Interno ❄️'}\n\nTe esperamos lá no Filhinho!`
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Topo da Tela */}
      <View style={styles.header}>
        <Text style={styles.title}>Garantir Minha Mesa 📅</Text>
        <Text style={styles.subtitle}>Evite filas e garanta o melhor lugar para curtir seu petisco!</Text>
      </View>

      <View style={styles.form}>
        {/* Campo: Nome de quem reserva */}
        <Text style={styles.label}>Nome do Responsável</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Thyago"
          placeholderTextColor={COLORS.textSecondary}
          value={nome}
          onChangeText={setNome}
        />

        {/* Linha com Data e Horário juntos */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { marginRight: 12 }]}>
            <Text style={styles.label}>Data</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 20/06"
              placeholderTextColor={COLORS.textSecondary}
              value={data}
              onChangeText={setData}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Horário</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 20:30h"
              placeholderTextColor={COLORS.textSecondary}
              value={horario}
              onChangeText={setHorario}
            />
          </View>
        </View>

        {/* Campo: Quantidade de pessoas */}
        <Text style={styles.label}>Mesa para quantas pessoas?</Text>
        <View style={styles.rowPessoas}>
          {['2', '4', '6', '8+'].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.selectorButton, pessoas === num && styles.selectorButtonActive]}
              onPress={() => setPessoas(num)}
            >
              <Text style={[styles.selectorText, pessoas === num && styles.selectorTextActive]}>
                {num} {num === '8+' ? '' : 'Pessoas'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Campo: Escolha de Ambiente */}
        <Text style={styles.label}>Prefere qual ambiente?</Text>
        <View style={styles.rowAmbiente}>
          <TouchableOpacity
            style={[styles.ambienteCard, ambiente === 'Externa' && styles.ambienteCardActive]}
            onPress={() => setAmbiente('Externa')}
          >
            <Text style={styles.ambienteIcon}>🐟</Text>
            <Text style={[styles.ambienteTitle, ambiente === 'Externa' && styles.ambienteTitleActive]}>Deck Externo</Text>
            <Text style={styles.ambienteSub}>Ar livre e brisa</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.ambienteCard, ambiente === 'Interna' && styles.ambienteCardActive]}
            onPress={() => setAmbiente('Interna')}
          >
            <Text style={styles.ambienteIcon}>❄️</Text>
            <Text style={[styles.ambienteTitle, ambiente === 'Interna' && styles.ambienteTitleActive]}>Salão Interno</Text>
            <Text style={styles.ambienteSub}>Ar-condicionado</Text>
          </TouchableOpacity>
        </View>

        {/* Botão Finalizar */}
        <TouchableOpacity style={styles.submitButton} activeOpacity={0.8} onPress={handleFazerReserva}>
          <Text style={styles.submitButtonText}>Confirmar Reserva</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 6,
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 20,
    marginTop: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputGroup: {
    flex: 1,
  },
  rowPessoas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  selectorButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  selectorButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  selectorText: {
    color: COLORS.textPrimary,
    fontWeight: '600',
    fontSize: 13,
  },
  selectorTextActive: {
    color: COLORS.background,
  },
  rowAmbiente: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  ambienteCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  ambienteCardActive: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  ambienteIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  ambienteTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  ambienteTitleActive: {
    color: COLORS.primary,
  },
  ambienteSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 40,
  },
  submitButtonText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});