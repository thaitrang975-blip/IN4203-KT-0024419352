import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const formatPrice = (price: number) =>
  `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;

// TODO 5: show the homestay received from the Home screen
export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const km = distanceKm(SCHOOL, { lat: homestay.lat, lng: homestay.lng });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.name}>{homestay.name}</Text>
        <Text style={styles.area}>Khu vực: {homestay.area}</Text>
        <Text style={styles.price}>{formatPrice(homestay.price)} / đêm</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Khoảng cách tới Trường</Text>
        <Text style={styles.distance}>{km.toFixed(1)} km</Text>

        <Text style={styles.label}>Mô tả</Text>
        <Text style={styles.desc}>{homestay.desc}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.bookButton, pressed && styles.bookButtonPressed]}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.bookButtonText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: space.md,
    gap: space.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#774b67ff',
  },
  area: {
    fontSize: 14,
    color: '#64748B',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#c40a5eff',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#774b67ff',
    marginTop: 4,
  },
  distance: {
    fontSize: 16,
    fontWeight: '700',
    color: '#d81d65ff',
  },
  desc: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },
  bookButton: {
    backgroundColor: '#d81d65ff',
    borderRadius: radius.card,
    paddingVertical: 15,
    alignItems: 'center',
  },
  bookButtonPressed: {
    opacity: 0.8,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});