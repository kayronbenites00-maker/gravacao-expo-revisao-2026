
import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';

import styles from '../app/styles';

export default function BottomNav({ active }) {

  return (
    <View style={styles.bottomNav}>

      {/* HOME */}
      <Link href="/" asChild>
        <Pressable style={styles.navItem}>
          <Text style={[
            styles.navIcon,
            active === 'home' && styles.activeIcon
          ]}>
            ⌂
          </Text>

          <Text style={[
            styles.navText,
            active === 'home' && styles.activeText
          ]}>
            Home
          </Text>
        </Pressable>
      </Link>

      {/* EXPLORAR */}
      <Link href="/explorar" asChild>
        <Pressable style={styles.navItem}>
          <View style={[
            styles.centralButton,
            active === 'explorar' && styles.centralActive
          ]}>
            <Text style={styles.centralIcon}>✧</Text>
          </View>

          <Text style={[
            styles.navText,
            active === 'explorar' && styles.activeText
          ]}>
            Explorar
          </Text>
        </Pressable>
      </Link>

      {/* PERFIL */}
      <Link href="/perfil" asChild>
        <Pressable style={styles.navItem}>
          <Text style={[
            styles.navIcon,
            active === 'perfil' && styles.activeIcon
          ]}>
            ◯
          </Text>

          <Text style={[
            styles.navText,
            active === 'perfil' && styles.activeText
          ]}>
            Perfil
          </Text>
        </Pressable>
      </Link>

    </View>
  );
}
