import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  isFavorite?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
}

const formatPrice = (price: number) =>
  `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;

// TODO 2: lay the card out as a row
export default function HomestayCard({
  homestay,
  isFavorite = false,
  onPress,
  onLongPress,
}: HomestayCardProps) {
  const initial = homestay.name.trim().charAt(0).toUpperCase();

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.card,
        isFavorite && styles.cardFavorite,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {homestay.name}
        </Text>
        <Text style={styles.area} numberOfLines={1}>
          {homestay.area}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
        {isFavorite ? <Text style={styles.heart}>♥</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 20,
    paddingHorizontal: 18,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#b484a6ff',
  },
  cardFavorite: {
    borderColor: '#d81d65ff',
  },
  cardPressed: {
    opacity: 0.75,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#fccfdeff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#d81d65ff',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#774b67ff',
  },
  area: {
    fontSize: 14,
    color: '#64748B',
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 2,
    flexShrink: 0,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#c40a5eff',
  },
  // TODO 8: show the heart on marked cards
  heart: {
    fontSize: 18,
    color: '#d81d65ff',
    lineHeight: 20,
  },
});