import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        const data = await fetchHomestays();
        if (active) setHomestays(data);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredHomestays = homestays.filter((item) =>
    item.name.toLowerCase().includes(normalizedKeyword)
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#d81d65ff" />
        <Text style={styles.loadingText}>Đang tải danh sách...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* TODO 4: add the search box */}
      <TextInput
        style={styles.searchInput}
        placeholder="Tìm homestay theo tên..."
        placeholderTextColor="#94A3B8"
        value={keyword}
        onChangeText={setKeyword}
        clearButtonMode="while-editing"
        autoCorrect={false}
      />

      {/* TODO 3: replace this single card with the list from fetchHomestays() */}
      <FlatList
        data={filteredHomestays}
        extraData={favoriteIds}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            isFavorite={favoriteIds.includes(item.id)}
            onPress={() => navigation.navigate('Detail', { homestay: item })}
            onLongPress={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Không tìm thấy</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.md,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  searchInput: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: radius.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  listContent: {
    gap: space.md,
    paddingBottom: space.md,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    gap: 8,
  },
  loadingText: {
    fontSize: 14,
    color: '#64748B',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 15,
    color: '#64748B',
    marginTop: 32,
  },
});