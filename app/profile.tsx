import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela de Perfil</Text>
      <Link href="/settings" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Ir para Configurações</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
    title: { fontSize: 24, fontWeight: 'bold' },
    button: { backgroundColor: '#007BFF', padding: 10, borderRadius: 5 },
    buttonText: { color: 'white', fontSize: 16 },
});
