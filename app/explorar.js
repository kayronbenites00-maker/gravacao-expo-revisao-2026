
import {
  View,
  Text,
  Pressable,
  ScrollView,
} from 'react-native';

import { Link, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import styles from '../style/styles';

export default function Explorar() {
  const categorias = [
    {
      nome: 'Monstros',
      descricao: 'Conheça criaturas e inimigos do universo D&D.',
      icone: 'paw-outline',
      endpoint: 'monsters',
    },
    {
      nome: 'Magias',
      descricao: 'Descubra feitiços e poderes mágicos.',
      icone: 'sparkles-outline',
      endpoint: 'spells',
    },
    {
      nome: 'Classes',
      descricao: 'Encontre seu estilo de aventureiro.',
      icone: 'shield-outline',
      endpoint: 'classes',
    },
    {
      nome: 'Equipamentos',
      descricao: 'Explore armas, armaduras e itens.',
      icone: 'hammer-outline',
      endpoint: 'equipment',
    },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* CABEÇALHO */}

        <View style={styles.exploreHeader}>
          <Text style={styles.headerLabel}>
            GUIA DO AVENTUREIRO
          </Text>

          <Text style={styles.title}>
            Explorar
          </Text>

          <Text style={styles.description}>
            Escolha um caminho e descubra o que
            o mundo de Dungeons & Dragons reserva.
          </Text>

          <View style={styles.goldLine} />
        </View>

        {/* CATEGORIAS */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Categorias
          </Text>

          <Text style={styles.sectionSubtitle}>
            ESCOLHA O QUE DESEJA DESCOBRIR
          </Text>
        </View>

        {categorias.map((item) => (
          <Pressable
            key={item.endpoint}
            style={styles.card}
            onPress={() => {
              router.push({
                pathname: '/biblioteca',
                params: { categoria: item.endpoint },
              });
            }}
          >
            <View style={styles.categoryIconBox}>
              <Ionicons
                name={item.icone}
                size={28}
                color="#D6A15D"
              />
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>
                {item.nome}
              </Text>

              <Text style={styles.cardDescription}>
                {item.descricao}
              </Text>

              <Text style={styles.cardLink}>
                EXPLORAR CATEGORIA
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={21}
              color="#C6A15B"
            />
          </Pressable>
        ))}

        {/* DESTAQUE */}

        <View style={styles.exploreFeature}>
          <Ionicons
            name="book-outline"
            size={25}
            color="#D6A15D"
          />

          <Text style={styles.featureTitle}>
            Sua próxima aventura começa com conhecimento.
          </Text>

          <Text style={styles.featureDescription}>
            Consulte a biblioteca para encontrar
            informações sobre o universo de D&D.
          </Text>

          <Link href="/biblioteca" asChild>
            <Pressable style={styles.featureButton}>
              <Text style={styles.featureButtonText}>
                ABRIR BIBLIOTECA
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* VOLTAR */}

        <Link href="/" asChild>
          <Pressable style={styles.backButton}>
            <Ionicons
              name="arrow-back"
              size={17}
              color="#D6A15D"
            />

            <Text style={styles.backText}>
              Voltar para Home
            </Text>
          </Pressable>
        </Link>

      </ScrollView>
    </View>
    
  );
}
