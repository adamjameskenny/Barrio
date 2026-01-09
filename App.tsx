import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Provider as PaperProvider, MD3LightTheme, Button, Text } from 'react-native-paper';
import HomeScreen from './src/screens/HomeScreen';

// Barrio custom theme - warm neighborhood colors
const barrioTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#E85D04',
    secondary: '#F48C06',
    tertiary: '#FAA307',
    background: '#FFF8F0',
    surface: '#FFFFFF',
    error: '#DC2F02',
    onPrimary: '#FFFFFF',
    onBackground: '#370617',
    onSurface: '#370617',
  },
};

export default function App() {
  const [showHome, setShowHome] = useState(false);

  if (!showHome) {
    return (
      <PaperProvider theme={barrioTheme}>
        <View style={styles.welcomeContainer}>
          <Text variant="displayMedium" style={styles.title}>
            Barrio
          </Text>
          <Text variant="titleMedium" style={styles.subtitle}>
            Learn Spanish in the neighborhood
          </Text>
          <Button
            mode="contained"
            onPress={() => setShowHome(true)}
            style={styles.demoButton}
          >
            Enter Demo Mode
          </Button>
          <StatusBar style="auto" />
        </View>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={barrioTheme}>
      <View style={styles.container}>
        <HomeScreen />
        <StatusBar style="auto" />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  welcomeContainer: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    color: '#E85D04',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#370617',
    marginBottom: 40,
  },
  demoButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
});
