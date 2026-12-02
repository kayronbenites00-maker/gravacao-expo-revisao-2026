
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';

import BottomNav from '../components/BottomNav';
import styles from './styles';

export default function Explorar() {

  const categorias = [
    {
      nome: 'Monstros',
      descricao: 'Conheça as criaturas do universo D&D.',
      icone: '♜',
    },
    {
      nome: 'Magias',
      descricao: 'Descubra habilidades e feitiços.',
      icone: '✧',
    },
    {
      nome: 'Classes',
      descricao: 'Conheça as classes dos personagens.',
      icone: '⚔',
    },
    {
      nome: 'Equipamentos',
      descricao: 'Explore armas, armaduras e itens.',
      icone: '⚒',
    },
  ];

  return (
    <View style={styles.screen}>

      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.title}>
          Explorar
        </Text>

        <Text style={styles.description}>
          Escolha uma categoria para consultar.
        </Text>

        {categorias.map((item, index) => (

          <View key={index} style={styles.card}>

            <Text style={styles.categoryIcon}>
              {item.icone}
            </Text>

            <Text style={styles.cardTitle}>
              {item.nome}
            </Text>

            <Text style={styles.cardDescription}>
              {item.descricao}
            </Text>

          </View>

        ))}

        <Link href="/" asChild>
          <Pressable style={styles.backButton}>
            <Text style={styles.backText}>
              Voltar para Home
            </Text>
          </Pressable>
        </Link>

      </ScrollView>

      <BottomNav active="explorar" />

    </View>
  );
}
