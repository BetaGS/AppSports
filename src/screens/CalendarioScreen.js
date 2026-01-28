import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Dimensions,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import moment from 'moment';
import 'moment/locale/pt-br';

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

// Configurar calendário em português
LocaleConfig.locales['pt-br'] = {
  monthNames: [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ],
  monthNamesShort: [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
  ],
  dayNames: [
    'Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'
  ],
  dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  today: 'Hoje'
};
LocaleConfig.defaultLocale = 'pt-br';

// Dados mockados dos jogos
const JOGOS_DATA = [
  {
    id: '1',
    data: '2024-01-20',
    hora: '10:00',
    timeA: 'Time Ouro',
    timeB: 'Águias do Vôlei',
    local: 'Ginásio Maracanãzinho',
    status: 'agendado',
    categoria: 'Adulto Masculino',
    rodada: '1ª Rodada',
  },
  {
    id: '2',
    data: '2024-01-20',
    hora: '14:00',
    timeA: 'Titans RJ',
    timeB: 'Nova Geração',
    local: 'Ginásio Tijuca',
    status: 'agendado',
    categoria: 'Base Sub-21',
    rodada: '1ª Rodada',
  },
  {
    id: '3',
    data: '2024-01-21',
    hora: '16:00',
    timeA: 'Vôlei Masters',
    timeB: 'Força Jovem',
    local: 'Ginásio Méier',
    status: 'agendado',
    categoria: 'Adulto Feminino',
    rodada: '1ª Rodada',
  },
  {
    id: '4',
    data: '2024-01-15',
    hora: '19:00',
    timeA: 'Time Ouro',
    timeB: 'Força Jovem',
    local: 'Ginásio Maracanãzinho',
    status: 'realizado',
    placarA: 3,
    placarB: 1,
    categoria: 'Adulto Masculino',
    rodada: 'Preliminar',
    melhores: ['João Santos (Time Ouro)', 'Marcos Souza (Time Ouro)'],
  },
  {
    id: '5',
    data: '2024-01-17',
    hora: '20:00',
    timeA: 'Águias do Vôlei',
    timeB: 'Titans RJ',
    local: 'Ginásio Tijuca',
    status: 'realizado',
    placarA: 2,
    placarB: 3,
    categoria: 'Adulto Masculino',
    rodada: 'Preliminar',
    melhores: ['Pedro Oliveira (Águias)', 'Lucas Mendes (Titans)'],
  },
  {
    id: '6',
    data: '2024-01-25',
    hora: '18:00',
    timeA: 'Time Ouro',
    timeB: 'Titans RJ',
    local: 'Ginásio Maracanãzinho',
    status: 'cancelado',
    categoria: 'Adulto Masculino',
    rodada: '2ª Rodada',
    motivo: 'Chuva forte',
  },
];

const RODADAS = [
  { id: 'all', label: 'Todas' },
  { id: 'preliminar', label: 'Preliminar' },
  { id: '1', label: '1ª Rodada' },
  { id: '2', label: '2ª Rodada' },
  { id: 'quartas', label: 'Quartas' },
  { id: 'semifinal', label: 'Semifinal' },
  { id: 'final', label: 'Final' },
];

const STATUS_COLORS = {
  agendado: COLORS.primary,
  realizado: COLORS.success,
  cancelado: COLORS.danger,
  'em andamento': COLORS.warning,
};

export default function CalendarioScreen() {
  const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'));
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedJogo, setSelectedJogo] = useState(null);
  const [selectedRodada, setSelectedRodada] = useState('all');
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' ou 'list'
  const [markedDates, setMarkedDates] = useState({});

  // Inicializar datas marcadas
  React.useEffect(() => {
    const dates = {};
    JOGOS_DATA.forEach(jogo => {
      dates[jogo.data] = {
        marked: true,
        dotColor: STATUS_COLORS[jogo.status],
        selected: jogo.data === selectedDate,
        selectedColor: COLORS.primary,
      };
    });
    setMarkedDates(dates);
  }, [selectedDate]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const jogosDoDia = JOGOS_DATA.filter(jogo => 
    jogo.data === selectedDate &&
    (selectedRodada === 'all' || jogo.rodada.toLowerCase().includes(selectedRodada))
  );

  const handleJogoPress = (jogo) => {
    setSelectedJogo(jogo);
    setModalVisible(true);
  };

  const renderJogoCard = (jogo) => (
    <TouchableOpacity
      key={jogo.id}
      style={styles.jogoCard}
      onPress={() => handleJogoPress(jogo)}
    >
      <View style={styles.jogoHeader}>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[jogo.status] }]}>
          <Text style={styles.statusText}>
            {jogo.status.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.jogoRodada}>{jogo.rodada}</Text>
      </View>
      
      <View style={styles.jogoContent}>
        <View style={styles.timeContainer}>
          <Text style={styles.timeNome} numberOfLines={1}>{jogo.timeA}</Text>
          {jogo.placarA !== undefined && (
            <Text style={styles.timePlacar}>{jogo.placarA}</Text>
          )}
        </View>
        
        <View style={styles.vsContainer}>
          <Text style={styles.vsText}>VS</Text>
          <Text style={styles.jogoHora}>{jogo.hora}</Text>
        </View>
        
        <View style={styles.timeContainer}>
          <Text style={styles.timeNome} numberOfLines={1}>{jogo.timeB}</Text>
          {jogo.placarB !== undefined && (
            <Text style={styles.timePlacar}>{jogo.placarB}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.jogoFooter}>
        <View style={styles.footerItem}>
          <Icon name="location" size={14} color={COLORS.gray} />
          <Text style={styles.footerText}>{jogo.local}</Text>
        </View>
        <Text style={styles.jogoCategoria}>{jogo.categoria}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderAgendaList = () => {
    const jogosPorData = JOGOS_DATA.reduce((acc, jogo) => {
      if (!acc[jogo.data]) {
        acc[jogo.data] = [];
      }
      acc[jogo.data].push(jogo);
      return acc;
    }, {});

    return (
      <ScrollView style={styles.agendaList}>
        {Object.entries(jogosPorData)
          .sort((a, b) => new Date(a[0]) - new Date(b[0]))
          .map(([data, jogos]) => (
            <View key={data} style={styles.diaContainer}>
              <View style={styles.diaHeader}>
                <Text style={styles.diaData}>
                  {moment(data).format('DD [de] MMMM')}
                </Text>
                <Text style={styles.diaSemana}>
                  {moment(data).format('dddd').toUpperCase()}
                </Text>
              </View>
              {jogos.map(jogo => renderJogoCard(jogo))}
            </View>
          ))}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CALENDÁRIO DE JOGOS</Text>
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
        {/* Modo de Visualização */}
        <View style={styles.viewToggleContainer}>
          <TouchableOpacity
            style={[styles.viewToggleButton, viewMode === 'calendar' && styles.viewToggleActive]}
            onPress={() => setViewMode('calendar')}
          >
            <Icon 
              name="calendar" 
              size={20} 
              color={viewMode === 'calendar' ? '#FFF' : COLORS.gray} 
            />
            <Text style={[
              styles.viewToggleText,
              viewMode === 'calendar' && styles.viewToggleTextActive
            ]}>
              CALENDÁRIO
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.viewToggleButton, viewMode === 'list' && styles.viewToggleActive]}
            onPress={() => setViewMode('list')}
          >
            <Icon 
              name="list" 
              size={20} 
              color={viewMode === 'list' ? '#FFF' : COLORS.gray} 
            />
            <Text style={[
              styles.viewToggleText,
              viewMode === 'list' && styles.viewToggleTextActive
            ]}>
              AGENDA
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filtro por Rodada */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
        >
          {RODADAS.map((rodada) => (
            <TouchableOpacity
              key={rodada.id}
              style={[
                styles.filterButton,
                selectedRodada === rodada.id && styles.filterButtonActive
              ]}
              onPress={() => setSelectedRodada(rodada.id)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedRodada === rodada.id && styles.filterButtonTextActive
              ]}>
                {rodada.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Calendário */}
        {viewMode === 'calendar' && (
          <View style={styles.calendarContainer}>
            <Calendar
              current={selectedDate}
              onDayPress={(day) => setSelectedDate(day.dateString)}
              markedDates={{
                ...markedDates,
                [selectedDate]: {
                  ...markedDates[selectedDate],
                  selected: true,
                  selectedColor: COLORS.primary,
                }
              }}
              theme={{
                todayTextColor: COLORS.primary,
                selectedDayBackgroundColor: COLORS.primary,
                selectedDayTextColor: '#FFFFFF',
                arrowColor: COLORS.primary,
                monthTextColor: COLORS.dark,
                textMonthFontWeight: 'bold',
                textDayFontSize: 16,
                textMonthFontSize: 18,
              }}
              style={styles.calendar}
            />
          </View>
        )}

        {/* Data Selecionada */}
        <View style={styles.selectedDateContainer}>
          <Icon name="calendar" size={20} color={COLORS.primary} />
          <Text style={styles.selectedDateText}>
            {moment(selectedDate).format('dddd, DD [de] MMMM [de] YYYY')}
          </Text>
        </View>

        {/* Jogos do Dia */}
        <View style={styles.jogosContainer}>
          <Text style={styles.sectionTitle}>
            {jogosDoDia.length} JOGO{jogosDoDia.length !== 1 ? 'S' : ''} PROGRAMADO{jogosDoDia.length !== 1 ? 'S' : ''}
          </Text>
          
          {viewMode === 'calendar' ? (
            jogosDoDia.length > 0 ? (
              jogosDoDia.map(jogo => renderJogoCard(jogo))
            ) : (
              <View style={styles.emptyState}>
                <Icon name="calendar-outline" size={60} color="#E0E0E0" />
                <Text style={styles.emptyStateTitle}>Nenhum jogo programado</Text>
                <Text style={styles.emptyStateText}>
                  Não há jogos agendados para esta data
                </Text>
              </View>
            )
          ) : (
            renderAgendaList()
          )}
        </View>

        {/* Legenda de Status */}
        <View style={styles.legendaContainer}>
          <Text style={styles.sectionTitle}>LEGENDA DE STATUS</Text>
          <View style={styles.legendaGrid}>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaDot, { backgroundColor: STATUS_COLORS.agendado }]} />
              <Text style={styles.legendaText}>Agendado</Text>
            </View>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaDot, { backgroundColor: STATUS_COLORS.realizado }]} />
              <Text style={styles.legendaText}>Realizado</Text>
            </View>
            <View style={styles.legendaItem}>
              <View style={[styles.legendaDot, { backgroundColor: STATUS_COLORS.cancelado }]} />
              <Text style={styles.legendaText}>Cancelado</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Modal de Detalhes do Jogo */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedJogo && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>DETALHES DO JOGO</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Icon name="close" size={24} color={COLORS.dark} />
                  </TouchableOpacity>
                </View>
                
                <ScrollView>
                  <View style={styles.modalInfo}>
                    <View style={styles.modalInfoRow}>
                      <Icon name="calendar" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoText}>
                        {moment(selectedJogo.data).format('DD/MM/YYYY')} • {selectedJogo.hora}
                      </Text>
                    </View>
                    
                    <View style={styles.modalInfoRow}>
                      <Icon name="location" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoText}>{selectedJogo.local}</Text>
                    </View>
                    
                    <View style={styles.modalInfoRow}>
                      <Icon name="trophy" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoText}>{selectedJogo.categoria}</Text>
                    </View>
                    
                    <View style={styles.modalInfoRow}>
                      <Icon name="flag" size={20} color={COLORS.primary} />
                      <Text style={styles.modalInfoText}>{selectedJogo.rodada}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.modalPlacarContainer}>
                    <View style={styles.modalTime}>
                      <Text style={styles.modalTimeNome}>{selectedJogo.timeA}</Text>
                      {selectedJogo.placarA !== undefined && (
                        <Text style={styles.modalPlacar}>{selectedJogo.placarA}</Text>
                      )}
                    </View>
                    
                    <Text style={styles.modalVs}>X</Text>
                    
                    <View style={styles.modalTime}>
                      <Text style={styles.modalTimeNome}>{selectedJogo.timeB}</Text>
                      {selectedJogo.placarB !== undefined && (
                        <Text style={styles.modalPlacar}>{selectedJogo.placarB}</Text>
                      )}
                    </View>
                  </View>
                  
                  <View style={[styles.modalStatusContainer, { backgroundColor: STATUS_COLORS[selectedJogo.status] + '20' }]}>
                    <Text style={[styles.modalStatusText, { color: STATUS_COLORS[selectedJogo.status] }]}>
                      {selectedJogo.status.toUpperCase()}
                    </Text>
                  </View>
                  
                  {selectedJogo.status === 'realizado' && selectedJogo.melhores && (
                    <View style={styles.modalSection}>
                      <Text style={styles.modalSectionTitle}>DESTAQUES DO JOGO</Text>
                      {selectedJogo.melhores.map((jogador, index) => (
                        <View key={index} style={styles.destaqueItem}>
                          <Icon name="star" size={16} color={COLORS.warning} />
                          <Text style={styles.destaqueText}>{jogador}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                  
                  {selectedJogo.status === 'cancelado' && selectedJogo.motivo && (
                    <View style={styles.modalSection}>
                      <Text style={styles.modalSectionTitle}>MOTIVO DO CANCELAMENTO</Text>
                      <Text style={styles.modalMotivo}>{selectedJogo.motivo}</Text>
                    </View>
                  )}
                  
                  <TouchableOpacity style={styles.modalButton}>
                    <Text style={styles.modalButtonText}>VER DETALHES COMPLETOS</Text>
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
  viewToggleContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#FFFFFF',
  },
  viewToggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    marginHorizontal: 5,
    backgroundColor: '#F0F0F0',
  },
  viewToggleActive: {
    backgroundColor: COLORS.primary,
  },
  viewToggleText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.gray,
    marginLeft: 8,
  },
  viewToggleTextActive: {
    color: '#FFFFFF',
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
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    borderRadius: 15,
    padding: 15,
    marginTop: 10,
    elevation: 3,
  },
  calendar: {
    borderRadius: 10,
  },
  selectedDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  selectedDateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginLeft: 10,
  },
  jogosContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  jogoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  jogoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  jogoRodada: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  jogoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  timeContainer: {
    flex: 1,
    alignItems: 'center',
  },
  timeNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
    marginBottom: 5,
  },
  timePlacar: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  vsContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  vsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray,
  },
  jogoHora: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '600',
    marginTop: 5,
  },
  jogoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 5,
    flex: 1,
  },
  jogoCategoria: {
    fontSize: 12,
    color: COLORS.secondary,
    fontWeight: '600',
  },
  agendaList: {
    marginBottom: 20,
  },
  diaContainer: {
    marginBottom: 20,
  },
  diaHeader: {
    backgroundColor: COLORS.secondary,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  diaData: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  diaSemana: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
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
  legendaContainer: {
    padding: 15,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  legendaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendaDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendaText: {
    fontSize: 12,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  modalInfo: {
    marginBottom: 20,
  },
  modalInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalInfoText: {
    fontSize: 16,
    color: COLORS.dark,
    marginLeft: 10,
    flex: 1,
  },
  modalPlacarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  modalTime: {
    flex: 1,
    alignItems: 'center',
  },
  modalTimeNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
    marginBottom: 10,
  },
  modalPlacar: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  modalVs: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray,
    paddingHorizontal: 20,
  },
  modalStatusContainer: {
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  modalStatusText: {
    fontSize: 16,
    fontWeight: 'bold',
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
  destaqueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  destaqueText: {
    fontSize: 16,
    color: COLORS.dark,
    marginLeft: 10,
    flex: 1,
  },
  modalMotivo: {
    fontSize: 16,
    color: COLORS.danger,
    lineHeight: 24,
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