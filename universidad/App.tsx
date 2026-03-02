import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ProviderAlumno from './provider/ProviderAlumno';
import NavBar from './components/NavBar';

export default function App() {
  return (
    <ProviderAlumno>
      <NavBar />
    </ProviderAlumno>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
