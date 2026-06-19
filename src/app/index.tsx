import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>🏠</Text>
        <Text style={styles.text}>HOME SCREEN</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f8ff', // Very light blue background to match the theme
  },
  card: {
    backgroundColor: '#ffffff', // White card
    paddingVertical: 50,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: '#003366',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    // Elevation for Android
    elevation: 8, 
  },
  emoji: {
    fontSize: 70, // Extra large emoji
    marginBottom: 15,
  },
  text: {
    fontSize: 22,
    fontWeight: '900',
    color: '#003366', // Dark blue text
    fontFamily: 'monospace',
    letterSpacing: 1.5,
  }
});