import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>👤</Text>
        <Text style={styles.text}>PROFILE SCREEN</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f8ff',
  },
  card: {
    backgroundColor: '#ffffff',
    paddingVertical: 50,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#003366',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8, 
  },
  emoji: {
    fontSize: 70, 
    marginBottom: 15,
  },
  text: {
    fontSize: 22,
    fontWeight: '900',
    color: '#003366', 
    fontFamily: 'monospace',
    letterSpacing: 1.5,
  }
});