import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@echamp/favoritos';

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (active && value) setFavorites(JSON.parse(value));
      })
      .catch((error) => console.warn('Não foi possível carregar favoritos:', error))
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  const toggleFavorite = useCallback(async (id: number) => {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    setFavorites(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.warn('Não foi possível salvar favoritos:', error);
    }
  }, [favorites]);

  return { favorites, toggleFavorite, loaded };
}
