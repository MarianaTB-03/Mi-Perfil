import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  const habilidades = ['Bases de datos', 'JavaScript','React Native', 'Desarrollo WEB'];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={{ uri: 'https://i.pinimg.com/736x/ef/29/bd/ef29bd59748c7e10dc48603e5cfc5ba2.jpg' }}
        />
        <Text style={styles.nombre}>Mariana T. Burbano</Text>
        <Text style={styles.rol}>ingeniería informatica</Text>

        <View style={styles.habilidadesContainer}>
          {habilidades.map((habilidad, index) => (
            <View key={index} style={styles.habilidadBadge}>
              <Text style={styles.habilidadTexto}>{habilidad}</Text>
            </View>
          ))}
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d8dce4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#3F1E77',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#BF9075',
  },
  rol: {
    fontSize: 14,
    color: '#d8a587',
    marginBottom: 16,
  },
  habilidadesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  habilidadBadge: {
    backgroundColor: '#6B4A8C',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  habilidadTexto: {
    color: '#F0F0F2',
    fontSize: 12,
    fontWeight: '600',
  },
});