
import { View, Text } from 'react-native';

import BottomNav from '../components/BottomNav';
import styles from './styles';

export default function Perfil() {

  return (
    <View style={styles.screen}>

      <View style={styles.content}>

        <Text style={styles.title}>
          Meu Perfil
        </Text>

        <View style={styles.profileCard}>

          <Text style={styles.profileIcon}>
            ◯
          </Text>

          <Text style={styles.cardTitle}>
            Aventureiro
          </Text>

          <Text style={styles.cardDescription}>
            Bem-vindo ao universo de Dungeons & Dragons!
          </Text>

        </View>

      </View>

      <BottomNav active="perfil" />

    </View>
  );
}
