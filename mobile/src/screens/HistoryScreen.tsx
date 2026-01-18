import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, RefreshControl } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useSettings } from '../contexts/SettingsContext';
import { t } from '../i18n/translations';
import { HistoryItem } from '../types';
import * as api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const HistoryScreen: React.FC = () => {
  const { getIdToken } = useAuth();
  const { lang } = useSettings();
  const dict = t(lang);

  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const token = await getIdToken();
      const data = await api.getHistory(token, 20);
      setItems(data);
    } catch (e: any) {
      Alert.alert(dict.error, e?.message || 'Failed');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.q}>{item.question}</Text>
            <Text style={styles.a}>{item.answer}</Text>
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 24 }}>—</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    gap: 8,
  },
  q: { fontWeight: '800' },
  a: { color: '#222' },
  date: { color: '#666', fontSize: 12 },
});
