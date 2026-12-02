
import { View, Text, TextInput, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';

import BottomNav from '../components/BottomNav';
import styles from './styles';

export default function Home() {

  return (
    <View style={styles.screen}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Text style={styles.logo}>D&D</Text>

          <Text style={styles.title}>
            DUNGEONS & DRAGONS
          </Text>

          <Text style={styles.subtitle}>
            Explore o universo de D&D
          </Text>
        </View>

        {/* APRESENTAÇÃO */}
        <View style={styles.intro}>
          <Text style={styles.sectionTitle}>
            Bem-vindo, aventureiro!
          </Text>

          <Text style={styles.description}>
            Descubra criaturas, magias, classes e equipamentos
            do universo de Dungeons & Dragons.
          </Text>
        </View>

        {/* PESQUISA */}
        <View style={styles.searchArea}>
          <Text style={styles.label}>
            O que você procura?
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Pesquisar no universo D&D..."
            placeholderTextColor="#888"
          />
        </View>

        {/* ATALHOS */}
        <Text style={styles.sectionTitle}>
          Explorar
        </Text>

        <Link href="/explorar" asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>
              Biblioteca D&D
            </Text>

            <Text style={styles.cardDescription}>
              Consulte classes, monstros, magias e equipamentos.
            </Text>

            <Text style={styles.cardLink}>
              Acessar biblioteca →
            </Text>
          </Pressable>
        </Link>

        <Link href="/explorar" asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>
              Descubra o universo
            </Text>

            <Text style={styles.cardDescription}>
              Explore os conteúdos disponíveis na API.
            </Text>

            <Text style={styles.cardLink}>
              Explorar agora →
            </Text>
          </Pressable>
        </Link>

      </ScrollView>

      {/* NAVEGAÇÃO INFERIOR */}
      <BottomNav active="home" />

    </View>
  );
}
