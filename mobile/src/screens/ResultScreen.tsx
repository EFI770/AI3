import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Button } from '../components/Button';
import { useSettings } from '../contexts/SettingsContext';
import { t } from '../i18n/translations';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

export const ResultScreen: React.FC<Props> = ({ navigation, route }) => {
  const { answer, remainingToday } = route.params;
  const { lang } = useSettings();
  const dict = t(lang);

  return (
    <View style={styles.container}>
      <Text style={styles.remaining}>{dict.remaining(remainingToday)}</Text>
      <ScrollView style={styles.box} contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.answer}>{answer}</Text>
      </ScrollView>

      <Button title={dict.newQuestion} onPress={() => navigation.popToTop()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  remaining: { textAlign: 'center', color: '#555' },
  box: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  answer: { fontSize: 16, lineHeight: 22 },
});
