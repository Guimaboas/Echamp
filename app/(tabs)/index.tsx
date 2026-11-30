import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../../components/Screen';
import { ChampionshipCard } from '../../components/ChampionshipCard';
import { championships } from '../../data/championships';
import { colors } from '../../constants/theme';
import { useFavorites } from '../../hooks/useFavorites';

export default function HomeScreen() {
  const { favorites, toggleFavorite } = useFavorites();
  const [featuredCount, setFeaturedCount] = useState(0);
  useEffect(() => {
    setFeaturedCount(championships.filter((item) => item.status === 'inscricoes').length);
  }, []);

  return <Screen>
    <View style={styles.brand}><Text style={styles.logo}>🏆 e<Text style={styles.pink}>CHAMP</Text></Text><Text style={styles.tag}>GESTÃO DE CAMPEONATOS</Text></View>
    <View style={styles.hero}>
      <Text style={styles.eyebrow}>PLATAFORMA DE GESTÃO DE CAMPEONATOS</Text>
      <Text style={styles.heading}>ORGANIZE.{"\n"}COMPITA.{"\n"}<Text style={styles.pink}>VENÇA.</Text></Text>
      <Text style={styles.body}>Consulte campeonatos, encontre competições de interesse e fale diretamente com os organizadores.</Text>
      <Pressable style={styles.button} onPress={() => router.push('/(tabs)/campeonatos')}><Text style={styles.buttonText}>EXPLORAR CAMPEONATOS →</Text></Pressable>
    </View>
    <View style={styles.metrics}>
      <View><Text style={styles.metricNumber}>{championships.length}</Text><Text style={styles.metricLabel}>Competições</Text></View>
      <View><Text style={styles.metricNumber}>{featuredCount}</Text><Text style={styles.metricLabel}>Com inscrições abertas</Text></View>
    </View>
    <Text style={styles.sectionTitle}>Em destaque</Text>
    {championships.slice(0, 2).map(item => <ChampionshipCard key={item.id} item={item} favorite={favorites.includes(item.id)} onFavorite={() => toggleFavorite(item.id)} onPress={() => router.push(`/campeonato/${item.id}`)} />)}
    <Text style={styles.note}>Seus favoritos ficam salvos neste aparelho e podem ser consultados offline após o primeiro carregamento.</Text>
  </Screen>;
}
const styles = StyleSheet.create({
  brand: { marginBottom: 28 }, logo: { color: colors.text, fontSize: 27, fontWeight: '900' }, pink: { color: colors.primary },
  tag: { color: colors.muted, fontSize: 9, letterSpacing: 2, marginTop: 2 },
  hero: { backgroundColor: colors.surfaceAlt, borderRadius: 18, borderWidth: 1, borderColor: colors.border, padding: 20 },
  eyebrow: { color: colors.primary, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  heading: { color: colors.text, fontSize: 42, fontWeight: '900', lineHeight: 46, marginTop: 20 },
  body: { color: '#D1D2DC', lineHeight: 23, marginTop: 18, fontSize: 14 },
  button: { backgroundColor: colors.primary, padding: 15, borderRadius: 9, marginTop: 22, alignItems: 'center' },
  buttonText: { color: colors.text, fontWeight: '900', fontSize: 12 },
  metrics: { flexDirection: 'row', gap: 35, paddingVertical: 24, paddingHorizontal: 4 },
  metricNumber: { color: colors.primary, fontSize: 25, fontWeight: '900' }, metricLabel: { color: colors.muted, fontSize: 11, marginTop: 3 },
  sectionTitle: { color: colors.text, fontSize: 20, fontWeight: '800', marginBottom: 14 }, note: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 4 },
});
