
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Alert,
  ScrollView
} from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { Button, ButtonText } from '@/components/ui/button';
import { Divider } from '../components/ui/divider';
import '@/global.css';

export default function App() {

  const URL_BASE = 'https://www.dnd5eapi.co';


  const [data, setData] = useState(null);

  // BUSCAR DADOS PRINCIPAIS
  const getData = async () => {
    try {
      const response = await fetch(
        URL_BASE + '/api/2024'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar os dados');
      }

      const resultado = await response.json();

      setData(JSON.stringify(resultado, null, 2));

    } catch (error) {
      Alert.alert(
        'D&D',
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
    }
  };

  // BUSCAR EQUIPAMENTOS
  const getEquipment = async () => {
    try {
      const response = await fetch(
        URL_BASE + '/api/2024/equipment'
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar equipamentos');
      }

      const resultado = await response.json();

      setData(JSON.stringify(resultado, null, 2));

    } catch (error) {
      Alert.alert(
        'D&D',
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
    }
  };

  
// BUSCAR MONSTROS
const getMonstros = async () => {
  try {
    const response = await fetch(
      URL_BASE + '/api/2024/monsters'
    );

    if (!response.ok) {
      throw new Error('Erro ao buscar monstros');
    }

    const resultado = await response.json();

    setData(JSON.stringify(resultado, null, 2));

  } catch (error) {
    Alert.alert(
      'D&D',
      error instanceof Error
        ? error.message
        : 'Erro desconhecido'
    );
  }
};

  // LIMPAR DADOS
  const clearData = () => {
    setData('Nenhum dado');
  };

  return (
    <GluestackUIProvider mode="dark">

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20 }}
      >

        <View style={styles.container}>

          <Text style={styles.negrito}>
            Pesquisar dados D&D
          </Text>

          {/* BOTÃO PRINCIPAL */}
          <Button
            style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getData}
          >
            <ButtonText>
              Solicitar dados
            </ButtonText>
          </Button>

          <Divider />

          {/* BOTÃO EQUIPAMENTOS */}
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


        {/* BOTÃO MONSTROS */}
        <Button  style={styles.botao}
            variant="secondary"
            size="default"
            onPress={getMonstros}>
          <ButtonText>Pesquisar Monstros</ButtonText>
        </Button>



          <Divider />

          {/* BOTÃO LIMPAR */}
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

          {/* RESULTADO */}
          <Text style={styles.resultado}>
            {data}
          </Text>

        </View>

      </ScrollView>

    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  negrito: {
    fontWeight: 'bold',
    marginBottom: 20,
  },

  resultado: {
    margin: 40,
    marginTop: 20,
    textAlign: 'left',
  },

  botao: {
    padding: 40,
    margin: 5
  }

});
