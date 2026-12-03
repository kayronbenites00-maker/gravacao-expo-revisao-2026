
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';

const URL_BASE = 'https://www.dnd5eapi.co/api/2024';

const categorias = [
  { nome: 'Classes', endpoint: 'classes', icone: '⚔️' },
  { nome: 'Magias', endpoint: 'spells', icone: '✨' },
  { nome: 'Equipamentos', endpoint: 'equipment', icone: '🛡️' },
  { nome: 'Monstros', endpoint: 'monsters', icone: '🐉' },
];

export default function Biblioteca() {
  const [categoria, setCategoria] = useState(categorias[0]);
  const [itens, setItens] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [detalhe, setDetalhe] = useState(null);

  // BUSCAR LISTA DA CATEGORIA
  const buscarItens = async () => {
    try {
      setCarregando(true);
      setDetalhe(null);
      setItens([]);

      const resposta = await fetch(
        `${URL_BASE}/${categoria.endpoint}`
      );

      if (!resposta.ok) {
        throw new Error('Não foi possível buscar os dados.');
      }

      const resultado = await resposta.json();

      setItens(resultado.results || []);
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarItens();
  }, [categoria]);

  // ABRIR DETALHES
  const abrirDetalhes = async (item) => {
    try {
      setCarregando(true);

      const resposta = await fetch(
        `${URL_BASE}/${categoria.endpoint}/${item.index}`
      );

      if (!resposta.ok) {
        throw new Error('Não foi possível carregar os detalhes.');
      }

      const resultado = await resposta.json();

      setDetalhe(resultado);
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setCarregando(false);
    }
  };

  // FILTRAR PESQUISA
  const itensFiltrados = itens.filter((item) =>
    item.name.toLowerCase().includes(
      pesquisa.trim().toLowerCase()
    )
  );

  // VOLTAR PARA LISTA
  const voltarLista = () => {
    setDetalhe(null);
  };

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.titulo}>Biblioteca D&D</Text>

      <Text style={styles.subtitulo}>
        Explore o universo de Dungeons & Dragons
      </Text>

      {/* CATEGORIAS */}

      <Text style={styles.label}>Categorias</Text>

      <View style={styles.categorias}>
        {categorias.map((item) => (
          <Pressable
            key={item.endpoint}
            style={[
              styles.categoria,
              categoria.endpoint === item.endpoint &&
                styles.categoriaSelecionada,
            ]}
            onPress={() => {
              setCategoria(item);
              setPesquisa('');
            }}
          >
            <Text style={styles.icone}>
              {item.icone}
            </Text>

            <Text
              style={[
                styles.nomeCategoria,
                categoria.endpoint === item.endpoint &&
                  styles.nomeCategoriaSelecionada,
              ]}
            >
              {item.nome}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* PESQUISA */}

      <TextInput
        style={styles.input}
        placeholder={`Pesquisar ${categoria.nome.toLowerCase()}...`}
        placeholderTextColor="#888"
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      {/* DETALHES */}

      {detalhe ? (
        <View style={styles.cardDetalhe}>
          <Pressable onPress={voltarLista}>
            <Text style={styles.voltar}>
              ← Voltar para lista
            </Text>
          </Pressable>

          <Text style={styles.nomeDetalhe}>
            {detalhe.name}
          </Text>

          <View style={styles.divisor} />

          {Object.entries(detalhe).map(([chave, valor]) => {
            if (
              valor === null ||
              valor === undefined ||
              typeof valor === 'object' ||
              chave === 'name' ||
              chave === 'index' ||
              chave === 'url'
            ) {
              return null;
            }

            return (
              <View key={chave} style={styles.linhaDetalhe}>
                <Text style={styles.chave}>
                  {chave.replaceAll('_', ' ')}
                </Text>

                <Text style={styles.valor}>
                  {String(valor)}
                </Text>
              </View>
            );
          })}
        </View>
      ) : (
        <>
          <Text style={styles.tituloLista}>
            {categoria.icone} {categoria.nome}
          </Text>

          {carregando ? (
            <ActivityIndicator
              size="large"
              color="#C6A15B"
              style={styles.carregando}
            />
          ) : (
            <>
              <Text style={styles.quantidade}>
                {itensFiltrados.length} resultados encontrados
              </Text>

              {itensFiltrados.length === 0 ? (
                <Text style={styles.vazio}>
                  Nenhum resultado encontrado.
                </Text>
              ) : (
                itensFiltrados.map((item) => (
                  <Pressable
                    key={item.index}
                    style={styles.card}
                    onPress={() => abrirDetalhes(item)}
                  >
                    <View style={styles.cardTexto}>
                      <Text style={styles.nomeItem}>
                        {item.name}
                      </Text>

                      <Text style={styles.identificador}>
                        {item.index}
                      </Text>
                    </View>

                    <Text style={styles.seta}>›</Text>
                  </Pressable>
                ))
              )}
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#100D0E',
  },

  conteudo: {
    padding: 20,
    paddingBottom: 45,
  },

  titulo: {
    color: '#D6A15D',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25,
    letterSpacing: 1,
  },

  subtitulo: {
    color: '#B49A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },

  label: {
    color: '#E8DAD2',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  categorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  categoria: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: '#241719',
    borderWidth: 1,
    borderColor: '#493034',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },

  categoriaSelecionada: {
    borderColor: '#A94B50',
    backgroundColor: '#421D24',
  },

  icone: {
    fontSize: 25,
    marginBottom: 7,
  },

  nomeCategoria: {
    color: '#D1C0BA',
    fontWeight: 'bold',
  },

  nomeCategoriaSelecionada: {
    color: '#E3B56E',
  },

  input: {
    backgroundColor: '#241719',
    borderWidth: 1,
    borderColor: '#59363B',
    borderRadius: 9,
    padding: 14,
    color: '#FFFFFF',
    marginTop: 22,
    marginBottom: 25,
  },

  tituloLista: {
    color: '#D6A15D',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  quantidade: {
    color: '#A99590',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#211517',
    borderWidth: 1,
    borderColor: '#493034',
    borderRadius: 9,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTexto: {
    flex: 1,
  },

  nomeItem: {
    color: '#F0E5DF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  identificador: {
    color: '#A58D87',
    fontSize: 12,
    marginTop: 5,
  },

  seta: {
    color: '#D6A15D',
    fontSize: 28,
    marginLeft: 10,
  },

  carregando: {
    marginTop: 30,
  },

  vazio: {
    color: '#B49A91',
    textAlign: 'center',
    marginTop: 20,
  },

  cardDetalhe: {
    backgroundColor: '#241719',
    borderWidth: 1,
    borderColor: '#59363B',
    borderRadius: 10,
    padding: 18,
    marginTop: 5,
  },

  voltar: {
    color: '#D6A15D',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  nomeDetalhe: {
    color: '#F0E5DF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  divisor: {
    height: 1,
    backgroundColor: '#63383D',
    marginVertical: 15,
  },

  linhaDetalhe: {
    marginBottom: 15,
  },

  chave: {
    color: '#D6A15D',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },

  valor: {
    color: '#E5D8D2',
    fontSize: 15,
    marginTop: 5,
  },
});
