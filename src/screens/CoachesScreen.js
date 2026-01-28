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
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const mockCoaches = [
  {
    id: '1',
    name: 'Carlos Alberto',
    sport: 'Futebol',
    team: 'Time Alfa',
    experience: '15 anos',
    nationality: 'Brasileiro',
    rating: 4.9,
    specialties: ['Tática', 'Preparação Física', 'Desenvolvimento de Jovens'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
  },
  {
    id: '2',
    name: 'Ana Paula Souza',
    sport: 'Vôlei',
    team: 'Time Beta',
    experience: '12 anos',
    nationality: 'Brasileira',
    rating: 4.8,
    specialties: ['Levantamento', 'Defesa', 'Mentalidade Competitiva'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
  },
  {
    id: '3',
    name: 'Roberto Silva',
    sport: 'Basquete',
    team: 'Time Gama',
    experience: '20 anos',
    nationality: 'Americano',
    rating: 4.7,
    specialties: ['Arremesso', 'Defesa', 'Transições Rápidas'],
    image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400',
  },
  {
    id: '4',
    name: 'Mariana Costa',
    sport: 'Natação',
    team: 'Clube Delta',
    experience: '8 anos',
    nationality: 'Portuguesa',
    rating: 4.6,
    specialties: ['Técnica', 'Resistência', 'Preparação Mental'],
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
  },
  {
    id: '5',
    name: 'Takashi Yamamoto',
    sport: 'Judô',
    team: 'Dojô Épsilon',
    experience: '25 anos',
    nationality: 'Japonês',
    rating: 5.0,
    specialties: ['Técnicas de Projeção', 'Ne-waza', 'Filosofia Marcial'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
  },
  {
    id: '6',
    name: 'Sofia Rodriguez',
    sport: 'Tênis',
    team: 'Academia Zeta',
    experience: '10 anos',
    nationality: 'Espanhola',
    rating: 4.5,
    specialties: ['Saque', 'Voleio', 'Preparação Física'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
  },
];

export default function CoachesScreen() {
  const [coaches, setCoaches] = useState(mockCoaches);
  const [filteredCoaches, setFilteredCoaches] = useState(mockCoaches);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [sortBy, setSortBy] = useState('rating'); // 'rating', 'experience', 'name'

  const sports = ['all', 'Futebol', 'Vôlei', 'Basquete', 'Natação', 'Judô', 'Tênis'];

  const filterAndSortCoaches = () => {
    let filtered = [...coaches];
    
    // Filtro por busca
    if (search) {
      filtered = filtered.filter(coach =>
        coach.name.toLowerCase().includes(search.toLowerCase()) ||
        coach.team.toLowerCase().includes(search.toLowerCase()) ||
        coach.specialties.some(s => s.toLowerCase().includes(search.toLowerCase()))
      );
    }
    
    // Filtro por esporte
    if (selectedSport !== 'all') {
      filtered = filtered.filter(coach => coach.sport === selectedSport);
    }
    
    // Ordenação
    filtered.sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (sortBy === 'experience') {
        const aExp = parseInt(a.experience);
        const bExp = parseInt(b.experience);
        return bExp - aExp;
      } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
    
    setFilteredCoaches(filtered);
  };

  React.useEffect(() => {
    filterAndSortCoaches();
  }, [search, selectedSport, sortBy]);

  const onRefresh = () => {
    setRefreshing(true);
    // Simula carregamento de dados
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const handleCoachPress = (coach) => {
    setSelectedCoach(coach);
    setModalVisible(true);
  };

  const renderCoach = ({ item }) => (
    <TouchableOpacity 
      style={styles.coachCard}
      onPress={() => handleCoachPress(item)}
    >
      <Image source={{ uri: item.image }} style={styles.coachImage} />
      <View style={styles.coachInfo}>
        <Text style={styles.coachName}>{item.name}</Text>
        <View style={styles.sportContainer}>
          <Text style={styles.coachSport}>{item.sport}</Text>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={14} color="#FFA000" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        <Text style={styles.coachTeam}>{item.team}</Text>
        <Text style={styles.coachExperience}>Experiência: {item.experience}</Text>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.specialtiesContainer}
        >
          {item.specialties.map((specialty, index) => (
            <View key={index} style={styles.specialtyTag}>
              <Text style={styles.specialtyText}>{specialty}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </TouchableOpacity>
  );

  const CoachDetailsModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.modalContent}>
              {selectedCoach && (
                <>
                  <Image source={{ uri: selectedCoach.image }} style={styles.modalImage} />
                  <Text style={styles.modalName}>{selectedCoach.name}</Text>
                  <Text style={styles.modalSport}>{selectedCoach.sport}</Text>
                  
                  <View style={styles.modalDetailRow}>
                    <Icon name="people" size={20} color="#666" />
                    <Text style={styles.modalDetailText}>{selectedCoach.team}</Text>
                  </View>
                  
                  <View style={styles.modalDetailRow}>
                    <Icon name="time" size={20} color="#666" />
                    <Text style={styles.modalDetailText}>{selectedCoach.experience} de experiência</Text>
                  </View>
                  
                  <View style={styles.modalDetailRow}>
                    <Icon name="flag" size={20} color="#666" />
                    <Text style={styles.modalDetailText}>{selectedCoach.nationality}</Text>
                  </View>
                  
                  <View style={styles.modalDetailRow}>
                    <Icon name="star" size={20} color="#FFA000" />
                    <Text style={styles.modalDetailText}>Avaliação: {selectedCoach.rating}/5.0</Text>
                  </View>
                  
                  <Text style={styles.modalSectionTitle}>Especialidades</Text>
                  <View style={styles.modalSpecialties}>
                    {selectedCoach.specialties.map((specialty, index) => (
                      <View key={index} style={styles.modalSpecialtyTag}>
                        <Text style={styles.modalSpecialtyText}>{specialty}</Text>
                      </View>
                    ))}
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>Fechar</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar treinadores..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
        
        <View style={styles.filterContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.sportFilter}
          >
            {sports.map((sport) => (
              <TouchableOpacity
                key={sport}
                style={[
                  styles.sportButton,
                  selectedSport === sport && styles.sportButtonActive,
                ]}
                onPress={() => setSelectedSport(sport)}
              >
                <Text
                  style={[
                    styles.sportButtonText,
                    selectedSport === sport && styles.sportButtonTextActive,
                  ]}
                >
                  {sport === 'all' ? 'Todos' : sport}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <View style={styles.sortContainer}>
            <Text style={styles.sortLabel}>Ordenar por:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[
                { key: 'rating', label: 'Avaliação' },
                { key: 'experience', label: 'Experiência' },
                { key: 'name', label: 'Nome' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.sortButton,
                    sortBy === option.key && styles.sortButtonActive,
                  ]}
                  onPress={() => setSortBy(option.key)}
                >
                  <Text
                    style={[
                      styles.sortButtonText,
                      sortBy === option.key && styles.sortButtonTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredCoaches}
        renderItem={renderCoach}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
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
            <Icon name="search" size={50} color="#ccc" />
            <Text style={styles.emptyText}>Nenhum treinador encontrado</Text>
            <Text style={styles.emptySubtext}>Tente ajustar seus filtros de busca</Text>
          </View>
        }
        ListHeaderComponent={
          <Text style={styles.resultsCount}>
            {filteredCoaches.length} treinador{filteredCoaches.length !== 1 ? 'es' : ''} encontrado{filteredCoaches.length !== 1 ? 's' : ''}
          </Text>
        }
      />

      <CoachDetailsModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  searchInput: {
    height: 45,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  filterContainer: {
    marginBottom: 10,
  },
  sportFilter: {
    marginBottom: 10,
  },
  sportButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  sportButtonActive: {
    backgroundColor: '#1E88E5',
  },
  sportButtonText: {
    color: '#666',
    fontWeight: '500',
  },
  sportButtonTextActive: {
    color: '#fff',
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortLabel: {
    marginRight: 10,
    color: '#666',
    fontWeight: '500',
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  sortButtonActive: {
    backgroundColor: '#1E88E5',
  },
  sortButtonText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '500',
  },
  sortButtonTextActive: {
    color: '#fff',
  },
  list: {
    padding: 15,
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  coachCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  coachImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
  },
  coachInfo: {
    flex: 1,
  },
  coachName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sportContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  coachSport: {
    fontSize: 14,
    color: '#1E88E5',
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    color: '#FFA000',
    fontWeight: '600',
    marginLeft: 4,
  },
  coachTeam: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  coachExperience: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  specialtiesContainer: {
    marginTop: 5,
  },
  specialtyTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  specialtyText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '500',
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
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    marginBottom: 15,
  },
  modalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  modalSport: {
    fontSize: 18,
    color: '#1E88E5',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalDetailText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 10,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  modalSpecialties: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  modalSpecialtyTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
  },
  modalSpecialtyText: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '500',
  },
  closeButton: {
    backgroundColor: '#1E88E5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});