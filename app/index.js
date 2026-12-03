
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';

import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import styles from '../style/styles';

export default function Home() {
  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* CABEÇALHO */}

        <View style={styles.header}>
          <View style={styles.topHeader}>
            <View style={styles.logoBox}>
              <Text style={styles.logo}>D&D</Text>
            </View>

            <View style={styles.headerInfo}>
              <Text style={styles.headerLabel}>
                DIGITAL ADVENTURE
              </Text>

              <Text style={styles.title}>
                DUNGEONS & DRAGONS
              </Text>
            </View>
          </View>

          <Text style={styles.subtitle}>
            Seu próximo capítulo começa aqui.
          </Text>

          <View style={styles.goldLine} />
        </View>

        {/* APRESENTAÇÃO */}

        <View style={styles.hero}>
          <Text style={styles.heroLabel}>
            BEM-VINDO AO UNIVERSO DE D&D
          </Text>

          <Text style={styles.heroTitle}>
            Prepare-se para sua próxima aventura.
          </Text>

          <Text style={styles.heroDescription}>
            Descubra criaturas, explore terras desconhecidas,
            conheça magias e construa sua própria jornada.
          </Text>

          <Link href="/explorar" asChild>
            <Pressable style={styles.heroButton}>
              <Text style={styles.heroButtonText}>
                EXPLORAR UNIVERSO
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color="#17130C"
              />
            </Pressable>
          </Link>
        </View>

        {/* PESQUISA */}

        <View style={styles.searchArea}>
          <Text style={styles.sectionTitle}>
            O que você procura?
          </Text>

          <View style={styles.searchBox}>
            <Ionicons
              name="search-outline"
              size={21}
              color="#C6A15B"
            />

            <TextInput
              style={styles.input}
              placeholder="Buscar no universo D&D..."
              placeholderTextColor="#777777"
            />
          </View>
        </View>

        {/* CATEGORIAS */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Explore o universo
          </Text>

          <Text style={styles.sectionSubtitle}>
            DESCUBRA NOVOS CONTEÚDOS
          </Text>
        </View>

        <View style={styles.grid}>

          <Link href="/biblioteca" asChild>
            <Pressable style={styles.categoryCard}>
              <View style={styles.cardIcon}>
                <Ionicons
                  name="library-outline"
                  size={27}
                  color="#C6A15B"
                />
              </View>

              <Text style={styles.cardTitle}>
                Biblioteca
              </Text>

              <Text style={styles.cardDescription}>
                Consulte magias, equipamentos e criaturas.
              </Text>

              <View style={styles.cardFooter}>
                <Text style={styles.cardLink}>
                  ACESSAR
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color="#C6A15B"
                />
              </View>
            </Pressable>
          </Link>

          <Link href="/explorar" asChild>
            <Pressable style={styles.categoryCard}>
              <View style={styles.cardIcon}>
                <Ionicons
                  name="compass-outline"
                  size={27}
                  color="#C6A15B"
                />
              </View>

              <Text style={styles.cardTitle}>
                Explorar
              </Text>

              <Text style={styles.cardDescription}>
                Descubra conteúdos do mundo de D&D.
              </Text>

              <View style={styles.cardFooter}>
                <Text style={styles.cardLink}>
                  DESCOBRIR
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color="#C6A15B"
                />
              </View>
            </Pressable>
          </Link>

          <Link href="/perfil" asChild>
            <Pressable style={styles.categoryCard}>
              <View style={styles.cardIcon}>
                <Ionicons
                  name="person-circle-outline"
                  size={27}
                  color="#C6A15B"
                />
              </View>

              <Text style={styles.cardTitle}>
                Personagem
              </Text>

              <Text style={styles.cardDescription}>
                Crie sua ficha e personalize seu aventureiro.
              </Text>

              <View style={styles.cardFooter}>
                <Text style={styles.cardLink}>
                  MINHA FICHA
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color="#C6A15B"
                />
              </View>
            </Pressable>
          </Link>

        </View>

        {/* DESTAQUE */}

        <View style={styles.featureCard}>
          <View style={styles.featureTop}>
            <Ionicons
              name="book-outline"
              size={20}
              color="#C6A15B"
            />

            <Text style={styles.featureLabel}>
              GUIA DO AVENTUREIRO
            </Text>
          </View>

          <Text style={styles.featureTitle}>
            Um mundo de possibilidades.
          </Text>

          <Text style={styles.featureDescription}>
            Conheça diferentes classes, equipamentos,
            monstros e magias para enriquecer suas aventuras.
          </Text>

          <Link href="/biblioteca" asChild>
            <Pressable style={styles.featureLink}>
              <Text style={styles.featureLinkText}>
                EXPLORAR BIBLIOTECA
              </Text>

              <Ionicons
                name="arrow-forward"
                size={16}
                color="#C6A15B"
              />
            </Pressable>
          </Link>
        </View>

        {/* RODAPÉ */}

        <View style={styles.footer}>
          <View style={styles.goldLine} />

          <Text style={styles.footerTitle}>
            DUNGEONS & DRAGONS
          </Text>

          <Text style={styles.footerDescription}>
            SUA JORNADA COMEÇA AQUI
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}
