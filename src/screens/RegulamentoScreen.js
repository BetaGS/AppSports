import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Share,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Pdf from 'react-native-pdf';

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

const FAQ_REGULAMENTO = [
  {
    pergunta: 'Mesmo que eu tenha jogado em 2025, preciso me inscrever novamente?',
    resposta: 'SIM. Todos os atletas devem realizar nova inscrição para a temporada 2026, independentemente de terem participado na edição anterior. O regulamento exige nova inscrição a cada temporada.',
    artigo: 'Artigo 5.1',
    aberto: false,
  },
  {
    pergunta: 'Joguei ano passado, devo solicitar convite à gestão?',
    resposta: 'SIM. Atletas que participaram em 2025 devem solicitar convite à gestão através do sistema de inscrição. Este procedimento garante a continuidade da participação.',
    artigo: 'Artigo 5.3',
    aberto: false,
  },
  {
    pergunta: 'Qual o prazo para inscrições?',
    resposta: 'As inscrições para adultos vão até 24/01/2026. Vagas protegidas até 11/01/2026. Base até 05/02/2026 e novas equipes até 14/02/2026.',
    artigo: 'Artigo 6.2',
    aberto: false,
  },
  {
    pergunta: 'Quais documentos são necessários?',
    resposta: 'RG, CPF, comprovante de residência, atestado médico e 2 fotos 3x4. Para menores de idade, declaração de autorização dos responsáveis.',
    artigo: 'Artigo 7.1',
    aberto: false,
  },
  {
    pergunta: 'Como funciona o sistema de pontuação?',
    resposta: 'Vitória por 3x0 ou 3x1: 3 pontos; Vitória por 3x2: 2 pontos; Derrota por 2x3: 1 ponto; Derrota por 0x3 ou 1x3: 0 pontos.',
    artigo: 'Artigo 12.4',
    aberto: false,
  },
  {
    pergunta: 'Quantos atletas por equipe?',
    resposta: 'Mínimo de 10 e máximo de 15 atletas por equipe. Devem ser registrados no sistema até 48h antes do primeiro jogo.',
    artigo: 'Artigo 8.2',
    aberto: false,
  },
];

const ARTIGOS_REGULAMENTO = [
  {
    id: 1,
    titulo: 'DISPOSIÇÕES GERAIS',
    conteudo: [
      'A LIVERJ Supercopa Rio é organizada pela Liga de Voleibol do Estado do Rio de Janeiro.',
      'A competição tem por finalidade promover o voleibol carioca em todas as categorias.',
      'A temporada 2026 compreende o período de janeiro a dezembro de 2026.',
    ],
  },
  {
    id: 2,
    titulo: 'DA INSCRIÇÃO',
    conteudo: [
      'As inscrições devem ser realizadas exclusivamente pelo sistema oficial.',
      'O atleta deve ter no mínimo 16 anos completos para categoria adulto.',
      'É obrigatório o envio de documentação completa dentro dos prazos estabelecidos.',
      'A taxa de inscrição não será devolvida em caso de desistência.',
    ],
  },
  {
    id: 3,
    titulo: 'DAS EQUIPES',
    conteudo: [
      'Cada equipe deve possuir um técnico responsável registrado.',
      'O uniforme completo é obrigatório para todos os jogos.',
      'É permitida a substituição de até 3 atletas durante a temporada.',
      'A equipe deve apresentar relatório médico para atletas lesionados.',
    ],
  },
  {
    id: 4,
    titulo: 'DOS JOGOS',
    conteudo: [
      'Os jogos serão realizados nos ginásios oficiais da liga.',
      'O horário de aquecimento é de 30 minutos antes do jogo.',
      'A equipe que não comparecer perderá o jogo por W.O.',
      'O árbitro principal tem a palavra final em todas as decisões.',
    ],
  },
  {
    id: 5,
    titulo: 'DA PONTUAÇÃO E CLASSIFICAÇÃO',
    conteudo: [
      'A classificação será determinada pelo número de pontos conquistados.',
      'Em caso de empate, serão considerados: sets average, pontos average, confronto direto.',
      'As 8 melhores equipes classificam-se para os playoffs.',
      'A final será disputada em jogo único em local neutro.',
    ],
  },
  {
    id: 6,
    titulo: 'DAS PENALIDADES',
    conteudo: [
      'Conduta antidesportiva: suspensão de 1 a 3 jogos.',
      'Agressão física: suspensão mínima de 5 jogos.',
      'Doping: suspensão por 2 temporadas.',
      'Recursos devem ser protocolados em até 48h após o jogo.',
    ],
  },
];

export default function RegulamentoScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [artigoExpandido, setArtigoExpandido] = useState({});
  const [pdfVisible, setPdfVisible] = useState(false);

  const handleFaqPress = (index) => {
    const newSelected = selectedFaq === index ? null : index;
    setSelectedFaq(newSelected);
  };

  const toggleArtigo = (id) => {
    setArtigoExpandido(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Confira o regulamento completo da LIVERJ Supercopa Rio 2026',
        url: 'https://www.liverj.com.br/regulamento',
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleDownload = () => {
    Linking.openURL('https://www.liverj.com.br/regulamento.pdf');
  };

  const handleContact = () => {
    Linking.openURL('mailto:regulamento@liverj.com.br');
  };

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>REGULAMENTO</Text>
        <Text style={styles.headerSubtitle}>LIVERJ Supercopa Rio 2026</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Aviso Importante */}
        <View style={styles.avisoContainer}>
          <View style={styles.avisoIcon}>
            <Icon name="warning" size={24} color={COLORS.warning} />
          </View>
          <View style={styles.avisoContent}>
            <Text style={styles.avisoTitle}>LEIA ATENTAMENTE</Text>
            <Text style={styles.avisoText}>
              O não cumprimento do regulamento pode resultar em penalidades, incluindo desclassificação.
            </Text>
          </View>
        </View>

        {/* Ações Rápidas */}
        <View style={styles.acoesContainer}>
          <TouchableOpacity style={styles.acaoButton} onPress={handleDownload}>
            <Icon name="download" size={24} color={COLORS.primary} />
            <Text style={styles.acaoText}>BAIXAR PDF</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.acaoButton} onPress={handleShare}>
            <Icon name="share-social" size={24} color={COLORS.secondary} />
            <Text style={styles.acaoText}>COMPARTILHAR</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.acaoButton} onPress={handleContact}>
            <Icon name="mail" size={24} color={COLORS.success} />
            <Text style={styles.acaoText}>DÚVIDAS</Text>
          </TouchableOpacity>
        </View>

        {/* Sumário */}
        <View style={styles.sumarioContainer}>
          <Text style={styles.sectionTitle}>SUMÁRIO</Text>
          <View style={styles.sumarioList}>
            {ARTIGOS_REGULAMENTO.map((artigo) => (
              <TouchableOpacity
                key={artigo.id}
                style={styles.sumarioItem}
                onPress={() => toggleArtigo(artigo.id)}
              >
                <View style={styles.sumarioHeader}>
                  <View style={styles.artigoNumero}>
                    <Text style={styles.artigoNumeroText}>ART. {artigo.id}</Text>
                  </View>
                  <Text style={styles.artigoTitulo}>{artigo.titulo}</Text>
                  <Icon 
                    name={artigoExpandido[artigo.id] ? "chevron-up" : "chevron-down"} 
                    size={20} 
                    color={COLORS.primary}
                  />
                </View>
                
                {artigoExpandido[artigo.id] && (
                  <View style={styles.artigoConteudo}>
                    {artigo.conteudo.map((item, index) => (
                      <View key={index} style={styles.artigoItem}>
                        <View style={styles.bulletPoint} />
                        <Text style={styles.artigoTexto}>{item}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* FAQ do Regulamento */}
        <View style={styles.faqContainer}>
          <Text style={styles.sectionTitle}>DÚVIDAS FREQUENTES</Text>
          
          {FAQ_REGULAMENTO.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.faqItem}
              onPress={() => handleFaqPress(index)}
            >
              <View style={styles.faqHeader}>
                <View style={styles.faqInfo}>
                  <Text style={styles.faqArtigo}>{item.artigo}</Text>
                  <Text style={styles.faqPergunta} numberOfLines={2}>
                    {item.pergunta}
                  </Text>
                </View>
                <Icon 
                  name={selectedFaq === index ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color={COLORS.primary}
                />
              </View>
              
              {selectedFaq === index && (
                <View style={styles.faqRespostaContainer}>
                  <Text style={styles.faqResposta}>{item.resposta}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Penalidades */}
        <View style={styles.penalidadesContainer}>
          <Text style={styles.sectionTitle}>PRINCIPAIS PENALIDADES</Text>
          <View style={styles.penalidadesGrid}>
            <View style={styles.penalidadeCard}>
              <Icon name="alert-circle" size={30} color={COLORS.warning} />
              <Text style={styles.penalidadeTitulo}>ADVERTÊNCIA</Text>
              <Text style={styles.penalidadeDesc}>
                Conduta antidesportiva leve
              </Text>
            </View>
            
            <View style={styles.penalidadeCard}>
              <Icon name="close-circle" size={30} color={COLORS.danger} />
              <Text style={styles.penalidadeTitulo}>EXPULSÃO</Text>
              <Text style={styles.penalidadeDesc}>
                Agressão ou ofensas graves
              </Text>
            </View>
            
            <View style={styles.penalidadeCard}>
              <Icon name="ban" size={30} color={COLORS.dark} />
              <Text style={styles.penalidadeTitulo}>SUSPENSÃO</Text>
              <Text style={styles.penalidadeDesc}>
                1-3 jogos por infrações
              </Text>
            </View>
            
            <View style={styles.penalidadeCard}>
              <Icon name="thumbs-down" size={30} color={COLORS.gray} />
              <Text style={styles.penalidadeTitulo}>DESCLASSIFICAÇÃO</Text>
              <Text style={styles.penalidadeDesc}>
                Infrações muito graves
              </Text>
            </View>
          </View>
        </View>

        {/* Contato */}
        <View style={styles.contatoContainer}>
          <Text style={styles.sectionTitle}>CONTATO E SUPORTE</Text>
          <View style={styles.contatoInfo}>
            <View style={styles.contatoItem}>
              <Icon name="mail" size={20} color={COLORS.primary} />
              <Text style={styles.contatoText}>regulamento@liverj.com.br</Text>
            </View>
            
            <View style={styles.contatoItem}>
              <Icon name="call" size={20} color={COLORS.primary} />
              <Text style={styles.contatoText}>(21) 99999-9999</Text>
            </View>
            
            <View style={styles.contatoItem}>
              <Icon name="time" size={20} color={COLORS.primary} />
              <Text style={styles.contatoText}>Seg-Sex: 9h às 18h</Text>
            </View>
          </View>
        </View>

        {/* Rodapé Informativo */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>
            Última atualização: 10/01/2024
          </Text>
          <Text style={styles.footerText}>
            Versão do regulamento: 2.1.2026
          </Text>
        </View>
      </ScrollView>

      {/* Botão Flutuante para PDF */}
      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={() => setPdfVisible(true)}
      >
        <Icon name="document-text" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Modal de PDF */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={pdfVisible}
        onRequestClose={() => setPdfVisible(false)}
      >
        <View style={styles.pdfModalContainer}>
          <View style={styles.pdfModalHeader}>
            <Text style={styles.pdfModalTitle}>Regulamento Completo</Text>
            <TouchableOpacity onPress={() => setPdfVisible(false)}>
              <Icon name="close" size={24} color={COLORS.dark} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.pdfContainer}>
            <Text style={styles.pdfPlaceholder}>
              PDF do regulamento seria carregado aqui
            </Text>
            <Text style={styles.pdfInfo}>
              Em produção, o PDF completo estará disponível em breve
            </Text>
          </View>
          
          <TouchableOpacity 
            style={styles.pdfButton}
            onPress={handleDownload}
          >
            <Text style={styles.pdfButtonText}>BAIXAR PDF COMPLETO</Text>
          </TouchableOpacity>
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
  content: {
    flex: 1,
  },
  avisoContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF9E6',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.warning + '50',
  },
  avisoIcon: {
    marginRight: 15,
  },
  avisoContent: {
    flex: 1,
  },
  avisoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  avisoText: {
    fontSize: 14,
    color: COLORS.dark,
    lineHeight: 20,
  },
  acoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    borderRadius: 10,
    elevation: 2,
  },
  acaoButton: {
    alignItems: 'center',
    padding: 10,
  },
  acaoText: {
    fontSize: 12,
    color: COLORS.dark,
    marginTop: 8,
    fontWeight: '600',
  },
  sumarioContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  sumarioList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  sumarioItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sumarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  artigoNumero: {
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 15,
  },
  artigoNumeroText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  artigoTitulo: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  artigoConteudo: {
    padding: 15,
    paddingTop: 0,
    backgroundColor: '#F8F9FA',
  },
  artigoItem: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 8,
    marginRight: 10,
  },
  artigoTexto: {
    flex: 1,
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  faqContainer: {
    padding: 15,
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  faqInfo: {
    flex: 1,
    marginRight: 10,
  },
  faqArtigo: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  faqPergunta: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '600',
  },
  faqRespostaContainer: {
    padding: 15,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  faqResposta: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  penalidadesContainer: {
    padding: 15,
  },
  penalidadesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  penalidadeCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
  },
  penalidadeTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 10,
    marginBottom: 5,
    textAlign: 'center',
  },
  penalidadeDesc: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
  },
  contatoContainer: {
    padding: 15,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    borderRadius: 10,
    elevation: 2,
  },
  contatoInfo: {
    marginTop: 10,
  },
  contatoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  contatoText: {
    fontSize: 14,
    color: COLORS.dark,
    marginLeft: 10,
    flex: 1,
  },
  footerInfo: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 5,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  pdfModalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  pdfModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  pdfModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  pdfContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  pdfPlaceholder: {
    fontSize: 18,
    color: COLORS.gray,
    marginBottom: 10,
  },
  pdfInfo: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
  },
  pdfButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  pdfButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});