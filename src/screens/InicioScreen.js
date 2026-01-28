import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import 'moment/locale/pt-br';

const { width } = Dimensions.get('window');

// Cores do LIVERJ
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

export default function InicioScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [avisos, setAvisos] = useState([
    {
      id: '1',
      titulo: 'INSCRIÇÕES ABERTAS!',
      descricao: 'Período de inscrições para temporada 2026',
      data: '2024-01-10',
      tipo: 'urgente',
      lido: false,
    },
    {
      id: '2',
      titulo: 'PRAZO ADULTO',
      descricao: 'Inscrições para adulto até 24/01/2026',
      data: '2024-01-10',
      tipo: 'prazo',
      lido: true,
    },
    {
      id: '3',
      titulo: 'VAGAS PROTEGIDAS',
      descricao: 'Vagas protegidas até 11/01/2026',
      data: '2024-01-09',
      tipo: 'info',
      lido: true,
    },
    {
      id: '4',
      titulo: 'INSCRIÇÕES BASE',
      descricao: 'Inscrições da base até 05/02/2026',
      data: '2024-01-08',
      tipo: 'info',
      lido: true,
    },
    {
      id: '5',
      titulo: 'NOVAS EQUIPES',
      descricao: 'Inscrições de novas equipes até 14/02/2026',
      data: '2024-01-08',
      tipo: 'info',
      lido: true,
    },
  ]);

  const [destaques, setDestaques] = useState([
    {
      id: '1',
      titulo: 'CAMPEÃO 2025',
      subtitulo: 'Time Ouro se consagra campeão',
      imagem: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800',
    },
    {
      id: '2',
      titulo: 'SUPERCOPA RIO',
      subtitulo: 'Maior liga de vôlei do RJ',
      imagem: 'https://images.unsplash.com/photo-1592656094267-764a766933d3?w=800',
    },
    {
      id: '3',
      titulo: 'EDIÇÃO 2026',
      subtitulo: 'Novas regras e premiações',
      imagem: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=800',
    },
  ]);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % destaques.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [destaques.length]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      // Simula atualização de dados
      setRefreshing(false);
      Alert.alert('Atualizado', 'Conteúdo atualizado com sucesso!');
    }, 1500);
  };

  const renderTipoIcone = (tipo) => {
    switch (tipo) {
      case 'urgente':
        return <Icon name="alert-circle" size={20} color={COLORS.danger} />;
      case 'prazo':
        return <Icon name="time" size={20} color={COLORS.warning} />;
      case 'info':
        return <Icon name="information-circle" size={20} color={COLORS.primary} />;
      default:
        return <Icon name="megaphone" size={20} color={COLORS.secondary} />;
    }
  };

  const marcarComoLido = (id) => {
    setAvisos(avisos.map(aviso => 
      aviso.id === id ? { ...aviso, lido: true } : aviso
    ));
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[COLORS.primary]}
        />
      }
    >
      {/* Cabeçalho Hero */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>LIVERJ</Text>
          <Text style={styles.heroSubtitle}>SUPERCOPA RIO 2026</Text>
          <Text style={styles.heroTagline}>Liga Carioca de Vôlei</Text>
        </View>
        <View style={styles.heroStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>50+</Text>
            <Text style={styles.statLabel}>Equipes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1000+</Text>
            <Text style={styles.statLabel}>Atletas</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Anos</Text>
          </View>
        </View>
      </View>

      {/* Carrossel de Destaques */}
      <View style={styles.carouselContainer}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const slide = Math.round(e.nativeEvent.contentOffset.x / width);
            setCurrentSlide(slide);
          }}
          scrollEventThrottle={16}
        >
          {destaques.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.carouselItem}
              activeOpacity={0.9}
            >
              <Image 
                source={{ uri: item.imagem }} 
                style={styles.carouselImage}
                resizeMode="cover"
              />
              <View style={styles.carouselOverlay}>
                <Text style={styles.carouselTitle}>{item.titulo}</Text>
                <Text style={styles.carouselSubtitle}>{item.subtitulo}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        {/* Indicadores do Carrossel */}
        <View style={styles.carouselIndicators}>
          {destaques.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                currentSlide === index && styles.indicatorActive
              ]}
            />
          ))}
        </View>
      </View>

      {/* Ações Rápidas */}
      <View style={styles.actionsContainer}>
        <Text style={styles.sectionTitle}>AÇÕES RÁPIDAS</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: COLORS.success }]}
            onPress={() => navigation.navigate('Inscrições')}
          >
            <Icon name="clipboard" size={30} color="#FFF" />
            <Text style={styles.actionText}>INSCREVER-SE</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: COLORS.secondary }]}
            onPress={() => navigation.navigate('Equipes')}
          >
            <Icon name="people" size={30} color="#FFF" />
            <Text style={styles.actionText}>EQUIPES</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: COLORS.warning }]}
            onPress={() => navigation.navigate('Calendário')}
          >
            <Icon name="calendar" size={30} color="#FFF" />
            <Text style={styles.actionText}>CALENDÁRIO</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: COLORS.danger }]}
            onPress={() => navigation.navigate('Regulamento')}
          >
            <Icon name="document-text" size={30} color="#FFF" />
            <Text style={styles.actionText}>REGULAMENTO</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Avisos Importantes */}
      <View style={styles.avisosContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>AVISOS IMPORTANTES</Text>
          <TouchableOpacity>
            <Text style={styles.verTodos}>VER TODOS</Text>
          </TouchableOpacity>
        </View>
        
        {avisos.map((aviso) => (
          <TouchableOpacity 
            key={aviso.id} 
            style={[
              styles.avisoItem,
              !aviso.lido && styles.avisoNaoLido
            ]}
            onPress={() => marcarComoLido(aviso.id)}
          >
            <View style={styles.avisoIcon}>
              {renderTipoIcone(aviso.tipo)}
            </View>
            <View style={styles.avisoContent}>
              <Text style={styles.avisoTitulo}>{aviso.titulo}</Text>
              <Text style={styles.avisoDescricao}>{aviso.descricao}</Text>
              <Text style={styles.avisoData}>
                {moment(aviso.data).format('DD/MM/YYYY')}
              </Text>
            </View>
            {!aviso.lido && (
              <View style={styles.notificationDot} />
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Contagem Regressiva para Prazos */}
      <View style={styles.contagemContainer}>
        <Text style={styles.sectionTitle}>PRÓXIMOS PRAZOS</Text>
        <View style={styles.contagemGrid}>
          <View style={styles.contagemItem}>
            <Text style={styles.contagemDias}>14</Text>
            <Text style={styles.contagemLabel}>DIAS</Text>
            <Text style={styles.contagemDesc}>Adulto até 24/01</Text>
          </View>
          <View style={styles.contagemItem}>
            <Text style={styles.contagemDias}>5</Text>
            <Text style={styles.contagemLabel}>DIAS</Text>
            <Text style={styles.contagemDesc}>Vagas até 11/01</Text>
          </View>
          <View style={styles.contagemItem}>
            <Text style={styles.contagemDias}>31</Text>
            <Text style={styles.contagemLabel}>DIAS</Text>
            <Text style={styles.contagemDesc}>Base até 05/02</Text>
          </View>
        </View>
      </View>

      {/* Rodapé Informativo */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>LIVERJ SUPERCOPA RIO</Text>
        <Text style={styles.footerText}>Maior competição de vôlei do Rio de Janeiro</Text>
        <Text style={styles.footerContact}>Contato: liverj@supercopa.com.br</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  heroSection: {
    backgroundColor: COLORS.primary,
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  heroContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  heroSubtitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFD700',
    marginTop: -5,
    letterSpacing: 1,
  },
  heroTagline: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 5,
    opacity: 0.9,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    paddingVertical: 15,
    marginTop: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  carouselContainer: {
    marginTop: 20,
    height: 200,
  },
  carouselItem: {
    width: width - 40,
    marginHorizontal: 20,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  carouselOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 15,
  },
  carouselTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  carouselSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
    marginTop: 5,
  },
  carouselIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CCCCCC',
    marginHorizontal: 4,
  },
  indicatorActive: {
    backgroundColor: COLORS.primary,
    width: 20,
  },
  actionsContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: (width - 60) / 2,
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  avisosContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  verTodos: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  avisoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  avisoNaoLido: {
    backgroundColor: '#FFF9E6',
  },
  avisoIcon: {
    marginRight: 15,
  },
  avisoContent: {
    flex: 1,
  },
  avisoTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 4,
  },
  avisoDescricao: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 4,
  },
  avisoData: {
    fontSize: 12,
    color: '#999999',
  },
  notificationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.danger,
  },
  contagemContainer: {
    padding: 20,
  },
  contagemGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contagemItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  contagemDias: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  contagemLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginVertical: 5,
  },
  contagemDesc: {
    fontSize: 11,
    color: COLORS.dark,
    textAlign: 'center',
  },
  footer: {
    backgroundColor: COLORS.secondary,
    marginTop: 20,
    padding: 20,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  footerText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 10,
  },
  footerContact: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
});