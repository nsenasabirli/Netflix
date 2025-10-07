import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function DetailsScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Title Details</Text>
      <Pressable style={styles.play} onPress={() => navigation.goBack()}>
        <Text style={styles.playText}>Play</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', padding: 16 },
  title: { color: '#ffffff', fontSize: 24, fontWeight: '700', marginBottom: 16 },
  play: { backgroundColor: '#ffffff', paddingVertical: 12, alignItems: 'center', borderRadius: 6 },
  playText: { color: '#000000', fontWeight: '700' },
});


