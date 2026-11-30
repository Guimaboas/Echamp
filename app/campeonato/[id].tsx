import { useLayoutEffect } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, router } from 'expo-router';
import { Screen } from '../../components/Screen';
import { championships, getSituation } from '../../data/championships';
import { colors } from '../../constants/theme';

export default function ChampionshipDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = championships.find(championship => championship.id === Number(id)) ?? championships[0];
  const situation = getSituation(item);
  useLayoutEffect(() => { /* A rota dinâmica recebe o identificador do campeonato selecionado. */ }, [id]);

  async function contactOrganizer() {
    const message = `Olá! Tenho interesse no campeonato ${item.nome} e gostaria de mais informações.`;
    const url = `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(message)}`;
    try { await Linking.openURL(url); }
    catch { Alert.alert('Não foi possível abrir o WhatsApp', 'Verifique se o aplicativo está instalado ou tente novamente.'); }
  }

  return <>
    <Stack.Screen options={{ headerShown: true, title: 'Detalhes', headerStyle: { backgroundColor: colors.background }, headerTintColor: colors.text, headerTitleStyle: { color: colors.text } }} />
    <Screen>
      <Text onPress={() => router.back()} style={styles.back}>← Voltar para campeonatos</Text>
      <Text style={styles.eyebrow}>DETALHES DA COMPETIÇÃO</Text>
      <Text style={styles.title}>{item.nome}</Text>
      <Text style={[styles.status, !situation.closed ? styles.open : styles.closed]}>{situation.label}</Text>
      <Text style={styles.description}>{item.descricao}</Text>
      <View style={styles.panel}>
        <Info label="Modalidade" value={item.modalidade} />
        <Info label="Equipes" value={String(item.equipes)} />
        <Info label="Formato" value={item.formato} />
        <Info label="Temporada" value={item.temporada} />
      </View>
      <Text style={styles.heading}>Sobre o campeonato</Text>
      <Text style={styles.body}>{item.sobre}</Text>
      <Text style={styles.heading}>Informações da competição</Text>
      {item.info.map(line => <Text key={line} style={styles.bullet}>•  {line}</Text>)}
      <View style={styles.contact}>
        <Text style={styles.contactEyebrow}>CONTATO DO ORGANIZADOR</Text>
        <Text style={styles.contactTitle}>Fale com o responsável</Text>
        <Text style={styles.body}>Tire dúvidas sobre a competição diretamente com o organizador pelo WhatsApp.</Text>
        {situation.closed ? <Text style={styles.closedNotice}>As inscrições não estão disponíveis para esta competição.</Text> :
          <Pressable onPress={contactOrganizer} style={styles.button}><Text style={styles.buttonText}>Falar pelo WhatsApp</Text></Pressable>}
      </View>
    </Screen>
  </>;
}
function Info({ label, value }: { label: string; value: string }) {
  return <View style={styles.info}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value}</Text></View>;
}
const styles = StyleSheet.create({
  back: { color: colors.primary, marginBottom: 22, fontWeight: '700' }, eyebrow: { color: colors.primary, fontWeight: '800', fontSize: 10, letterSpacing: 1 },
  title: { color: colors.text, fontSize: 29, fontWeight: '900', marginTop: 10 }, status: { alignSelf: 'flex-start', paddingHorizontal: 11, paddingVertical: 7, borderRadius: 20, overflow: 'hidden', fontWeight: '800', fontSize: 11, marginTop: 12 },
  open: { color: colors.success, backgroundColor: '#123A30' }, closed: { color: '#C2C3CE', backgroundColor: '#292B3D' },
  description: { color: colors.muted, lineHeight: 22, marginTop: 15 }, panel: { backgroundColor: colors.surface, borderRadius: 13, padding: 15, marginTop: 22, flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  info: { width: '43%' }, infoLabel: { color: colors.muted, fontSize: 11 }, infoValue: { color: colors.text, fontWeight: '800', marginTop: 5 },
  heading: { color: colors.text, fontWeight: '800', fontSize: 18, marginTop: 25, marginBottom: 9 }, body: { color: colors.muted, lineHeight: 22 },
  bullet: { color: colors.muted, marginTop: 7 }, contact: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 17, marginTop: 28 },
  contactEyebrow: { color: colors.primary, fontSize: 10, fontWeight: '800' }, contactTitle: { color: colors.text, fontSize: 20, fontWeight: '800', marginVertical: 9 },
  button: { backgroundColor: colors.primary, padding: 14, borderRadius: 9, alignItems: 'center', marginTop: 17 }, buttonText: { color: colors.text, fontWeight: '900' },
  closedNotice: { color: '#E0B7C9', marginTop: 14, lineHeight: 20 },
});
