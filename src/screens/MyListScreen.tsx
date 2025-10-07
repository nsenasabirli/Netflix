import { View, Text, StyleSheet } from 'react-native';

export default function MyListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My List</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#ffffff', fontSize: 18 },
});


