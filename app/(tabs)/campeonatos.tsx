import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../../components/Screen';
import { ChampionshipCard } from '../../components/ChampionshipCard';
import { championships, getSituation } from '../../data/championships';
import { colors } from '../../constants/theme';
import { useFavorites } from '../../hooks/useFavorites';

const filters = ['Todos', 'Em andamento', 'Inscrições abertas', 'Encerrado', 'Vagas esgotadas'];
const values = ['todos', 'andamento', 'inscricoes', 'encerrado', 'esgotado'];

export default function ChampionshipsScreen() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('todos');
  const { favorites, toggleFavorite } = useFavorites();
  const filtered = useMemo(() => championships.filter(item => {
    const term = search.toLocaleLowerCase().trim();
    const matchesText = item.nome.toLocaleLowerCase().includes(term) || item.modalidade.toLocaleLowerCase().includes(term);
    return matchesText && (filter === 'todos' || getSituation(item).filter === filter);
  }), [search, filter]);

  return <Screen scroll={false}>
    <Text style={styles.eyebrow}>COMPETIÇÕES DO ECHAMP</Text>
    <Text style={styles.title}>Encontre um <Text style={styles.pink}>campeonato</Text></Text>
    <Text style={styles.subtitle}>Consulte as principais informações das competições cadastradas.</Text>
    <TextInput value={search} onChangeText={setSearch} placeholder="Buscar nome ou modalidade..." placeholderTextColor="#85879A" style={styles.search} />
    <Text style={styles.label}>Filtrar por situação</Text>
    <View style={styles.filters}>
      {filters.map((label, index) => <Text key={values[index]} onPress={() => setFilter(values[index])} style={[styles.filter, filter === values[index] && styles.selected]}>{label}</Text>)}
    </View>
    <Text style={styles.result}>{filtered.length} campeonato(s) encontrado(s)</Text>
    <FlatList
      data={filtered}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => <ChampionshipCard item={item} favorite={favorites.includes(item.id)} onFavorite={() => toggleFavorite(item.id)} onPress={() => router.push(`/campeonato/${item.id}`)} />}
      ListEmptyComponent={<Text style={styles.empty}>Nenhum campeonato encontrado. Tente outro termo ou filtro.</Text>}
      contentContainerStyle={{ paddingBottom: 25 }}
      showsVerticalScrollIndicator={false}
    />
  </Screen>;
}
const styles = StyleSheet.create({
  eyebrow: { color: colors.primary, fontWeight: '800', fontSize: 10, letterSpacing: 1 },
  title: { color: colors.text, fontSize: 27, fontWeight: '900', marginTop: 10 }, pink: { color: colors.primary },
  subtitle: { color: colors.muted, lineHeight: 21, marginTop: 8, marginBottom: 18 },
  search: { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 10, padding: 14, marginBottom: 14 },
  label: { color: colors.text, fontWeight: '700', marginBottom: 9 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filter: { color: colors.muted, borderColor: colors.border, borderWidth: 1, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 8, fontSize: 11, overflow: 'hidden' },
  selected: { color: colors.text, backgroundColor: '#552044', borderColor: colors.primary },
  result: { color: colors.muted, fontSize: 12, marginVertical: 15 },
  empty: { color: colors.muted, textAlign: 'center', padding: 24 },
});
