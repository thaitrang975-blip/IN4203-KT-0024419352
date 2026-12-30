import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FormErrors {
  fullName?: string;
  phone?: string;
}

const BREAKFAST_FEE_PER_NIGHT = 50000;
const MIN_NIGHTS = 1;
const MAX_NIGHTS = 30;

const formatPrice = (price: number) =>
  `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;

// TODO 6: booking form and validation
// TODO 7: confirm dialog
export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nights, setNights] = useState(MIN_NIGHTS);
  const [hasBreakfast, setHasBreakfast] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmVisible, setConfirmVisible] = useState(false);

  // Tự động tính tiền theo số đêm và tùy chọn ăn sáng
  const roomTotal = homestay.price * nights;
  const breakfastTotal = hasBreakfast ? BREAKFAST_FEE_PER_NIGHT * nights : 0;
  const totalPrice = roomTotal + breakfastTotal;

  const decreaseNights = () => {
    setNights((prev) => Math.max(MIN_NIGHTS, prev - 1));
  };

  const increaseNights = () => {
    setNights((prev) => Math.min(MAX_NIGHTS, prev + 1));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Họ tên không được để trống.';
    }

    if (!trimmedPhone) {
      nextErrors.phone = 'Số điện thoại không được để trống.';
    } else if (!/^0\d{9}$/.test(trimmedPhone)) {
      nextErrors.phone = 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) {
      return;
    }

    Keyboard.dismiss();
    setConfirmVisible(true);
  };

  const handleConfirm = () => {
    setConfirmVisible(false);
    setTimeout(() => {
      Alert.alert(
        'Đặt phòng thành công',
        `Đã đặt ${homestay.name} (${nights} đêm) cho ${fullName.trim()}.\nTổng tiền: ${formatPrice(totalPrice)}.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.popToTop(),
          },
        ]
      );
    }, 350);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.summaryCard}>
          <Text style={styles.homestayName}>{homestay.name}</Text>
          <Text style={styles.homestayMeta}>
            {homestay.area} · {formatPrice(homestay.price)} / đêm
          </Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.field}>
            <Text style={styles.label}>Họ tên</Text>
            <TextInput
              style={[styles.input, errors.fullName && styles.inputError]}
              placeholder="Nhập họ tên..."
              placeholderTextColor="#94A3B8"
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                if (errors.fullName) {
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }
              }}
            />
            {errors.fullName ? (
              <Text style={styles.errorText}>{errors.fullName}</Text>
            ) : null}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Số điện thoại</Text>
            <TextInput
              style={[styles.input, errors.phone && styles.inputError]}
              placeholder="Ví dụ: 0912345678"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                if (errors.phone) {
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
            />
            {errors.phone ? (
              <Text style={styles.errorText}>{errors.phone}</Text>
            ) : null}
          </View>

          <View style={styles.optionRow}>
            <Text style={styles.label}>Số đêm</Text>
            <View style={styles.stepper}>
              <Pressable
                onPress={decreaseNights}
                disabled={nights <= MIN_NIGHTS}
                style={({ pressed }) => [
                  styles.stepButton,
                  nights <= MIN_NIGHTS && styles.stepButtonDisabled,
                  pressed && nights > MIN_NIGHTS && styles.buttonPressed,
                ]}
              >
                <Text style={styles.stepButtonText}>−</Text>
              </Pressable>

              <Text style={styles.nightCount}>{nights}</Text>

              <Pressable
                onPress={increaseNights}
                disabled={nights >= MAX_NIGHTS}
                style={({ pressed }) => [
                  styles.stepButton,
                  nights >= MAX_NIGHTS && styles.stepButtonDisabled,
                  pressed && nights < MAX_NIGHTS && styles.buttonPressed,
                ]}
              >
                <Text style={styles.stepButtonText}>+</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.optionRow}>
            <View>
              <Text style={styles.label}>Có ăn sáng</Text>
              <Text style={styles.subLabel}>
                +{formatPrice(BREAKFAST_FEE_PER_NIGHT)} / đêm
              </Text>
            </View>
            <Switch
              value={hasBreakfast}
              onValueChange={setHasBreakfast}
              trackColor={{ false: '#CBD5E1', true: '#d81d65ff' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.priceBox}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>
                Tiền phòng ({nights} đêm)
              </Text>
              <Text style={styles.priceValue}>{formatPrice(roomTotal)}</Text>
            </View>
            {hasBreakfast ? (
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>
                  Ăn sáng ({nights} đêm)
                </Text>
                <Text style={styles.priceValue}>
                  {formatPrice(breakfastTotal)}
                </Text>
              </View>
            ) : null}
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Tổng cộng</Text>
              <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.submitButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Xác nhận đặt phòng</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Xác nhận đặt phòng</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Homestay:</Text>
              <Text style={styles.summaryValue}>{homestay.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Khu vực:</Text>
              <Text style={styles.summaryValue}>{homestay.area}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Giá / đêm:</Text>
              <Text style={styles.summaryValue}>
                {formatPrice(homestay.price)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Họ tên:</Text>
              <Text style={styles.summaryValue}>{fullName.trim()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Số điện thoại:</Text>
              <Text style={styles.summaryValue}>{phone.trim()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Số đêm:</Text>
              <Text style={styles.summaryValue}>{nights} đêm</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Ăn sáng:</Text>
              <Text style={styles.summaryValue}>
                {hasBreakfast ? 'Có' : 'Không'}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Tổng tiền:</Text>
              <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Huỷ</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.confirmButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmButtonText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: space.md,
    gap: space.md,
  },
  summaryCard: {
    backgroundColor: '#fccfdeff',
    borderRadius: radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: '#b484a6ff',
    gap: 4,
  },
  homestayName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#774b67ff',
  },
  homestayMeta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#c40a5eff',
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 14,
  },
  field: {
    gap: 6,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#774b67ff',
  },
  subLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#fccfdeff',
    borderWidth: 1,
    borderColor: '#b484a6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonDisabled: {
    opacity: 0.4,
  },
  stepButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#d81d65ff',
    lineHeight: 20,
  },
  nightCount: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  priceBox: {
    backgroundColor: '#FFF5F8',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    gap: 6,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  divider: {
    height: 1,
    backgroundColor: '#FBCFE8',
    marginVertical: 2,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#774b67ff',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#d81d65ff',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#0F172A',
  },
  inputError: {
    borderColor: '#DC2626',
  },
  errorText: {
    fontSize: 13,
    color: '#DC2626',
  },
  submitButton: {
    marginTop: 4,
    backgroundColor: '#d81d65ff',
    borderRadius: radius.card,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.md,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.card,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#774b67ff',
    textAlign: 'center',
    marginBottom: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryValue: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'right',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  cancelButtonText: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '700',
  },
  confirmButton: {
    backgroundColor: '#d81d65ff',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});