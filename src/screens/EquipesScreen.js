import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  Dimensions,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Searchbar } from 'react-native-paper';

const { width } = Dimensions.get('window');

const COLORS = {
  primary: '#FF6B00',
  secondary: '#0055A4',
  dark: '#1A1A1A',
  light: '#F8F9FA',
  success: '#28A745',
  warning: '#FFC107',
  danger: '#DC3545',
  gray: '#6C757D',
};

// Dados mockados das equipes
const EQUIPES_DATA = [
  {
    id: '1',
    nome: 'Time Ouro',
    categoria: 'Adulto Masculino',
    anoFundacao: '2010',
    jogadores: 15,
    tecnico: 'Carlos Silva',
    cidade: 'Rio de Janeiro',
    status: 'Confirmado',
    pontos: 45,
    imagem: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400',
    destaque: true,
    jogadoresLista: [
      { id: '1', nome: 'João Santos', posicao: 'Levantador', numero: 1 },
      { id: '2', nome: 'Pedro Oliveira', posicao: 'Ponteiro', numero: 3 },
      { id: '3', nome: 'Lucas Mendes', posicao: 'Central', numero: 5 },
      { id: '4', nome: 'Ricardo Costa', posicao: 'Oposto', numero: 7 },
      { id: '5', nome: 'Marcos Souza', posicao: 'Líbero', numero: 10 },
    ]
  },
  {
    id: '2',
    nome: 'Águias do Vôlei',
    categoria: 'Adulto Masculino',
    anoFundacao: '2015',
    jogadores: 12,
    tecnico: 'Ana Paula',
    cidade: 'Niterói',
    status: 'Confirmado',
    pontos: 42,
    imagem: 'https://images.unsplash.com/photo-1594736797933-d0e6e4f9e7c8?w=400',
    destaque: false,
  },
  {
    id: '3',
    nome: 'Titans RJ',
    categoria: 'Base Sub-21',
    anoFundacao: '2018',
    jogadores: 14,
    tecnico: 'Roberto Lima',
    cidade: 'Duque de Caxias',
    status: 'Pendente',
    pontos: 38,
    imagem: 'https://images.unsplash.com/photo-1561414927-6d86591d0c4f?w=400',
    destaque: true,
  },
  {
    id: '4',
    nome: 'Vôlei Masters',
    categoria: 'Adulto Feminino',
    anoFundacao: '2012',
    jogadores: 13,
    tecnico: 'Maria Souza',
    cidade: 'São Gonçalo',
    status: 'Confirmado',
    pontos: 40,
    imagem: 'https://images.unsplash.com/photo-1519861531473-920034658307?w=400',
    destaque: false,
  },
  {
    id: '5',
    nome: 'Nova Geração',
    categoria: 'Base Sub-18',
    anoFundacao: '2020',
    jogadores: 16,
    tecnico: 'Fernando Santos',
    cidade: 'Nova Iguaçu',
    status: 'Inscrito',
    pontos: 35,
    imagem: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    destaque: false,
  },
  {
    id: '6',
    nome: 'Força Jovem',
    categoria: 'Adulto Masculino',
    anoFundacao: '2019',
    jogadores: 11,
    tecnico: 'Paulo Costa',
    cidade: 'Belford Roxo',
    status: 'Confirmado',
    pontos: 37,
    imagem: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=400',
    destaque: false,
  },
];

const CATEGORIAS = [
  { id: 'all', label: 'Todas' },
  { id: 'adulto-m', label: 'Adulto Masc.' },
  { id: 'adulto-f', label: 'Adulto Fem.' },
  { id: 'sub21', label: 'Sub-21' },
  { id: 'sub18', label: 'Sub-18' },
];

const STATUS_COLORS = {
  Confirmado: COLORS.success,
  Pendente: COLORS.warning,
  Inscrito: COLORS.primary,
  'Em análise': COLORS.secondary,
};

export default function EquipesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'
  const [equipes, setEquipes] = useState(EQUIPES_DATA);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const filtrarEquipes = () => {
    let filtradas = [...EQUIPES_DATA];
    
    // Filtro por busca
    if (searchQuery) {
      filtradas = filtradas.filter(equipe =>
        equipe.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipe.cidade.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipe.tecnico.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Filtro por categoria
    if (selectedCategoria !== 'all') {
      filtradas = filtradas.filter(equipe => {
        if (selectedCategoria === 'adulto-m') return equipe.categoria === 'Adulto Masculino';
        if (selectedCategoria === 'adulto-f') return equipe.categoria === 'Adulto Feminino';
        if (selectedCategoria === 'sub21') return equipe.categoria === 'Base Sub-21';
        if (selectedCategoria === 'sub18') return equipe.categoria === 'Base Sub-18';
        return true;
      });
    }
    
    return filtradas;
  };

  const handleTimePress = (time) => {
    setSelectedTime(time);
    setModalVisible(true);
  };

  const equipesFiltradas = filtrarEquipes();

  const renderEquipeGrid = (equipe) => (
    <TouchableOpacity 
      key={equipe.id}
      style={styles.gridCard}
      onPress={() => handleTimePress(equipe)}
    >
      <Image source={{ uri: equipe.imagem }} style={styles.gridImage} />
      {equipe.destaque && (
        <View style={styles.destaqueBadge}>
          <Icon name="trophy" size={12} color="#FFF" />
          <Text style={styles.destaqueText}>DESTAQUE</Text>
        </View>
      )}
      <View style={styles.gridContent}>
        <Text style={styles.gridNome} numberOfLines={1}>{equipe.nome}</Text>
        <Text style={styles.gridCategoria}>{equipe.categoria}</Text>
        <View style={styles.gridStats}>
          <View style={styles.statItem}>
            <Icon name="person" size={12} color={COLORS.gray} />
            <Text style={styles.statText}>{equipe.jogadores}</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="location" size={12} color={COLORS.gray} />
            <Text style={styles.statText}>{equipe.cidade}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[equipe.status] + '20' }]}>
          <Text style={[styles.statusText, { color: STATUS_COLORS[equipe.status] }]}>
            {equipe.status}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEquipeList = (equipe) => (
    <TouchableOpacity 
      key={equipe.id}
      style={styles.listCard}
      onPress={() => handleTimePress(equipe)}
    >
      <Image source={{ uri: equipe.imagem }} style={styles.listImage} />
      <View style={styles.listContent}>
        <View style={styles.listHeader}>
          <Text style={styles.listNome}>{equipe.nome}</Text>
          {equipe.destaque && (
            <Icon name="trophy" size={16} color={COLORS.warning} />
          )}
        </View>
        <Text style={styles.listCategoria}>{equipe.categoria}</Text>
        <View style={styles.listDetails}>
          <View style={styles.detailItem}>
            <Icon name="person" size={14} color={COLORS.gray} />
            <Text style={styles.detailText}>{equipe.jogadores} jogadores</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="location" size={14} color={COLORS.gray} />
            <Text style={styles.detailText}>{equipe.cidade}</Text>
          </View>
        </View>
        <View style={styles.listFooter}>
          <View style={[styles.listStatus, { backgroundColor: STATUS_COLORS[equipe.status] }]}>
            <Text style={styles.listStatusText}>{equipe.status}</Text>
          </View>
          <Text style={styles.listPontos}>{equipe.pontos} pts</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEstatisticas = () => (
    <View style={styles.estatisticasContainer}>
      <Text style={styles.sectionTitle}>ESTATÍSTICAS DA LIGA</Text>
      <View style={styles.estatisticasGrid}>
        <View style={styles.estatisticaCard}>
          <Text style={styles.estatisticaNumero}>{equipesFiltradas.length}</Text>
          <Text style={styles.estatisticaLabel}>EQUIPES</Text>
        </View>
        <View style={styles.estatisticaCard}>
          <Text style={styles.estatisticaNumero}>
            {equipesFiltradas.reduce((acc, equipe) => acc + equipe.jogadores, 0)}
          </Text>
          <Text style={styles.estatisticaLabel}>ATLETAS</Text>
        </View>
        <View style={styles.estatisticaCard}>
          <Text style={styles.estatisticaNumero}>
            {equipesFiltradas.filter(e => e.status === 'Confirmado').length}
          </Text>
          <Text style={styles.estatisticaLabel}>CONFIRMADOS</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EQUIPES INSCRITAS</Text>
        <Text style={styles.headerSubtitle}>Temporada 2026</Text>
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
          />
        }
      >
        {/* Barra de Busca */}
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Buscar equipes..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            iconColor={COLORS.primary}
          />
          
          <View style={styles.viewToggle}>
            <TouchableOpacity
              style={[styles.viewButton, viewMode === 'grid' && styles.viewButtonActive]}
              onPress={() => setViewMode('grid')}
            >
              <Icon name="grid" size={20} color={viewMode === 'grid' ? '#FFF' : COLORS.gray} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.viewButton, viewMode === 'list' && styles.viewButtonActive]}
              onPress={() => setViewMode('list')}
            >
              <Icon name="list" size={20} color={viewMode === 'list' ? '#FFF' : COLORS.gray} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Filtros de Categoria */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
        >
          {CATEGORIAS.map((categoria) => (
            <TouchableOpacity
              key={categoria.id}
              style={[
                styles.filterButton,
                selectedCategoria === categoria.id && styles.filterButtonActive
              ]}
              onPress={() => setSelectedCategoria(categoria.id)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedCategoria === categoria.id && styles.filterButtonTextActive
              ]}>
                {categoria.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Estatísticas */}
        {renderEstatisticas()}

        {/* Lista de Equipes */}
        <View style={styles.equipesContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {equipesFiltradas.length} EQUIPES ENCONTRADAS
            </Text>
          </View>

          {viewMode === 'grid' ? (
            <View style={styles.gridContainer}>
              {equipesFiltradas.map(equipe => renderEquipeGrid(equipe))}
            </View>
          ) : (
            <View style={styles.listContainer}>
              {equipesFiltradas.map(equipe => renderEquipeList(equipe))}
            </View>
          )}

          {equipesFiltradas.length === 0 && (
            <View style={styles.emptyState}>
              <Icon name="search" size={60} color="#E0E0E0" />
              <Text style={styles.emptyStateTitle}>Nenhuma equipe encontrada</Text>
              <Text style={styles.emptyStateText}>
                Tente ajustar os filtros ou busca
              </Text>
            </View>
          )}
        </View>

        {/* Informações Importantes */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Icon name="information-circle" size={24} color={COLORS.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Como participar?</Text>
              <Text style={styles.infoText}>
                As inscrições para novas equipes vão até 14/02/2026
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Modal de Detalhes do Time */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedTime && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{selectedTime.nome}</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Icon name="close" size={24} color={COLORS.dark} />
                  </TouchableOpacity>
                </View>
                
                <ScrollView>
                  <Image source={{ uri: selectedTime.imagem }} style={styles.modalImage} />
                  
                  <View style={styles.modalInfoGrid}>
                    <View style={styles.modalInfoItem}>
                      <Icon name="calendar" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoLabel}>Fundação</Text>
                      <Text style={styles.modalInfoValue}>{selectedTime.anoFundacao}</Text>
                    </View>
                    
                    <View style={styles.modalInfoItem}>
                      <Icon name="person" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoLabel}>Jogadores</Text>
                      <Text style={styles.modalInfoValue}>{selectedTime.jogadores}</Text>
                    </View>
                    
                    <View style={styles.modalInfoItem}>
                      <Icon name="trophy" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoLabel}>Pontos</Text>
                      <Text style={styles.modalInfoValue}>{selectedTime.pontos}</Text>
                    </View>
                    
                    <View style={styles.modalInfoItem}>
                      <Icon name="location" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoLabel}>Cidade</Text>
                      <Text style={styles.modalInfoValue}>{selectedTime.cidade}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Técnico</Text>
                    <Text style={styles.modalSectionText}>{selectedTime.tecnico}</Text>
                  </View>
                  
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Categoria</Text>
                    <View style={[styles.modalStatus, { backgroundColor: STATUS_COLORS[selectedTime.status] }]}>
                      <Text style={styles.modalStatusText}>{selectedTime.status}</Text>
                    </View>
                  </View>
                  
                  {selectedTime.jogadoresLista && (
                    <View style={styles.modalSection}>
                      <Text style={styles.modalSectionTitle}>Jogadores Destaque</Text>
                      {selectedTime.jogadoresLista.map(jogador => (
                        <View key={jogador.id} style={styles.jogadorItem}>
                          <View style={styles.jogadorInfo}>
                            <Text style={styles.jogadorNome}>{jogador.nome}</Text>
                            <Text style={styles.jogadorPosicao}>{jogador.posicao}</Text>
                          </View>
                          <Text style={styles.jogadorNumero}>#{jogador.numero}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                  
                  <TouchableOpacity style={styles.modalButton}>
                    <Text style={styles.modalButtonText}>VER TODOS OS JOGADORES</Text>
                  </TouchableOpacity>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginTop: 5,
  },
  searchContainer: {
    padding: 15,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    elevation: 2,
  },
  viewToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  viewButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    marginHorizontal: 5,
  },
  viewButtonActive: {
    backgroundColor: COLORS.primary,
  },
  filtersContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
  },
  filterButtonText: {
    fontSize: 14,
    color: COLORS.gray,
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  estatisticasContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  estatisticasGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  estatisticaCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    elevation: 2,
  },
  estatisticaNumero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  estatisticaLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  equipesContainer: {
    padding: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: (width - 45) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: 120,
  },
  destaqueBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: COLORS.warning,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  destaqueText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  gridContent: {
    padding: 12,
  },
  gridNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  gridCategoria: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 8,
  },
  gridStats: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  statText: {
    fontSize: 11,
    color: COLORS.gray,
    marginLeft: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  listContainer: {
    marginBottom: 20,
  },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    padding: 15,
    elevation: 2,
  },
  listImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  listContent: {
    flex: 1,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  listNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    flex: 1,
  },
  listCategoria: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 8,
  },
  listDetails: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  detailText: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  listFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listStatus: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  listStatusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  listPontos: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyStateTitle: {
    fontSize: 18,
    color: COLORS.gray,
    marginTop: 20,
    marginBottom: 10,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
  },
  infoContainer: {
    padding: 15,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F9FF',
    padding: 15,
    borderRadius: 10,
  },
  infoContent: {
    flex: 1,
    marginLeft: 15,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  modalInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalInfoItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalInfoLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  modalInfoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 2,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 10,
  },
  modalSectionText: {
    fontSize: 16,
    color: COLORS.gray,
  },
  modalStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  modalStatusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  jogadorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  jogadorInfo: {
    flex: 1,
  },
  jogadorNome: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  jogadorPosicao: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 2,
  },
  jogadorNumero: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  modalButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});