import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Modal, Image, Linking } from 'react-native';
import { COLORS } from '../styles/theme';
import { CardPrato } from '../components/CardPrato';
import { Header } from '../components/Header';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../Context/CartContext';

const PRATOS_MOCK = [
  { id: '1', nome: 'Peixe Frito Tradicional', categoria: 'Peixe Frito', preco: 65.00, descricao: 'Iscas de peixe fresco empanadas na hora, super crocantes por fora e suculentas por dentro.', imagem: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=60' },
  { id: '2', nome: 'Batata Frita Suprema', categoria: 'Batata Frita', preco: 25.00, descricao: 'Porção de batata bem crocante, sequinha e dourada, perfeita para acompanhar seu peixe.', imagem: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60' },
  { id: '3', nome: 'Pastel de Camarão', categoria: 'Destaques', preco: 30.00, descricao: 'Pastel super recheado com camarão legítimo e catupiry original.', imagem: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500&auto=format&fit=crop&q=60' },
  { id: '4', nome: 'Caipirinha Tradicional', categoria: 'Bebidas', preco: 18.00, descricao: 'A clássica caipirinha de limão com cachaça artesanal e muito gelo.', imagem: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60' },
];

export function Home() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Destaques');
  const [pesquisa, setPesquisa] = useState('');
  const [modalVisivel, setModalVisivel] = useState(false);

  // Consumindo tudo do nosso maravilhoso contexto de carrinho
  const { cart, adicionarAoCarrinho, removerDoCarrinho, valorTotal, limparCarrinho } = useCart();

  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);

  const pratosFiltrados = PRATOS_MOCK.filter((prato) => {
    const bateTexto = prato.nome.toLowerCase().includes(pesquisa.toLowerCase()) || 
                      prato.descricao.toLowerCase().includes(pesquisa.toLowerCase());
    
    if (categoriaAtiva === 'Destaques') return bateTexto;
    return prato.categoria === categoriaAtiva && bateTexto;
  });

  // Função para mandar o pedido formatado direto pro WhatsApp do restaurante!
  const enviarWhatsApp = () => {
    let mensagem = `*Novo Pedido - Peixe do Filhinho* 🐟\n\n`;
    cart.forEach(item => {
      mensagem += `${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
    });
    mensagem += `\n*Total do Pedido:* R$ ${valorTotal.toFixed(2)}`;
    
    // Substitua pelo número real do restaurante (com DDD) se quiser testar de verdade
    const numeroWhats = '5521999999999'; 
    Linking.openURL(`whatsapp://send?phone=${numeroWhats}&text=${encodeURIComponent(mensagem)}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Header />

        <View style={styles.header}>
          <Text style={styles.greeting}>Fala, Thyago!</Text>
          <Text style={styles.title}>Já pensou no petisco de <Text style={styles.highlight}>HOJE?</Text> 🐟</Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar no cardápio..."
            placeholderTextColor={COLORS.textSecondary}
            value={pesquisa}
            onChangeText={setPesquisa}
          />
          {pesquisa.length > 0 && (
            <TouchableOpacity onPress={() => setPesquisa('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.sectionTitle}>Promoções da Semana 🔥</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promoContainer}>
          <View style={[styles.promoCard, { backgroundColor: '#1e3d59' }]}>
            <Text style={styles.promoTextBold}>Combo Filhinho</Text>
            <Text style={styles.promoTextSub}>Peixe Frito + Batata por R$ 79,90</Text>
          </View>
          <View style={[styles.promoCard, { backgroundColor: '#17b890' }]}>
            <Text style={styles.promoTextBold}>Quinta da Caipira</Text>
            <Text style={styles.promoTextSub}>Double Caipirinha a noite toda!</Text>
          </View>
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
          {['Destaques', 'Peixe Frito', 'Batata Frita', 'Bebidas'].map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryButton, categoriaAtiva === cat && styles.categoryButtonActive]}
              onPress={() => setCategoriaAtiva(cat)}
            >
              <Text style={[styles.categoryText, categoriaAtiva === cat && styles.categoryTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.gridContainer}>
          {pratosFiltrados.length > 0 ? (
            pratosFiltrados.map((item) => (
              <CardPrato
                key={item.id}
                id={item.id}
                nome={item.nome}
                descricao={item.descricao}
                preco={item.preco}
                imagem={item.imagem}
                onPressAdd={() => {
                  adicionarAoCarrinho({ id: item.id, nome: item.nome, preco: item.preco, imagem: item.imagem });
                }}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum petisco encontrado... 😕</Text>
            </View>
          )}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* BOTÃO FLUTUANTE DO CARRINHO (Aparece se tiver itens) */}
      {totalItens > 0 && (
        <TouchableOpacity 
          style={styles.floatingCartButton} 
          activeOpacity={0.9}
          onPress={() => setModalVisivel(true)}
        >
          <View style={styles.cartIconBadge}>
            <Ionicons name="basket" size={24} color={COLORS.background} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{totalItens}</Text>
            </View>
          </View>
          <Text style={styles.floatingCartText}>Ver meu carrinho</Text>
          <Text style={styles.floatingCartPrice}>R$ {valorTotal.toFixed(2)}</Text>
        </TouchableOpacity>
      )}

      {/* MODAL DO CARRINHO (Sobe do rodapé da tela) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisivel}
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Linha do topo do modal */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Meu Pedido 🛒</Text>
              <TouchableOpacity onPress={() => setModalVisivel(false)}>
                <Ionicons name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            {/* Lista de pratos no carrinho */}
            <ScrollView style={styles.cartItemsList} showsVerticalScrollIndicator={false}>
              {cart.map((item) => (
                <View key={item.id} style={styles.cartItemRow}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.cartItemName}>{item.nome}</Text>
                    <Text style={styles.cartItemPrice}>R$ {(item.preco * item.quantidade).toFixed(2)}</Text>
                  </View>
                  
                  {/* Controles de quantidade e Deletar */}
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity style={styles.controlBtn} onPress={() => removerDoCarrinho(item.id)}>
                        <Text style={styles.controlBtnText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{item.quantidade}</Text>
                      <TouchableOpacity style={styles.controlBtn} onPress={() => adicionarAoCarrinho(item)}>
                        <Text style={styles.controlBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Botão de Deletar o Item Inteiro */}
                    <TouchableOpacity 
                      style={styles.deleteButton} 
                      onPress={() => {
                        // Diminui tudo até zerar de vez
                        for(let i = 0; i < item.quantidade; i++) {
                          removerDoCarrinho(item.id);
                        }
                      }}
                    >
                      <Ionicons name="trash-outline" size={20} color="#ff4444" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Rodapé fixo do Modal */}
            <View style={styles.modalFooter}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>R$ {valorTotal.toFixed(2)}</Text>
              </View>

              <TouchableOpacity style={styles.checkoutButton} onPress={enviarWhatsApp}>
                <Ionicons name="logo-whatsapp" size={20} color={COLORS.background} style={{ marginRight: 8 }} />
                <Text style={styles.checkoutButtonText}>Enviar Pedido no WhatsApp</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginTop: 10 },
  greeting: { color: COLORS.textSecondary, fontSize: 14 },
  title: { color: COLORS.textPrimary, fontSize: 22, fontWeight: 'bold', marginTop: 4 },
  highlight: { color: COLORS.primary },
  
  searchContainer: { flexDirection: 'row', backgroundColor: COLORS.surface, marginHorizontal: 20, marginTop: 16, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, color: COLORS.textPrimary, fontSize: 15 },
  
  sectionTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: 'bold', marginHorizontal: 20, marginTop: 24 },
  promoContainer: { paddingLeft: 20, paddingRight: 8, marginTop: 12 },
  promoCard: { width: 280, height: 100, borderRadius: 16, padding: 16, marginRight: 12, justifyContent: 'center' },
  promoTextBold: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  promoTextSub: { color: '#FFF', fontSize: 13, marginTop: 4, opacity: 0.9 },
  
  categoriesContainer: { paddingLeft: 20, paddingRight: 8, marginVertical: 20 },
  categoryButton: { backgroundColor: COLORS.surface, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: COLORS.border },
  categoryButtonActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.textPrimary, fontSize: 13, fontWeight: '600' },
  categoryTextActive: { color: COLORS.background },
  
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20 },
  emptyContainer: { flex: 1, alignItems: 'center', paddingVertical: 40 },
  emptyText: { color: COLORS.textSecondary, fontSize: 14 },

  // BOTÃO FLUTUANTE
  floatingCartButton: {
    position: 'absolute',
    bottom: 20, // Subi um pouquinho para desgrudar da barra de navegação
    left: 16,
    right: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 10, // Aumentado para Android
    zIndex: 9993,  // Garante o clique no iOS/Web
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  cartIconBadge: { flexDirection: 'row', alignItems: 'center' },
  badge: { backgroundColor: '#ff4444', minWidth: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center', position: 'absolute', top: -8, right: -10, paddingHorizontal: 4 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  floatingCartText: { color: COLORS.background, fontWeight: 'bold', fontSize: 15, flex: 1, marginLeft: 20 },
  floatingCartPrice: { color: COLORS.background, fontWeight: 'bold', fontSize: 15 },

  // MODAL STYLES
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: COLORS.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottomWidth: 1, borderColor: COLORS.border },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textPrimary },
  cartItemsList: { marginVertical: 16 },
  cartItemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, backgroundColor: COLORS.background, padding: 12, borderRadius: 12 },
  cartItemName: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  cartItemPrice: { fontSize: 13, color: COLORS.primary, marginTop: 4, fontWeight: '500' },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.surface, borderRadius: 8, padding: 4, borderWidth: 1, borderColor: COLORS.border },
  controlBtn: { width: 28, height: 28, backgroundColor: COLORS.background, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  controlBtnText: { color: COLORS.textPrimary, fontSize: 16, fontWeight: 'bold' },
  quantityText: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 14 },
  modalFooter: { borderTopWidth: 1, borderColor: COLORS.border, paddingTop: 16 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  totalLabel: { fontSize: 16, color: COLORS.textSecondary, fontWeight: '500' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary },
  checkoutButton: { backgroundColor: '#25D366', borderRadius: 12, paddingVertical: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  checkoutButtonText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },

  deleteButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});