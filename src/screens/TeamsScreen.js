import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

const mockTeams = [
  {
    id: '1',
    name: 'Time Alfa',
    sport: 'Futebol',
    members: 25,
    coach: 'Treinador A',
    rating: 4.7,
    image: 'https://via.placeholder.com/100',
  },
  // Adicione mais times...
];

export default function TeamsScreen() {
  const [teams, setTeams] = useState(mockTeams);

  const renderTeam = ({ item }) => (
    <TouchableOpacity style={styles.teamCard}>
      <Image source={{ uri: item.image }} style={styles.teamImage} />
      <View style={styles.teamInfo}>
        <Text style={styles.teamName}>{item.name}</Text>
        <Text style={styles.teamSport}>{item.sport}</Text>
        <Text style={styles.teamCoach}>Treinador: {item.coach}</Text>
        <Text style={styles.teamMembers}>{item.members} membros</Text>
        <Text style={styles.teamRating}>⭐ {item.rating}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Times</Text>
      <FlatList
        data={teams}
        renderItem={renderTeam}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E88E5',
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  teamCard: {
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
    elevation: 5,
  },
  teamImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  teamSport: {
    fontSize: 14,
    color: '#1E88E5',
    fontWeight: '600',
    marginBottom: 5,
  },
  teamCoach: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  teamMembers: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  teamRating: {
    fontSize: 14,
    color: '#FFA000',
    fontWeight: '600',
  },
});