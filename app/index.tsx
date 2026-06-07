import { Stack, useRouter } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <Text style={styles.title}>Recetas de Cocina</Text>
      <View style={styles.card}>
        <Image source={require('../assets/images/encebollado.jpg')} style={styles.image} />
        <Text style={styles.cardTitle}>Encebollado</Text>
        <Pressable style={styles.button} onPress={() => router.push('/encebollado')}>
          <Text style={styles.buttonText}>Ver Receta</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        <Image source={require('../assets/images/lasana.jpg')} style={styles.image} />
        <Text style={styles.cardTitle}>Lasaña</Text>
        <Pressable style={styles.button} onPress={() => router.push('/lasana')}>
          <Text style={styles.buttonText}>Ver Receta</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        <Image source={require('../assets/images/arroz.jpg')} style={styles.image} />
        <Text style={styles.cardTitle}>Arroz con Pollo</Text>
        <Pressable style={styles.button} onPress={() => router.push('/arroz')}>
          <Text style={styles.buttonText}>Ver Receta</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: 'rgb(235, 77, 211)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    marginBottom: 20,
    backgroundColor: '#ecede3',
    borderRadius: 10,
    overflow: 'hidden',
    padding: 12,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#b8f048',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#2d2c2c',
    fontWeight: '600',
  },
});
