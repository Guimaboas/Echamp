import { Tabs } from 'expo-router';
import { colors } from '../../constants/theme';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false, tabBarStyle: { backgroundColor: '#080B24', borderTopColor: '#303454' },
    tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: '#A7A9BC',
  }}>
    <Tabs.Screen name="index" options={{ title: 'Início', tabBarLabel: 'Início', tabBarIcon: () => null }} />
    <Tabs.Screen name="campeonatos" options={{ title: 'Campeonatos', tabBarLabel: 'Campeonatos', tabBarIcon: () => null }} />
  </Tabs>;
}
