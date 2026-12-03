
import { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  Pressable,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Modal,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE_PERFIL = 'perfilDND';

export default function Perfil() {
  const [nome, setNome] = useState('');
  const [classe, setClasse] = useState('Guerreiro');
  const [arma, setArma] = useState('Espada');
  const [nivel, setNivel] = useState('1');

  const [avatar, setAvatar] = useState('🛡️');
  const [imagem, setImagem] = useState(null);

  const [perfilSalvo, setPerfilSalvo] = useState(false);
  const [carregando, setCarregando] = useState(true);

  const [modalVisivel, setModalVisivel] = useState(false);
  const [tipoSelecao, setTipoSelecao] = useState('');

  const avatares = ['🛡️', '🧙', '🧝', '🧛', '🧟', '🧝‍♀️'];

  const classes = [
    'Guerreiro',
    'Mago',
    'Ladino',
    'Clérigo',
    'Paladino',
    'Bárbaro',
    'Druida',
    'Bardo',
    'Monge',
    'Patrulheiro',
    'Feiticeiro',
    'Bruxo',
  ];

  const armas = [
    'Espada',
    'Espada curta',
    'Espada longa',
    'Espada grande',
    'Arco',
    'Arco longo',
    'Arco curto',
    'Cajado',
    'Machado',
    'Machado de batalha',
    'Adaga',
    'Martelo',
    'Lança',
    'Besta',
    'Maça',
  ];

  useEffect(() => {
    async function carregarPerfil() {
      try {
        const dados = await AsyncStorage.getItem(CHAVE_PERFIL);

        if (dados) {
          const perfil = JSON.parse(dados);

          setNome(perfil.nome || '');
          setClasse(perfil.classe || 'Guerreiro');
          setArma(perfil.arma || 'Espada');
          setNivel(perfil.nivel || '1');
          setAvatar(perfil.avatar || '🛡️');
          setImagem(perfil.imagem || null);

          setPerfilSalvo(true);
        }
      } catch (error) {
        console.log('Erro ao carregar personagem:', error);
        Alert.alert('Erro', 'Não foi possível carregar o personagem.');
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, []);

  const escolherImagem = async () => {
    try {
      const permissao =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissao.granted) {
        Alert.alert(
          'Permissão necessária',
          'Precisamos de acesso à galeria para escolher uma imagem.'
        );
        return;
      }

      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!resultado.canceled) {
        setImagem(resultado.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível abrir a galeria.');
    }
  };

  const abrirSelecao = (tipo) => {
    setTipoSelecao(tipo);
    setModalVisivel(true);
  };

  const selecionarOpcao = (item) => {
    if (tipoSelecao === 'classe') {
      setClasse(item);
    } else {
      setArma(item);
    }

    setModalVisivel(false);
  };

  const salvarPerfil = async () => {
    if (nome.trim() === '') {
      Alert.alert('Atenção', 'Digite o nome do personagem.');
      return;
    }

    const numeroNivel = Number(nivel);

    if (
      nivel.trim() === '' ||
      !Number.isInteger(numeroNivel) ||
      numeroNivel < 1 ||
      numeroNivel > 20
    ) {
      Alert.alert('Atenção', 'Digite um nível entre 1 e 20.');
      return;
    }

    const perfil = {
      nome: nome.trim(),
      classe,
      arma,
      nivel: String(numeroNivel),
      avatar,
      imagem,
    };

    try {
      await AsyncStorage.setItem(
        CHAVE_PERFIL,
        JSON.stringify(perfil)
      );

      setPerfilSalvo(true);

      Alert.alert(
        'Sucesso!',
        'Seu personagem foi salvo no dispositivo.'
      );
    } catch (error) {
      console.log('Erro ao salvar:', error);

      Alert.alert(
        'Erro',
        'Não foi possível salvar o personagem.'
      );
    }
  };

  const deletarPerfil = () => {
    Alert.alert(
      'Excluir personagem',
      'Tem certeza que deseja excluir seu personagem permanentemente?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem(CHAVE_PERFIL);

              setNome('');
              setClasse('Guerreiro');
              setArma('Espada');
              setNivel('1');
              setAvatar('🛡️');
              setImagem(null);
              setPerfilSalvo(false);

              Alert.alert(
                'Personagem excluído',
                'Seu personagem foi removido com sucesso.'
              );
            } catch (error) {
              console.log('Erro ao excluir:', error);

              Alert.alert(
                'Erro',
                'Não foi possível excluir o personagem.'
              );
            }
          },
        },
      ]
    );
  };

  if (carregando) {
    return (
      <View style={styles.carregamento}>
        <ActivityIndicator size="large" color="#C6A15B" />
        <Text style={styles.textoCarregando}>
          Preparando sua ficha...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      {/* CABEÇALHO */}

      <View style={styles.cabecalho}>
        <Text style={styles.pequenoTitulo}>
          AVENTUREIRO / FICHA
        </Text>

        <Text style={styles.titulo}>
          Meu Personagem
        </Text>

        <Text style={styles.subtitulo}>
          Crie e personalize seu aventureiro
        </Text>

        <View style={styles.linhaDourada} />
      </View>

      {/* STATUS */}

      {perfilSalvo && (
        <View style={styles.avisoSalvo}>
          <Ionicons
            name="checkmark-circle"
            size={18}
            color="#8ED6A2"
          />

          <Text style={styles.textoAviso}>
            PERSONAGEM CADASTRADO
          </Text>
        </View>
      )}

      {/* CARTÃO DO PERSONAGEM */}

      <View style={styles.cartaoPersonagem}>
        <Text style={styles.rotuloCartao}>
          RETRATO DO AVENTUREIRO
        </Text>

        <View style={styles.areaAvatar}>
          <View style={styles.bordaAvatar}>
            {imagem ? (
              <Image
                source={{ uri: imagem }}
                style={styles.imagem}
              />
            ) : (
              <Text style={styles.avatar}>{avatar}</Text>
            )}
          </View>

          <Pressable
            style={styles.botaoImagem}
            onPress={escolherImagem}
          >
            <Ionicons
              name="camera-outline"
              size={17}
              color="#C6A15B"
            />

            <Text style={styles.botaoImagemTexto}>
              Importar imagem
            </Text>
          </Pressable>
        </View>

        <View style={styles.divisor} />

        <Text style={styles.label}>
          Escolha um avatar
        </Text>

        <View style={styles.linhaAvatares}>
          {avatares.map((item) => (
            <Pressable
              key={item}
              onPress={() => {
                setAvatar(item);
                setImagem(null);
              }}
              style={[
                styles.avatarOpcao,
                avatar === item &&
                  !imagem &&
                  styles.avatarSelecionado,
              ]}
            >
              <Text style={styles.avatarTexto}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* IDENTIDADE */}

      <View style={styles.secao}>
        <View style={styles.tituloSecao}>
          <Ionicons
            name="person-outline"
            size={19}
            color="#C6A15B"
          />

          <Text style={styles.tituloSecaoTexto}>
            Identidade
          </Text>
        </View>

        <Text style={styles.label}>
          Nome do personagem
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Digite o nome do aventureiro..."
          placeholderTextColor="#777777"
          value={nome}
          onChangeText={setNome}
        />
      </View>

      {/* CARACTERÍSTICAS */}

      <View style={styles.secao}>
        <View style={styles.tituloSecao}>
          <Ionicons
            name="shield-outline"
            size={19}
            color="#C6A15B"
          />

          <Text style={styles.tituloSecaoTexto}>
            Características
          </Text>
        </View>

        <Text style={styles.label}>
          Classe do personagem
        </Text>

        <Pressable
          style={styles.seletor}
          onPress={() => abrirSelecao('classe')}
        >
          <View style={styles.seletorEsquerda}>
            <Ionicons
              name="person-circle-outline"
              size={21}
              color="#C6A15B"
            />

            <Text style={styles.textoSeletor}>
              {classe}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#C6A15B"
          />
        </Pressable>

        <Text style={styles.label}>
          Arma principal
        </Text>

        <Pressable
          style={styles.seletor}
          onPress={() => abrirSelecao('arma')}
        >
          <View style={styles.seletorEsquerda}>
            <Ionicons
              name="flash-outline"
              size={21}
              color="#C6A15B"
            />

            <Text style={styles.textoSeletor}>
              {arma}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#C6A15B"
          />
        </Pressable>

        <Text style={styles.label}>
          Nível do aventureiro
        </Text>

        <View style={styles.nivelContainer}>
          <View style={styles.nivelIcone}>
            <Ionicons
              name="trophy-outline"
              size={22}
              color="#C6A15B"
            />
          </View>

          <View style={styles.nivelInfo}>
            <Text style={styles.nivelTitulo}>
              NÍVEL
            </Text>

            <Text style={styles.nivelDescricao}>
              De 1 até 20
            </Text>
          </View>

          <TextInput
            style={styles.inputNivel}
            keyboardType="numeric"
            value={nivel}
            onChangeText={setNivel}
            maxLength={2}
          />
        </View>
      </View>

      {/* RESUMO */}

      <View style={styles.resumo}>
        <Text style={styles.rotuloCartao}>
          RESUMO DA FICHA
        </Text>

        <View style={styles.resumoLinha}>
          <Text style={styles.resumoLabel}>Aventureiro</Text>
          <Text style={styles.resumoValor}>
            {nome.trim() || 'Não definido'}
          </Text>
        </View>

        <View style={styles.resumoLinha}>
          <Text style={styles.resumoLabel}>Classe</Text>
          <Text style={styles.resumoValor}>{classe}</Text>
        </View>

        <View style={styles.resumoLinha}>
          <Text style={styles.resumoLabel}>Arma</Text>
          <Text style={styles.resumoValor}>{arma}</Text>
        </View>

        <View style={styles.resumoLinha}>
          <Text style={styles.resumoLabel}>Nível</Text>
          <Text style={styles.resumoValor}>{nivel || '1'}</Text>
        </View>
      </View>

      {/* SALVAR */}

      <Pressable
        style={styles.botaoSalvar}
        onPress={salvarPerfil}
      >
        <Ionicons
          name="save-outline"
          size={19}
          color="#17130C"
        />

        <Text style={styles.textoSalvar}>
          {perfilSalvo
            ? 'ATUALIZAR PERSONAGEM'
            : 'SALVAR PERSONAGEM'}
        </Text>
      </Pressable>

      {/* EXCLUIR */}

      {perfilSalvo && (
        <Pressable
          style={styles.botaoDeletar}
          onPress={deletarPerfil}
        >
          <Ionicons
            name="trash-outline"
            size={18}
            color="#E58A8A"
          />

          <Text style={styles.textoDeletar}>
            EXCLUIR PERSONAGEM
          </Text>
        </Pressable>
      )}

      <Text style={styles.rodape}>
        SUA JORNADA COMEÇA AQUI
      </Text>

      {/* MODAL DE SELEÇÃO */}

      <Modal
        visible={modalVisivel}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.fundoModal}>
          <View style={styles.conteudoModal}>
            <View style={styles.cabecalhoModal}>
              <View>
                <Text style={styles.rotuloModal}>
                  PERSONALIZAÇÃO
                </Text>

                <Text style={styles.tituloModal}>
                  Escolher {tipoSelecao === 'classe'
                    ? 'classe'
                    : 'arma'}
                </Text>
              </View>

              <Pressable
                onPress={() => setModalVisivel(false)}
                style={styles.fecharModal}
              >
                <Ionicons
                  name="close"
                  size={22}
                  color="#FFFFFF"
                />
              </Pressable>
            </View>

            <View style={styles.divisor} />

            <ScrollView
              style={styles.listaModal}
              showsVerticalScrollIndicator={false}
            >
              {(tipoSelecao === 'classe'
                ? classes
                : armas
              ).map((item) => {
                const selecionado =
                  tipoSelecao === 'classe'
                    ? classe === item
                    : arma === item;

                return (
                  <Pressable
                    key={item}
                    style={[
                      styles.itemModal,
                      selecionado &&
                        styles.itemModalSelecionado,
                    ]}
                    onPress={() => selecionarOpcao(item)}
                  >
                    <Text
                      style={[
                        styles.textoItemModal,
                        selecionado &&
                          styles.textoItemSelecionado,
                      ]}
                    >
                      {item}
                    </Text>

                    {selecionado && (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#C6A15B"
                      />
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>

            <Pressable
              style={styles.botaoCancelar}
              onPress={() => setModalVisivel(false)}
            >
              <Text style={styles.textoCancelar}>
                FECHAR
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#101010',
  },

  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 25,
    paddingBottom: 45,
  },

  carregamento: {
    flex: 1,
    backgroundColor: '#101010',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoCarregando: {
    color: '#C6A15B',
    marginTop: 12,
  },

  cabecalho: {
    marginBottom: 25,
  },

  pequenoTitulo: {
    color: '#C6A15B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },

  titulo: {
    color: '#F0E9DB',
    fontSize: 29,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#999999',
    fontSize: 14,
    marginTop: 7,
  },

  linhaDourada: {
    height: 1,
    backgroundColor: '#59482B',
    marginTop: 20,
  },

  avisoSalvo: {
    backgroundColor: '#1C3025',
    borderWidth: 1,
    borderColor: '#34583E',
    borderRadius: 8,
    padding: 12,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  textoAviso: {
    color: '#8ED6A2',
    fontWeight: 'bold',
    fontSize: 11,
    letterSpacing: 1,
  },

  cartaoPersonagem: {
    backgroundColor: '#191919',
    borderWidth: 1,
    borderColor: '#38332A',
    borderRadius: 12,
    padding: 18,
    marginBottom: 25,
  },

  rotuloCartao: {
    color: '#C6A15B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  areaAvatar: {
    alignItems: 'center',
    marginVertical: 22,
  },

  bordaAvatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#24211B',
    borderWidth: 2,
    borderColor: '#C6A15B',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  avatar: {
    fontSize: 72,
  },

  imagem: {
    width: '100%',
    height: '100%',
  },

  botaoImagem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#29251D',
    borderWidth: 1,
    borderColor: '#5A4829',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 7,
    marginTop: 15,
  },

  botaoImagemTexto: {
    color: '#C6A15B',
    fontSize: 12,
    fontWeight: 'bold',
  },

  divisor: {
    height: 1,
    backgroundColor: '#38332A',
    marginVertical: 17,
  },

  label: {
    color: '#C9C3B7',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 19,
    marginBottom: 10,
  },

  linhaAvatares: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  avatarOpcao: {
    backgroundColor: '#252525',
    borderWidth: 1,
    borderColor: '#393939',
    borderRadius: 8,
    width: 43,
    height: 43,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarSelecionado: {
    backgroundColor: '#342B1D',
    borderColor: '#C6A15B',
    borderWidth: 2,
  },

  avatarTexto: {
    fontSize: 23,
  },

  secao: {
    backgroundColor: '#191919',
    borderWidth: 1,
    borderColor: '#38332A',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
  },

  tituloSecao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#38332A',
  },

  tituloSecaoTexto: {
    color: '#E9E1D2',
    fontSize: 17,
    fontWeight: 'bold',
  },

  input: {
    backgroundColor: '#242424',
    borderWidth: 1,
    borderColor: '#414141',
    borderRadius: 8,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 14,
  },

  seletor: {
    backgroundColor: '#242424',
    borderWidth: 1,
    borderColor: '#414141',
    borderRadius: 8,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  seletorEsquerda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  textoSeletor: {
    color: '#F0E9DB',
    fontSize: 14,
    fontWeight: '600',
  },

  nivelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242424',
    borderWidth: 1,
    borderColor: '#414141',
    borderRadius: 8,
    padding: 12,
  },

  nivelIcone: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#342B1D',
    justifyContent: 'center',
    alignItems: 'center',
  },

  nivelInfo: {
    flex: 1,
    marginLeft: 12,
  },

  nivelTitulo: {
    color: '#F0E9DB',
    fontSize: 13,
    fontWeight: 'bold',
  },

  nivelDescricao: {
    color: '#888888',
    fontSize: 11,
    marginTop: 3,
  },

  inputNivel: {
    color: '#C6A15B',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    width: 55,
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#C6A15B',
  },

  resumo: {
    backgroundColor: '#191919',
    borderWidth: 1,
    borderColor: '#38332A',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
  },

  resumoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#303030',
  },

  resumoLabel: {
    color: '#999999',
    fontSize: 13,
  },

  resumoValor: {
    color: '#E9E1D2',
    fontSize: 13,
    fontWeight: 'bold',
    maxWidth: '60%',
  },

  botaoSalvar: {
    backgroundColor: '#C6A15B',
    padding: 17,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  textoSalvar: {
    color: '#17130C',
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 0.7,
  },

  botaoDeletar: {
    backgroundColor: '#271919',
    borderWidth: 1,
    borderColor: '#713A3A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
    marginTop: 12,
  },

  textoDeletar: {
    color: '#E58A8A',
    fontWeight: 'bold',
    fontSize: 12,
  },

  rodape: {
    color: '#65583E',
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 28,
  },

  // MODAL

  fundoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  conteudoModal: {
    backgroundColor: '#191919',
    width: '100%',
    maxHeight: '75%',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#66512F',
    padding: 20,
  },

  cabecalhoModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  rotuloModal: {
    color: '#C6A15B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  tituloModal: {
    color: '#F0E9DB',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 6,
  },

  fecharModal: {
    backgroundColor: '#292929',
    padding: 8,
    borderRadius: 7,
  },

  listaModal: {
    flexGrow: 0,
  },

  itemModal: {
    backgroundColor: '#242424',
    padding: 15,
    borderRadius: 7,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#393939',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  itemModalSelecionado: {
    backgroundColor: '#342B1D',
    borderColor: '#C6A15B',
  },

  textoItemModal: {
    color: '#DDDDDD',
    fontSize: 14,
  },

  textoItemSelecionado: {
    color: '#C6A15B',
    fontWeight: 'bold',
  },

  botaoCancelar: {
    backgroundColor: '#292929',
    padding: 14,
    borderRadius: 7,
    alignItems: 'center',
    marginTop: 12,
  },

  textoCancelar: {
    color: '#BBBBBB',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
