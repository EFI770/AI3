import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth } from '../contexts/AuthContext';
import { useSettings } from '../contexts/SettingsContext';
import { t } from '../i18n/translations';
import * as api from '../services/api';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const { getIdToken } = useAuth();
  const { lang, style } = useSettings();
  const dict = t(lang);

  const onSend = async () => {
    const q = question.trim();
    if (!q) {
      Alert.alert(dict.error, dict.askPlaceholder);
      return;
    }

    try {
      setLoading(true);
      const token = await getIdToken();
      const res = await api.ask(token, { question: q, lang, style });
      setQuestion('');
      navigation.navigate('Result', {
        question: q,
        answer: res.answer,
        remainingToday: res.remainingToday,
      });
    } catch (e: any) {
      Alert.alert(dict.error, e?.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI5</Text>

      <Input
        value={question}
        onChangeText={setQuestion}
        placeholder={dict.askPlaceholder}
        multiline
        style={{ marginBottom: 12 }}
      />

      <Button title={loading ? dict.loading : dict.send} onPress={onSend} disabled={loading} />

      <View style={styles.row}>
        <Button title={dict.history} onPress={() => navigation.navigate('History')} style={{ flex: 1 }} />
        <View style={{ width: 10 }} />
        <Button title={dict.settings} onPress={() => navigation.navigate('Settings')} style={{ flex: 1 }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    marginTop: 12,
  },
});
