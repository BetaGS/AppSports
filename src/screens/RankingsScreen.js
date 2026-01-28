import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const mockRankings = {
  futebol: [
    { id: '1', position: 1, name: 'Flamengo', points: 78, matches: 38, wins: 24, draws: 6, losses: 8 },
    { id: '2', position: 2, name: 'Palmeiras', points: 75, matches: 38, wins: 23, draws: 6, losses: 9 },
    { id: '3', position: 3, name: 'Atlético-MG', points: 68, matches: 38, wins: 20, draws: 8, losses: 10 },
    { id: '4', position: 4, name: 'Corinthians', points: 65, matches: 38, wins: 19, draws: 8, losses: 11 },
    { id: '5', position: 5, name: 'São Paulo', points: 62, matches: 38, wins: 18, draws: 8, losses: 12 },
  ],
  volei: [
    { id: '1', position: 1, name: 'Sesc RJ', points: 45, matches: 22, wins: 15, draws: 0, losses: 7 },
    { id: '2', position: 2, name: 'Minas Tênis', points: 42, matches: 22, wins: 14, draws: 0, losses: 8 },
    { id: '3', position: 3, name: 'Osasco', points: 38, matches: 22, wins: 12, draws: 2, losses: 8 },
    { id: '4', position: 4, name: 'Barueri', points: 35, matches: 22, wins: 11, draws: 2, losses: 9 },
    { id: '5', position: 5, name: 'Fluminense', points: 32, matches: 22, wins: 10, draws: 2, losses: 10 },
  ],
  basquete: [
    { id: '1', position: 1, name: 'Flamengo', points: 58, matches: 30, wins: 19, draws: 0, losses: 11 },
    { id: '2', position: 2, name: 'São Paulo', points: 55, matches: 30, wins: 18, draws: 1, losses: 11 },
    { id: '3', position: 3, name: 'Minas', points: 52, matches: 30, wins: 17, draws: 1, losses: 12 },
    { id: '4', position: 4, name: 'Bauru', points: 48, matches: 30, wins: 16, draws: 0, losses: 14 },
    { id: '5', position: 5, name: 'Paulistano', points: 45, matches: 30, wins: 15, draws: 0, losses: 15 },
  ],
};

const chartData = {
  futebol: {
    lineData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        data: [65, 59, 80, 81, 56, 55],
        color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
      }]
    },
    barData: {
      labels: ['FLA', 'PAL', 'CAM', 'COR', 'SAO'],
      datasets: [{
        data: [78, 75, 68, 65, 62]
      }]
    }
  }
};

export default function RankingsScreen() {
  const [selectedSport, setSelectedSport] = useState('futebol');
  const [selectedTimeRange, setSelectedTimeRange] = useState('season');
  const [refreshing, setRefreshing] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const sports = [
    { key: 'futebol', label: 'Futebol', icon: 'football' },
    { key: 'volei', label: 'Vôlei', icon: 'basketball' },
    { key: 'basquete', label: 'Basquete', icon: 'basketball' },
    { key: 'tenis', label: 'Tênis', icon: 'tennisball' },
    { key: 'natacao', label: 'Natação', icon: 'water' },
  ];

  const timeRanges = [
    { key: 'season', label: 'Temporada' },
    { key: 'month', label: 'Último mês' },
    { key: 'week', label: 'Última semana' },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const getPositionColor = (position) => {
    switch (position) {
      case 1: return '#FFD700';
      case 2: return '#C0C0C0';
      case 3: return '#CD7F32';
      default: return '#f0f0f0';
    }
  };

  const renderRankingItem = ({ item, index }) => (
    <TouchableOpacity style={styles.rankingItem}>
      <View style={styles.positionContainer}>
        <View style={[styles.positionCircle, { backgroundColor: getPositionColor(item.position) }]}>
          <Text style={styles.positionText}>{item.position}</Text>
        </View>
      </View>
      
      <View style={styles.teamInfo}>
        <Text style={styles.teamName}>{item.name}</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Icon name="trophy" size={12} color="#666" />
            <Text style={styles.statText}>{item.points} pts</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="game-controller" size={12} color="#666" />
            <Text style={styles.statText}>{item.matches} J</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statText, { color: '#4CAF50' }]}>{item.wins}V</Text>
            <Text style={[styles.statText, { color: '#FF9800' }]}>{item.draws}E</Text>
            <Text style={[styles.statText, { color: '#F44336' }]}>{item.losses}D</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.pointsContainer}>
        <Text style={styles.pointsText}>{item.points}</Text>
        <Text style={styles.pointsLabel}>pontos</Text>
      </View>
    </TouchableOpacity>
  );

  const renderChart = () => {
    if (selectedSport === 'futebol') {
      return (
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Evolução de Pontos</Text>
          <LineChart
            data={chartData.futebol.lineData}
            width={screenWidth - 40}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
              style: {
                borderRadius: 16
              }
            }}
            bezier
            style={styles.chart}
          />
          
          <Text style={styles.chartTitle}>Comparação de Pontos</Text>
          <BarChart
            data={chartData.futebol.barData}
            width={screenWidth - 40}
            height={220}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
              style: {
                borderRadius: 16
              }
            }}
            style={styles.chart}
            showValuesOnTopOfBars
          />
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#1E88E5']}
          />
        }
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.title}>Classificações</Text>
          <Text style={styles.subtitle}>Rankings atualizados em tempo real</Text>
        </View>

        {/* Seletor de Esportes */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.sportsSelector}
        >
          {sports.map((sport) => (
            <TouchableOpacity
              key={sport.key}
              style={[
                styles.sportButton,
                selectedSport === sport.key && styles.sportButtonActive,
              ]}
              onPress={() => setSelectedSport(sport.key)}
            >
              <Icon 
                name={sport.icon} 
                size={24} 
                color={selectedSport === sport.key ? '#fff' : '#666'} 
              />
              <Text style={[
                styles.sportButtonText,
                selectedSport === sport.key && styles.sportButtonTextActive,
              ]}>
                {sport.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Seletor de Período */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.timeSelector}
        >
          {timeRanges.map((range) => (
            <TouchableOpacity
              key={range.key}
              style={[
                styles.timeButton,
                selectedTimeRange === range.key && styles.timeButtonActive,
              ]}
              onPress={() => setSelectedTimeRange(range.key)}
            >
              <Text style={[
                styles.timeButtonText,
                selectedTimeRange === range.key && styles.timeButtonTextActive,
              ]}>
                {range.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Estatísticas Rápidas */}
        <View style={styles.statsToggle}>
          <TouchableOpacity
            style={styles.statsButton}
            onPress={() => setShowStats(!showStats)}
          >
            <Icon name="stats-chart" size={20} color="#fff" />
            <Text style={styles.statsButtonText}>
              {showStats ? 'Ocultar Gráficos' : 'Mostrar Gráficos'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Gráficos */}
        {showStats && renderChart()}

        {/* Tabela de Classificação */}
        <View style={styles.rankingHeader}>
          <View style={styles.rankingTitleContainer}>
            <Icon name="trophy" size={24} color="#FFD700" />
            <Text style={styles.rankingTitle}>Classificação - {sports.find(s => s.key === selectedSport)?.label}</Text>
          </View>
          
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderCell}>Posição</Text>
            <Text style={styles.tableHeaderCell}>Time</Text>
            <Text style={styles.tableHeaderCell}>Pontos</Text>
          </View>
        </View>

        <FlatList
          data={mockRankings[selectedSport] || []}
          renderItem={renderRankingItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.rankingList}
        />

        {/* Legenda */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#FFD700' }]} />
            <Text style={styles.legendText}>1º Lugar</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#C0C0C0' }]} />
            <Text style={styles.legendText}>2º Lugar</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#CD7F32' }]} />
            <Text style={styles.legendText}>3º Lugar</Text>
          </View>
        </View>

        {/* Informações Adicionais */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Icon name="information-circle" size={24} color="#1E88E5" />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Como é calculado?</Text>
              <Text style={styles.infoText}>
                Vitória: 3 pontos | Empate: 1 ponto | Derrota: 0 pontos
              </Text>
            </View>
          </View>
          
          <View style={styles.infoCard}>
            <Icon name="time" size={24} color="#1E88E5" />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Atualização</Text>
              <Text style={styles.infoText}>
                As classificações são atualizadas automaticamente após cada partida
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1E88E5',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#E3F2FD',
  },
  sportsSelector: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  sportButton: {
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
    minWidth: 90,
  },
  sportButtonActive: {
    backgroundColor: '#1E88E5',
  },
  sportButtonText: {
    marginTop: 5,
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  sportButtonTextActive: {
    color: '#fff',
  },
  timeSelector: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  timeButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  timeButtonActive: {
    backgroundColor: '#1E88E5',
  },
  timeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  timeButtonTextActive: {
    color: '#fff',
  },
  statsToggle: {
    padding: 15,
    backgroundColor: '#fff',
  },
  statsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E88E5',
    paddingVertical: 12,
    borderRadius: 8,
  },
  statsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  chartContainer: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  rankingHeader: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 10,
  },
  rankingTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  rankingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tableHeaderCell: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
  },
  rankingList: {
    backgroundColor: '#fff',
  },
  rankingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  positionContainer: {
    width: 60,
    alignItems: 'center',
  },
  positionCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  positionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  statText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    marginRight: 4,
  },
  pointsContainer: {
    width: 60,
    alignItems: 'center',
  },
  pointsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E88E5',
  },
  pointsLabel: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 15,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
  infoContainer: {
    padding: 15,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F9FF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoContent: {
    flex: 1,
    marginLeft: 15,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
  },
});