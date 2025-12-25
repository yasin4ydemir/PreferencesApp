import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#fff' }]}>
      <Text style={[styles.text, { color: isDark ? '#fff' : '#000' }]}>
        Current Theme: {theme.toUpperCase()}
      </Text>
      <Pressable 
        style={[styles.button, { backgroundColor: isDark ? '#fff' : '#000' }]} 
        onPress={toggleTheme}
      >
        <Text style={[styles.buttonText, { color: isDark ? '#000' : '#fff' }]}>
          Toggle Theme
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 22, marginBottom: 20, fontWeight: 'bold' },
  button: { padding: 15, borderRadius: 10 },
  buttonText: { fontWeight: 'bold' }
});