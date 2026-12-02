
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
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Perfil() {

  const [nome, setNome] = useState('');
  const [classe, setClasse] = useState('Guerreiro');
  const [arma, setArma] = useState('Espada');
  const [nivel, setNivel] = useState('1');

  const [avatar, setAvatar] = useState('🛡️');
  const [imagem, setImagem] = useState(null);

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
    'Arco',
    'Cajado',
    'Machado',
    'Adaga',
    'Martelo',
  ];

  // CARREGAR PERFIL SALVO
  useEffect(() => {
    async function carregarPerfil() {
      try {
        const dados = await AsyncStorage.getItem('perfilDND');

        if (dados) {
          const perfil = JSON.parse(dados);

          setNome(perfil.nome || '');
          setClasse(perfil.classe || 'Guerreiro');
          setArma(perfil.arma || 'Espada');
          setNivel(perfil.nivel || '1');
          setAvatar(perfil.avatar || '🛡️');
          setImagem(perfil.imagem || null);
        }
      } catch (error) {
        console.log('Erro ao carregar perfil:', error);
      }
    }

    carregarPerfil();
  }, []);

  // IMPORTAR IMAGEM
  const escolherImagem = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  };

  // SALVAR PERFIL
  const salvarPerfil = async () => {

    if (nome.trim() === '') {
      Alert.alert('Atenção', 'Digite o nome do personagem.');
      return;
    }

    const perfil = {
      nome: nome.trim(),
      classe,
      arma,
      nivel,
      avatar,
      imagem,
    };

    try {
      await AsyncStorage.setItem(
        'perfilDND',
        JSON.stringify(perfil)
      );

      Alert.alert('Sucesso', 'Perfil salvo com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o perfil.');
    }
  };

  // SELECIONAR OPÇÕES
  const opcao = (valor, selecionado, funcao) => (
    <Pressable
      key={valor}
      onPress={() => funcao(valor)}
      style={[
        styles.opcao,
        selecionado === valor && styles.opcaoSelecionada,
      ]}
    >
      <Text
        style={[
          styles.textoOpcao,
          selecionado === valor && styles.textoSelecionado,
        ]}
      >
        {valor}
      </Text>
    </Pressable>
  );

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.titulo}>Meu Personagem</Text>

      <Text style={styles.subtitulo}>
        Crie sua ficha de aventureiro
      </Text>

      {/* FOTO DO PERSONAGEM */}

      <View style={styles.areaAvatar}>

        {imagem ? (
          <Image
            source={{ uri: imagem }}
            style={styles.imagem}
          />
        ) : (
          <Text style={styles.avatar}>
            {avatar}
          </Text>
        )}

        <Pressable
          style={styles.botaoImagem}
          onPress={escolherImagem}
        >
          <Text style={styles.botaoImagemTexto}>
            Importar imagem
          </Text>
        </Pressable>

      </View>

      {/* AVATARES PREDEFINIDOS */}

      <Text style={styles.label}>Ou escolha um avatar</Text>

      <View style={styles.linhaOpcoes}>
        {avatares.map((item) => (
          <Pressable
            key={item}
            onPress={() => {
              setAvatar(item);
              setImagem(null);
            }}
            style={[
              styles.avatarOpcao,
              avatar === item && !imagem &&
                styles.avatarSelecionado,
            ]}
          >
            <Text style={styles.avatarTexto}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {/* NOME */}

      <Text style={styles.label}>Nome do personagem</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome..."
        placeholderTextColor="#888"
        value={nome}
        onChangeText={setNome}
      />

      {/* CLASSE */}

      <Text style={styles.label}>Classe do personagem</Text>

      <View style={styles.linhaOpcoes}>
        {classes.map((item) =>
          opcao(item, classe, setClasse)
        )}
      </View>

      {/* ARMA */}

      <Text style={styles.label}>Arma principal</Text>

      <View style={styles.linhaOpcoes}>
        {armas.map((item) =>
          opcao(item, arma, setArma)
        )}
      </View>

      {/* NÍVEL */}

      <Text style={styles.label}>Nível</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: 1"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={nivel}
        onChangeText={setNivel}
      />

      {/* SALVAR */}

      <Pressable
        style={styles.botaoSalvar}
        onPress={salvarPerfil}
      >
        <Text style={styles.textoSalvar}>
          SALVAR PERSONAGEM
        </Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  tela: {
    flex: 1,
    backgroundColor: '#111111',
  },

  conteudo: {
    padding: 20,
    paddingBottom: 40,
  },

  titulo: {
    color: '#C6A15B',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25,
  },

  subtitulo: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },

  areaAvatar: {
    alignItems: 'center',
    marginBottom: 25,
  },

  avatar: {
    fontSize: 85,
    marginBottom: 15,
  },

  imagem: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#C6A15B',
  },

  botaoImagem: {
    backgroundColor: '#292929',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C6A15B',
  },

  botaoImagemTexto: {
    color: '#C6A15B',
    fontWeight: 'bold',
  },

  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 12,
  },

  input: {
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 9,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 15,
  },

  linhaOpcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  opcao: {
    backgroundColor: '#222222',
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444444',
  },

  opcaoSelecionada: {
    backgroundColor: '#C6A15B',
    borderColor: '#C6A15B',
  },

  textoOpcao: {
    color: '#CCCCCC',
    fontSize: 13,
  },

  textoSelecionado: {
    color: '#111111',
    fontWeight: 'bold',
  },

  avatarOpcao: {
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 10,
    padding: 12,
  },

  avatarSelecionado: {
    borderColor: '#C6A15B',
    borderWidth: 2,
  },

  avatarTexto: {
    fontSize: 28,
  },

  botaoSalvar: {
    backgroundColor: '#C6A15B',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },

  textoSalvar: {
    color: '#111111',
    fontWeight: 'bold',
    fontSize: 15,
  },

});
