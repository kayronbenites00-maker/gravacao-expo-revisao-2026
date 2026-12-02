
import { useState } from 'react';

import {
  Text,
  View,
  Alert,
  ScrollView,
  TextInput,
  ActivityIndicator
} from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { Button, ButtonText } from '@/components/ui/button';
import { Divider } from './components/ui/divider';

import styles from './style/styles';

import '@/global.css';

export default function App() {

  const URL_BASE = 'https://www.dnd5eapi.co';

  const [data, setData] = useState(null);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(false);

  // BUSCAR DADOS PRINCIPAIS
  const getData = async () => {
    try {
      setCarregando(true);

      const response = await fetch(
        URL_BASE + '/api/2024'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar os dados');
      }

      const resultado = await response.json();

      setData(resultado);

    } catch (error) {
      Alert.alert(
        'D&D',
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
    } finally {
      setCarregando(false);
    }
  };

  // BUSCAR EQUIPAMENTOS
  const getEquipment = async () => {
    try {
      setCarregando(true);

      const response = await fetch(
        URL_BASE + '/api/2024/equipment'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar equipamentos');
      }

      const resultado = await response.json();

      setData(resultado);

    } catch (error) {
      Alert.alert(
        'D&D',
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
    } finally {
      setCarregando(false);
    }
  };

  // BUSCAR MONSTROS
  const getMonstros = async () => {
    try {
      setCarregando(true);

      const response = await fetch(
        URL_BASE + '/api/2024/monsters'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar monstros');
      }

      const resultado = await response.json();

      if (pesquisa.trim() !== '') {

        const filtrados = resultado.results.filter(monstro =>
          monstro.name.toLowerCase().includes(
            pesquisa.trim().toLowerCase()
          )
        );

        setData({
          ...resultado,
          count: filtrados.length,
          results: filtrados
        });

      } else {
        setData(resultado);
      }

    } catch (error) {
      Alert.alert(
        'D&D Error',
        error instanceof Error
          ? error.message
          : 'Erro desconhecido'
      );
    } finally {
      setCarregando(false);
    }
  };

  // BUSCAR MAGIAS
  const getSpells = async () => {
    try {
      setCarregando(true);

      const response = await fetch(
        URL_BASE + '/api/2024/spells'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar magias');
      }

      const resultado = await response.json();

      setData(resultado);

    } catch (error) {
      Alert.alert(
        'D&D',
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
    } finally {
      setCarregando(false);
    }
  };

  // BUSCAR CLASSES
  const getClasses = async () => {
    try {
      setCarregando(true);

      const response = await fetch(
        URL_BASE + '/api/2024/classes'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar classes');
      }

      const resultado = await response.json();

      setData(resultado);

    } catch (error) {
      Alert.alert(
        'D&D',
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
    } finally {
      setCarregando(false);
    }
  };

  // LIMPAR DADOS
  const clearData = () => {
    setData(null);
    setPesquisa('');
  };

  // EXIBIR RESULTADOS
  const renderResultados = () => {

    if (!data) {
      return (
        <Text style={styles.semResultado}>
          Nenhum dado pesquisado.
        </Text>
      );
    }

    // VERIFICAR SE EXISTE UMA LISTA DE RESULTADOS
    if (Array.isArray(data.results)) {

      if (data.results.length === 0) {
        return (
          <Text style={styles.semResultado}>
            Nenhum resultado encontrado.
          </Text>
        );
      }

      return data.results.map((item, index) => (

        <View
          key={item.index || index}
          style={styles.cardResultado}
        >

          <Text style={styles.nomeResultado}>
            {item.name || 'Sem nome'}
          </Text>

          <Divider />

          <Text style={styles.textoResultado}>
            Identificador: {item.index || 'Não informado'}
          </Text>

          {item.level !== undefined && (
            <Text style={styles.textoResultado}>
              Nível: {item.level}
            </Text>
          )}

          {item.size && (
            <Text style={styles.textoResultado}>
              Tamanho: {item.size}
            </Text>
          )}

          {item.type && (
            <Text style={styles.textoResultado}>
              Tipo: {item.type}
            </Text>
          )}

          {item.url && (
            <Text style={styles.textoResultado}>
              Referência: {item.url}
            </Text>
          )}

        </View>

      ));
    }

    // CASO NÃO TENHA UMA LISTA, MOSTRAR OS DADOS PRINCIPAIS
    return (
      <View style={styles.cardResultado}>
        <Text style={styles.resultado}>
          {JSON.stringify(data, null, 2)}
        </Text>
      </View>
    );
  };

  return (
    <GluestackUIProvider mode="dark">

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.container}>

          <Text style={styles.negrito}>
            Pesquisar dados D&D
          </Text>

          <Text style={styles.subtitulo}>
            Consulte informações de Dungeons & Dragons
          </Text>

          {/* DADOS PRINCIPAIS */}
          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getData}
          >
            <ButtonText>
              Solicitar todos os dados
            </ButtonText>
          </Button>

          <Divider />

          {/* EQUIPAMENTOS */}
          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getEquipment}
          >
            <ButtonText>
              Pesquisar equipamentos
            </ButtonText>
          </Button>

          <Divider />

          {/* PESQUISA DE MONSTROS */}
          <Text style={styles.tituloSecao}>
            Pesquisar monstros
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite o nome do monstro..."
            placeholderTextColor="#888"
            value={pesquisa}
            onChangeText={setPesquisa}
          />

          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getMonstros}
          >
            <ButtonText>
              Pesquisar monstros
            </ButtonText>
          </Button>

          <Divider />

          {/* MAGIAS */}
          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getSpells}
          >
            <ButtonText>
              Pesquisar magias
            </ButtonText>
          </Button>

          <Divider />

          {/* CLASSES */}
          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getClasses}
          >
            <ButtonText>
              Pesquisar classes
            </ButtonText>
          </Button>

          <Divider />

          {/* LIMPAR */}
          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={clearData}
          >
            <ButtonText className="font-bold uppercase">
              Limpar dados
            </ButtonText>
          </Button>

          {/* CARREGAMENTO */}
          {carregando && (
            <View style={styles.carregamento}>
              <ActivityIndicator size="large" color="#222" />
              <Text style={styles.textoCarregando}>
                Carregando dados...
              </Text>
            </View>
          )}

          {/* RESULTADOS */}
          {!carregando && (
            <View style={styles.areaResultado}>

              <Text style={styles.tituloSecao}>
                Resultado da pesquisa
              </Text>

              {data && data.count !== undefined && (
                <Text style={styles.quantidade}>
                  Total de resultados: {data.count}
                </Text>
              )}

              {renderResultados()}

            </View>
          )}

        </View>

      </ScrollView>

    </GluestackUIProvider>
  );
}
