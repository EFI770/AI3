import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../components/Button';
import { useSettings } from '../contexts/SettingsContext';
import { t } from '../i18n/translations';

export const SettingsScreen: React.FC = () => {
  const { lang, style, setLang, setStyle } = useSettings();
  const dict = t(lang);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{dict.language}</Text>
      <View style={styles.row}>
        <Button title={dict.hebrew} onPress={() => setLang('he')} disabled={lang === 'he'} style={{ flex: 1 }} />
        <View style={{ width: 10 }} />
        <Button title={dict.english} onPress={() => setLang('en')} disabled={lang === 'en'} style={{ flex: 1 }} />
      </View>

      <Text style={styles.header}>{dict.style}</Text>
      <View style={styles.row}>
        <Button title={dict.short} onPress={() => setStyle('short')} disabled={style === 'short'} style={{ flex: 1 }} />
        <View style={{ width: 10 }} />
        <Button title={dict.normal} onPress={() => setStyle('normal')} disabled={style === 'normal'} style={{ flex: 1 }} />
        <View style={{ width: 10 }} />
        <Button title={dict.detailed} onPress={() => setStyle('detailed')} disabled={style === 'detailed'} style={{ flex: 1 }} />
      </View>

      <Text style={styles.note}>
        API Base URL נקבע ב-app.json (expo.extra.apiBaseUrl).\n
        Firebase config נקבע גם הוא ב-app.json.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  header: { fontSize: 16, fontWeight: '800' },
  row: { flexDirection: 'row' },
  note: { marginTop: 20, color: '#666', lineHeight: 20 },
});
