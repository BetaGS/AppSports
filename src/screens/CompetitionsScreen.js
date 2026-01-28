import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  RefreshControl,
  SectionList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const mockCompetitions = [
  {
    id: '1',
    title: 'Campeonato Brasileiro Série A',
    sport: 'Futebol',
    type: 'Liga Nacional',
    status: 'Em andamento',
    date: '2024-01-15 a 2024-12-08',
    participants: 20,
    location: 'Brasil',
    prize: 'R$ 50.000.000',
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400',
    currentLeader: 'Flamengo',
  },
  {
    id: '2',
    title: 'Superliga de Vôlei',
    sport: 'Vôlei',
    type: 'Liga Nacional',
    status: 'Em andamento',
    date: '2024-10-20 a 2024-05-15',
    participants: 12,
    location: 'Brasil',
    prize: 'R$ 10.000.000',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400',
    currentLeader: 'Sesc RJ',
  },
  {
    id: '3',
    title: 'NBA 2024',
    sport: 'Basquete',
    type: 'Liga Internacional',
    status: 'Em andamento',
    date: '2023-10-24 a 2024-06-20',
    participants: 30,
    location: 'EUA/Canadá',
    prize: 'US$ 15.000.000',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400',
    currentLeader: 'Denver Nuggets',
  },
  {
    id: '4',
    title: 'Jogos Olímpicos Paris 2024',
    sport: 'Múltiplos',
    type: 'Evento Internacional',
    status: 'Próximo',
    date: '2024-07-26 a 2024-08-11',
    participants: 206,
    location: 'Paris, França',
    prize: 'Medalhas',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400',
    currentLeader: 'Não iniciado',
  },
  {
    id: '5',
    title: 'Torneio de Roland Garros',
    sport: 'Tênis',
    type: 'Grand Slam',
    status: 'Finalizado',
    date: '2023-05-28 a 2023-06-11',
    participants: 128,
    location: 'Paris, França',
    prize: '€ 2.500.000',
    image: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c5a?w=400',
    winner: 'Novak Djokovic',
  },
  {
    id: '6',
    title: 'Copa do Mundo de Rugby',
    sport: 'Rugby',
    type: 'Copa do Mundo',
    status: 'Finalizado',
    date: '2023-09-08 a 2023-10-28',
    participants: 20,
    location: 'França',
    prize: '£ 325.000',
    image: 'https://images.unsplash.com/photo-1626248801379-51ee16d2a5bc?w=400',
    winner: 'África do Sul',
  },
  {
    id: '7',
    title: 'Grand Prix de Fórmula 1',
    sport: 'Automobilismo',
    type: 'Grande Prêmio',
    status: 'Em andamento',
    date: '2024-03-02 a 2024-12-08',
    participants: 20,
    location: 'Vários países',
    prize: 'US$ 10.000.000',
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400',
    currentLeader: 'Max Verstappen',
  },
  {
    id: '8',
    title: 'Campeonato Mundial de Natação',
    sport: 'Natação',
    type: 'Campeonato Mundial',
    status: 'Próximo',
    date: '2024-02-11 a 2024-02-18',
    participants: 194,
    location: 'Doha, Qatar',
    prize: 'US$ 60.000',
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400',
    currentLeader: 'Não iniciado',
  },
];

export default function CompetitionsScreen() {
  const [competitions, setCompetitions] = useState(mockCompetitions);
  const [filteredCompetitions, setFilteredCompetitions] = useState(mockCompetitions);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const sports = ['all', 'Futebol', 'Vôlei', 'Basquete', 'Tênis', 'Rugby', 'Automobilismo', 'Natação', 'Múltiplos'];
  const statusOptions = ['all', 'Em andamento', 'Próximo', 'Finalizado'];

  const filterCompetitions = () => {
    let filtered = [...competitions];
    
    // Filtro por busca
    if (search) {
      filtered = filtered.filter(comp =>
        comp.title.toLowerCase().includes(search.toLowerCase()) ||
        comp.location.toLowerCase().includes(search.toLowerCase()) ||
        comp.type.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Filtro por esporte
    if (selectedSport !== 'all') {
      filtered = filtered.filter(comp => comp.sport === selectedSport);
    }
    
    // Filtro por status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(comp => comp.status === selectedStatus);
    }
    
    setFilteredCompetitions(filtered);
  };

  React.useEffect(() => {
    filterCompetitions();
  }, [search, selectedSport, selectedStatus]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Em andamento': return '#4CAF50';
      case 'Próximo': return '#FF9800';
      case 'Finalizado': return '#9E9E9E';
      default: return '#757575';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Em andamento': return 'play-circle';
      case 'Próximo': return 'calendar';
      case 'Finalizado': return 'checkmark-done-circle';
      default: return 'help-circle';
    }
  };

  const renderCompetitionGrid = ({ item }) => (
    <TouchableOpacity style={styles.gridCard}>
      <Image source={{ uri: item.image }} style={styles.gridImage} />
      <View style={styles.gridContent}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Icon name={getStatusIcon(item.status)} size={12} color="#fff" />
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
        <Text style={styles.gridTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.gridSport}>{item.sport}</Text>
        <Text style={styles.gridDate}>{item.date}</Text>
        <View style={styles.gridFooter}>
          <View style={styles.footerItem}>
            <Icon name="location" size={14} color="#666" />
            <Text style={styles.footerText}>{item.location}</Text>
          </View>
          <View style={styles.footerItem}>
            <Icon name="trophy" size={14} color="#666" />
            <Text style={styles.footerText}>{item.prize}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCompetitionList = ({ item }) => (
    <TouchableOpacity style={styles.listCard}>
      <Image source={{ uri: item.image }} style={styles.listImage} />
      <View style={styles.listContent}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle} numberOfLines={1}>{item.title}</Text>
          <View style={[styles.listStatus, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.listStatusText}>{item.status}</Text>
          </View>
        </View>
        <Text style={styles.listSport}>{item.sport} • {item.type}</Text>
        <Text style={styles.listDate}>
          <Icon name="calendar" size={12} color="#666" /> {item.date}
        </Text>
        <View style={styles.listDetails}>
          <View style={styles.detailItem}>
            <Icon name="people" size={14} color="#666" />
            <Text style={styles.detailText}>{item.participants} participantes</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="location" size={14} color="#666" />
            <Text style={styles.detailText}>{item.location}</Text>
          </View>
        </View>
        {item.status === 'Finalizado' ? (
          <Text style={styles.winnerText}>🏆 Vencedor: {item.winner}</Text>
        ) : (
          <Text style={styles.leaderText}>👑 Líder: {item.currentLeader}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const groupedCompetitions = filteredCompetitions.reduce((groups, comp) => {
    const status = comp.status;
    if (!groups[status]) {
      groups[status] = [];
    }
    groups[status].push(comp);
    return groups;
  }, {});

  const sectionData = Object.keys(groupedCompetitions).map(status => ({
    title: status,
    data: groupedCompetitions[status]
  }));

  const renderSectionHeader = ({ section }) => (
    <View style={[styles.sectionHeader, { backgroundColor: getStatusColor(section.title) + '20' }]}>
      <Icon name={getStatusIcon(section.title)} size={20} color={getStatusColor(section.title)} />
      <Text style={[styles.sectionTitle, { color: getStatusColor(section.title) }]}>
        {section.title} ({section.data.length})
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar competições..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.viewButton, viewMode === 'grid' && styles.viewButtonActive]}
            onPress={() => setViewMode('grid')}
          >
            <Icon name="grid" size={20} color={viewMode === 'grid' ? '#fff' : '#666'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.viewButton, viewMode === 'list' && styles.viewButtonActive]}
            onPress={() => setViewMode('list')}
          >
            <Icon name="list" size={20} color={viewMode === 'list' ? '#fff' : '#666'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.viewButton, viewMode === 'section' && styles.viewButtonActive]}
            onPress={() => setViewMode('section')}
          >
            <Icon name="albums" size={20} color={viewMode === 'section' ? '#fff' : '#666'} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          <Text style={styles.filterLabel}>Esporte:</Text>
          {sports.map((sport) => (
            <TouchableOpacity
              key={sport}
              style={[
                styles.filterButton,
                selectedSport === sport && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedSport(sport)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  selectedSport === sport && styles.filterButtonTextActive,
                ]}
              >
                {sport === 'all' ? 'Todos' : sport}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          <Text style={styles.filterLabel}>Status:</Text>
          {statusOptions.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterButton,
                selectedStatus === status && { backgroundColor: getStatusColor(status) },
              ]}
              onPress={() => setSelectedStatus(status)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  selectedStatus === status && styles.filterButtonTextActive,
                ]}
              >
                {status === 'all' ? 'Todos' : status}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {viewMode === 'section' ? (
        <SectionList
          sections={sectionData}
          keyExtractor={(item) => item.id}
          renderItem={renderCompetitionList}
          renderSectionHeader={renderSectionHeader}
          contentContainerStyle={styles.sectionList}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#1E88E5']}
            />
          }
        />
      ) : viewMode === 'grid' ? (
        <FlatList
          data={filteredCompetitions}
          renderItem={renderCompetitionGrid}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridList}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#1E88E5']}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="trophy" size={50} color="#ccc" />
              <Text style={styles.emptyText}>Nenhuma competição encontrada</Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={filteredCompetitions}
          renderItem={renderCompetitionList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.flatList}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#1E88E5']}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="trophy" size={50} color="#ccc" />
              <Text style={styles.emptyText}>Nenhuma competição encontrada</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16,
  },
  viewToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  viewButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginHorizontal: 5,
  },
  viewButtonActive: {
    backgroundColor: '#1E88E5',
  },
  filterRow: {
    marginBottom: 10,
  },
  filterLabel: {
    marginRight: 10,
    color: '#666',
    fontWeight: '500',
    alignSelf: 'center',
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: '#1E88E5',
  },
  filterButtonText: {
    color: '#666',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  // Grid View Styles
  gridList: {
    padding: 10,
  },
  gridCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 5,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  gridImage: {
    width: '100%',
    height: 120,
  },
  gridContent: {
    padding: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  gridSport: {
    fontSize: 12,
    color: '#1E88E5',
    fontWeight: '600',
    marginBottom: 4,
  },
  gridDate: {
    fontSize: 11,
    color: '#666',
    marginBottom: 8,
  },
  gridFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    color: '#666',
    marginLeft: 4,
  },
  // List View Styles
  flatList: {
    padding: 15,
  },
  listCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  listImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  listContent: {
    flex: 1,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  listStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  listStatusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  listSport: {
    fontSize: 14,
    color: '#1E88E5',
    fontWeight: '600',
    marginBottom: 5,
  },
  listDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  listDetails: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  winnerText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  leaderText: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: '600',
  },
  // Section List Styles
  sectionList: {
    padding: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
  },
});