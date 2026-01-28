import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ProgressBar } from 'react-native-paper';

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

const FAQ_DATA = [
  {
    pergunta: 'Mesmo que eu tenha jogado em 2025, preciso me inscrever novamente?',
    resposta: 'SIM. Todos os atletas devem realizar nova inscrição para a temporada 2026, independentemente de terem participado na edição anterior.',
    aberto: false,
  },
  {
    pergunta: 'Joguei ano passado, devo solicitar convite à gestão?',
    resposta: 'SIM. Atletas que participaram em 2025 devem solicitar convite à gestão através do sistema de inscrição.',
    aberto: false,
  },
  {
    pergunta: 'Quando começam as inscrições de atletas?',
    resposta: 'O calendário completo será lançado em breve. Fique atento aos avisos no app e no site oficial.',
    aberto: false,
  },
  {
    pergunta: 'Posso me inscrever em mais de uma categoria?',
    resposta: 'Não. Cada atleta pode se inscrever em apenas uma categoria por temporada.',
    aberto: false,
  },
  {
    pergunta: 'Qual o valor da inscrição?',
    resposta: 'Os valores variam por categoria e serão divulgados no momento da abertura oficial das inscrições.',
    aberto: false,
  },
];

const PRAZOS = [
  { id: 1, titulo: 'VAGAS PROTEGIDAS', data: '11/01/2026', tipo: 'protegida' },
  { id: 2, titulo: 'INSCRIÇÃO ADULTO', data: '24/01/2026', tipo: 'adulto' },
  { id: 3, titulo: 'INSCRIÇÃO BASE', data: '05/02/2026', tipo: 'base' },
  { id: 4, titulo: 'NOVAS EQUIPES', data: '14/02/2026', tipo: 'nova' },
];

export default function InscricoesScreen() {
  const [step, setStep] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [formData, setFormData] = useState({
    tipo: '',
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    dataNascimento: '',
    posicao: '',
    timeAtual: '',
    jogou2025: false,
    precisaConvite: false,
    termosAceitos: false,
  });

  const handleFaqPress = (index) => {
    const newFaq = [...FAQ_DATA];
    newFaq[index].aberto = !newFaq[index].aberto;
    setSelectedFaq(index);
  };

  const handleNextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      Alert.alert(
        'Inscrição Completa!',
        'Sua inscrição foi enviada para análise. Você receberá um e-mail de confirmação em breve.',
        [{ text: 'OK', onPress: () => setStep(1) }]
      );
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Tipo de Inscrição</Text>
            <Text style={styles.stepDescription}>Selecione o tipo de inscrição desejada</Text>
            
            <TouchableOpacity 
              style={[
                styles.optionButton,
                formData.tipo === 'adulto' && styles.optionSelected
              ]}
              onPress={() => setFormData({...formData, tipo: 'adulto'})}
            >
              <View style={styles.optionHeader}>
                <Icon name="person" size={24} color={formData.tipo === 'adulto' ? '#FFF' : COLORS.primary} />
                <View style={styles.optionTextContainer}>
                  <Text style={[
                    styles.optionTitle,
                    formData.tipo === 'adulto' && styles.optionTitleSelected
                  ]}>
                    INSCRIÇÃO ADULTO
                  </Text>
                  <Text style={[
                    styles.optionSubtitle,
                    formData.tipo === 'adulto' && styles.optionSubtitleSelected
                  ]}>
                    Prazo: 24/01/2026
                  </Text>
                </View>
              </View>
              <View style={styles.optionBadge}>
                <Text style={styles.optionBadgeText}>MAIS POPULAR</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton,
                formData.tipo === 'base' && styles.optionSelected
              ]}
              onPress={() => setFormData({...formData, tipo: 'base'})}
            >
              <View style={styles.optionHeader}>
                <Icon name="people" size={24} color={formData.tipo === 'base' ? '#FFF' : COLORS.secondary} />
                <View style={styles.optionTextContainer}>
                  <Text style={[
                    styles.optionTitle,
                    formData.tipo === 'base' && styles.optionTitleSelected
                  ]}>
                    INSCRIÇÃO BASE
                  </Text>
                  <Text style={[
                    styles.optionSubtitle,
                    formData.tipo === 'base' && styles.optionSubtitleSelected
                  ]}>
                    Prazo: 05/02/2026
                  </Text>
                </View>
              </View>
              <Text style={styles.optionDescription}>
                Para atletas da categoria de base (sub-18, sub-21)
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.optionButton,
                formData.tipo === 'nova' && styles.optionSelected
              ]}
              onPress={() => setFormData({...formData, tipo: 'nova'})}
            >
              <View style={styles.optionHeader}>
                <Icon name="add-circle" size={24} color={formData.tipo === 'nova' ? '#FFF' : COLORS.success} />
                <View style={styles.optionTextContainer}>
                  <Text style={[
                    styles.optionTitle,
                    formData.tipo === 'nova' && styles.optionTitleSelected
                  ]}>
                    NOVA EQUIPE
                  </Text>
                  <Text style={[
                    styles.optionSubtitle,
                    formData.tipo === 'nova' && styles.optionSubtitleSelected
                  ]}>
                    Prazo: 14/02/2026
                  </Text>
                </View>
              </View>
              <Text style={styles.optionDescription}>
                Para equipes que desejam participar pela primeira vez
              </Text>
            </TouchableOpacity>
          </View>
        );
      
      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Dados Pessoais</Text>
            <Text style={styles.stepDescription}>Preencha seus dados pessoais</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Nome Completo"
              value={formData.nome}
              onChangeText={(text) => setFormData({...formData, nome: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="E-mail"
              keyboardType="email-address"
              value={formData.email}
              onChangeText={(text) => setFormData({...formData, email: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Telefone"
              keyboardType="phone-pad"
              value={formData.telefone}
              onChangeText={(text) => setFormData({...formData, telefone: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="CPF"
              keyboardType="numeric"
              value={formData.cpf}
              onChangeText={(text) => setFormData({...formData, cpf: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Data de Nascimento (DD/MM/AAAA)"
              value={formData.dataNascimento}
              onChangeText={(text) => setFormData({...formData, dataNascimento: text})}
            />
          </View>
        );
      
      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Informações Esportivas</Text>
            <Text style={styles.stepDescription}>Informe seus dados esportivos</Text>
            
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Jogou na temporada 2025?</Text>
              <Switch
                value={formData.jogou2025}
                onValueChange={(value) => setFormData({...formData, jogou2025: value})}
                trackColor={{ false: '#767577', true: COLORS.primary }}
              />
            </View>
            
            {formData.jogou2025 && (
              <View style={styles.switchContainer}>
                <Text style={styles.switchLabel}>Solicitar convite à gestão?</Text>
                <Switch
                  value={formData.precisaConvite}
                  onValueChange={(value) => setFormData({...formData, precisaConvite: value})}
                  trackColor={{ false: '#767577', true: COLORS.secondary }}
                />
              </View>
            )}
            
            <TextInput
              style={styles.input}
              placeholder="Posição (ex: Levantador, Ponteiro, etc.)"
              value={formData.posicao}
              onChangeText={(text) => setFormData({...formData, posicao: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Time Atual (se houver)"
              value={formData.timeAtual}
              onChangeText={(text) => setFormData({...formData, timeAtual: text})}
            />
          </View>
        );
      
      case 4:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Confirmação</Text>
            <Text style={styles.stepDescription}>Revise seus dados antes de enviar</Text>
            
            <View style={styles.resumoContainer}>
              <View style={styles.resumoItem}>
                <Text style={styles.resumoLabel}>Tipo:</Text>
                <Text style={styles.resumoValue}>
                  {formData.tipo === 'adulto' ? 'Adulto' : 
                   formData.tipo === 'base' ? 'Base' : 'Nova Equipe'}
                </Text>
              </View>
              
              <View style={styles.resumoItem}>
                <Text style={styles.resumoLabel}>Nome:</Text>
                <Text style={styles.resumoValue}>{formData.nome}</Text>
              </View>
              
              <View style={styles.resumoItem}>
                <Text style={styles.resumoLabel}>E-mail:</Text>
                <Text style={styles.resumoValue}>{formData.email}</Text>
              </View>
              
              <View style={styles.resumoItem}>
                <Text style={styles.resumoLabel}>Participação 2025:</Text>
                <Text style={styles.resumoValue}>
                  {formData.jogou2025 ? 'Sim' : 'Não'}
                </Text>
              </View>
              
              {formData.jogou2025 && (
                <View style={styles.resumoItem}>
                  <Text style={styles.resumoLabel}>Convite Gestão:</Text>
                  <Text style={styles.resumoValue}>
                    {formData.precisaConvite ? 'Sim' : 'Não'}
                  </Text>
                </View>
              )}
            </View>
            
            <View style={styles.termosContainer}>
              <TouchableOpacity
                style={styles.termosCheckbox}
                onPress={() => setFormData({...formData, termosAceitos: !formData.termosAceitos})}
              >
                <Icon 
                  name={formData.termosAceitos ? "checkbox" : "square-outline"} 
                  size={24} 
                  color={formData.termosAceitos ? COLORS.success : COLORS.gray}
                />
                <Text style={styles.termosText}>
                  Li e aceito os termos e condições da LIVERJ Supercopa Rio
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Cabeçalho com Progresso */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>INSCRIÇÕES 2026</Text>
        <Text style={styles.headerSubtitle}>Siga os passos para se inscrever</Text>
        
        <ProgressBar 
          progress={step / 4} 
          color={COLORS.primary}
          style={styles.progressBar}
        />
        
        <View style={styles.stepsIndicator}>
          {[1, 2, 3, 4].map((num) => (
            <View key={num} style={styles.stepIndicatorContainer}>
              <View style={[
                styles.stepCircle,
                step >= num ? styles.stepCircleActive : styles.stepCircleInactive
              ]}>
                <Text style={[
                  styles.stepNumber,
                  step >= num ? styles.stepNumberActive : styles.stepNumberInactive
                ]}>
                  {num}
                </Text>
              </View>
              <Text style={styles.stepLabel}>
                {num === 1 && 'Tipo'}
                {num === 2 && 'Dados'}
                {num === 3 && 'Esporte'}
                {num === 4 && 'Confirmação'}
              </Text>
            </View>
          ))}
        </View>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Prazos Importantes */}
        <View style={styles.prazosContainer}>
          <Text style={styles.sectionTitle}>PRAZOS IMPORTANTES</Text>
          <View style={styles.prazosGrid}>
            {PRAZOS.map((prazo) => (
              <View key={prazo.id} style={styles.prazoCard}>
                <View style={[
                  styles.prazoIcon,
                  { backgroundColor: 
                    prazo.tipo === 'protegida' ? COLORS.warning :
                    prazo.tipo === 'adulto' ? COLORS.primary :
                    prazo.tipo === 'base' ? COLORS.secondary : COLORS.success
                  }
                ]}>
                  <Icon name="calendar" size={20} color="#FFF" />
                </View>
                <Text style={styles.prazoTitulo}>{prazo.titulo}</Text>
                <Text style={styles.prazoData}>{prazo.data}</Text>
              </View>
            ))}
          </View>
        </View>
        
        {/* Conteúdo do Passo Atual */}
        {renderStepContent()}
        
        {/* FAQ */}
        <View style={styles.faqContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>DÚVIDAS FREQUENTES</Text>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Text style={styles.verTodos}>VER MAIS</Text>
            </TouchableOpacity>
          </View>
          
          {FAQ_DATA.slice(0, 2).map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.faqItem}
              onPress={() => handleFaqPress(index)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqPergunta}>{item.pergunta}</Text>
                <Icon 
                  name={item.aberto ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color={COLORS.primary}
                />
              </View>
              {item.aberto && (
                <Text style={styles.faqResposta}>{item.resposta}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
      {/* Botões de Navegação */}
      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity 
            style={[styles.button, styles.buttonSecondary]}
            onPress={handlePrevStep}
          >
            <Icon name="arrow-back" size={20} color={COLORS.secondary} />
            <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
              VOLTAR
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={[
            styles.button, 
            styles.buttonPrimary,
            (!formData.tipo || (step === 4 && !formData.termosAceitos)) && styles.buttonDisabled
          ]}
          onPress={handleNextStep}
          disabled={!formData.tipo || (step === 4 && !formData.termosAceitos)}
        >
          <Text style={styles.buttonText}>
            {step === 4 ? 'CONCLUIR INSCRIÇÃO' : 'PRÓXIMO'}
          </Text>
          <Icon name="arrow-forward" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
      
      {/* Modal com FAQ Completo */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>FAQ Completo</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={24} color={COLORS.dark} />
              </TouchableOpacity>
            </View>
            
            <ScrollView>
              {FAQ_DATA.map((item, index) => (
                <View key={index} style={styles.modalFaqItem}>
                  <Text style={styles.modalFaqPergunta}>{item.pergunta}</Text>
                  <Text style={styles.modalFaqResposta}>{item.resposta}</Text>
                </View>
              ))}
            </ScrollView>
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
    marginBottom: 20,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 20,
  },
  stepsIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepIndicatorContainer: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  stepCircleActive: {
    backgroundColor: '#FFFFFF',
  },
  stepCircleInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepNumberActive: {
    color: COLORS.primary,
  },
  stepNumberInactive: {
    color: '#FFFFFF',
  },
  stepLabel: {
    fontSize: 10,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  prazosContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  prazosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  prazoCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
  },
  prazoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  prazoTitulo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
    marginBottom: 5,
  },
  prazoData: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  stepContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  stepDescription: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  optionTitleSelected: {
    color: COLORS.primary,
  },
  optionSubtitle: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  optionSubtitleSelected: {
    color: COLORS.primary,
  },
  optionBadge: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  optionBadgeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  optionDescription: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  switchLabel: {
    fontSize: 16,
    color: COLORS.dark,
    flex: 1,
  },
  resumoContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
  },
  resumoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  resumoLabel: {
    fontSize: 14,
    color: COLORS.gray,
    fontWeight: '500',
  },
  resumoValue: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '600',
  },
  termosContainer: {
    marginTop: 20,
  },
  termosCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  termosText: {
    fontSize: 14,
    color: COLORS.dark,
    marginLeft: 10,
    flex: 1,
  },
  faqContainer: {
    padding: 20,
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
  faqItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqPergunta: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '600',
    flex: 1,
    marginRight: 10,
  },
  faqResposta: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 10,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  buttonPrimary: {
    backgroundColor: COLORS.primary,
  },
  buttonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: COLORS.secondary,
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  buttonTextSecondary: {
    color: COLORS.secondary,
    marginRight: 0,
    marginLeft: 10,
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
    maxHeight: '80%',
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
  modalFaqItem: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalFaqPergunta: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 10,
  },
  modalFaqResposta: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
});