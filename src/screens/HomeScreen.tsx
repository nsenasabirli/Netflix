import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Netflix</Text>
      <Text style={styles.section}>Popular Now</Text>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable key={n} onPress={() => navigation.navigate('Details' as never)} style={styles.poster} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { paddingVertical: 24 },
  title: { color: '#e50914', fontSize: 28, fontWeight: '700', paddingHorizontal: 16, marginBottom: 8 },
  section: { color: '#ffffff', fontSize: 18, fontWeight: '600', paddingHorizontal: 16, marginTop: 16, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 },
  poster: { width: '30%', aspectRatio: 2 / 3, backgroundColor: '#222', margin: '1.66%', borderRadius: 6 },
});


