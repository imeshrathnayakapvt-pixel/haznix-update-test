
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Updates from 'expo-updates';

const VERSION = '1.0.0';

export default function App() {
  const [loading, setLoading] = useState(false);

  async function checkUpdate(silent = false) {
    if (__DEV__ || !Updates.isEnabled) {
      if (!silent) {
        Alert.alert('Update Test', 'Production build required.');
      }
      return;
    }

    try {
      setLoading(true);

      const update = await Updates.checkForUpdateAsync();

      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      } else if (!silent) {
        Alert.alert('Up to date', 'No new updates available.');
      }
    } catch (error) {
      if (!silent) {
        Alert.alert('Update Error', String(error));
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkUpdate(true);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.logo}>
        <Text style={styles.logoText}>H</Text>
      </View>

      <Text style={styles.title}>HAZNIX</Text>
      <Text style={styles.subtitle}>UPDATE TEST</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Current Version</Text>
        <Text style={styles.version}>{VERSION}</Text>
        <Text style={styles.status}>
          {loading ? 'Checking for updates...' : 'Update System Ready'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => checkUpdate()}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Check for Updates
          </Text>
        )}
      </TouchableOpacity>

      <Text style={styles.footer}>
        Automatic OTA Update System
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101114',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 26,
    backgroundColor: '#3478F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 4,
  },
  subtitle: {
    color: '#9297A3',
    fontSize: 13,
    letterSpacing: 5,
    marginTop: 8,
    marginBottom: 36,
  },
  card: {
    width: '100%',
    backgroundColor: '#1C1E24',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
  },
  label: {
    color: '#9297A3',
    fontSize: 15,
  },
  version: {
    color: '#FFFFFF',
    fontSize: 46,
    fontWeight: '700',
    marginVertical: 12,
  },
  status: {
    color: '#4ADE80',
    fontSize: 13,
  },
  button: {
    width: '100%',
    backgroundColor: '#3478F6',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    color: '#727782',
    fontSize: 12,
    marginTop: 28,
  },
});
