
import { useState } from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { Button, ButtonText } from '@/components/ui/button';
import { Divider } from './components/ui/divider';
import '@/global.css';
//api/2014/monsters/owlbear
export default function App() {
  const URL_BASE = 'https://www.dnd5eapi.co';

  const [data, setData] = useState(null);

  const getData = async () => {
    try {
      const response = await fetch(
        URL_BASE + "/api/2024"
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

  const clearData = () => {
    setData('nenhum dado');
  };

  return (
    <GluestackUIProvider mode="dark">
      <View style={styles.container}>
        <Text style={styles.negrito}>Pesquisar dados</Text>

        <Button
        style={styles.botao}
          variant="secondary"
          size="default"
          onPress={getData}
        >
          <ButtonText >
            Solicitar dados
          </ButtonText>
        </Button>

      <Divider></Divider>

        <Button
          variant="secondary"
          size="default"
          onPress={clearData}
        >
          <ButtonText className="font-bold uppercase">
            Limpar dados
          </ButtonText>
        </Button>

        <Text style={styles.resultado}>{data}</Text>
      </View>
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
    margin:40,
    marginTop: 20,
    textAlign: 'center',
  },
  botao:{
   padding:40,
   margin:40
    
  }
});
