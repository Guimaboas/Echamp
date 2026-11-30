import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Championship, getSituation } from '../data/championships';
import { colors } from '../constants/theme';

export function ChampionshipCard({ item, favorite, onPress, onFavorite }: {
  item: Championship; favorite: boolean; onPress: () => void; onFavorite: () => void;
}) {
  const situation = getSituation(item);
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.trophy}>🏆</Text>
        <View style={styles.titleWrap}>
          <Text style={styles.title}>{item.nome}</Text>
          <Text style={[styles.status, !situation.closed ? styles.open : styles.closed]}>{situation.label}</Text>
        </View>
        <Pressable onPress={onFavorite} hitSlop={10} style={styles.star}>
          <Text style={styles.starText}>{favorite ? '★' : '☆'}</Text>
        </Pressable>
      </View>
      <Text style={styles.description}>{item.modalidade} · competição organizada pelo eChamp</Text>
      <View style={styles.stats}>
        <View><Text style={styles.label}>Equipes</Text><Text style={styles.value}>{item.equipes}</Text></View>
        <View><Text style={styles.label}>Formato</Text><Text style={styles.value}>{item.formato}</Text></View>
      </View>
      <Text style={styles.link}>Ver campeonato →</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 14 },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  trophy: { fontSize: 24 },
  titleWrap: { flex: 1 },
  title: { color: colors.text, fontWeight: '800', fontSize: 17, marginBottom: 6 },
  status: { fontSize: 11, fontWeight: '700', alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 20, overflow: 'hidden' },
  open: { color: colors.success, backgroundColor: '#123A30' },
  closed: { color: '#C2C3CE', backgroundColor: '#292B3D' },
  star: { paddingHorizontal: 4, paddingVertical: 0 },
  starText: { color: colors.primary, fontSize: 28 },
  description: { color: colors.muted, marginTop: 14, fontSize: 13 },
  stats: { flexDirection: 'row', gap: 36, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 14, paddingTop: 12 },
  label: { color: colors.muted, fontSize: 11 },
  value: { color: colors.text, fontWeight: '700', marginTop: 4 },
  link: { color: colors.primary, fontWeight: '800', marginTop: 16 },
});
