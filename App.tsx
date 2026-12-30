import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookingScreen from './screens/BookingScreen';
import DetailScreen from './screens/DetailScreen';
import HomeScreen from './screens/HomeScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* TODO 1: replace MSSV with your student id */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Homestay - 0024419352' }}
        />
        {/* TODO 5: register the Detail screen */}
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Chi tiết', headerBackTitle: 'Quay lại' }}
        />
        {/* TODO 6: register the Booking screen */}
        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{ title: 'Đặt phòng', headerBackTitle: 'Quay lại' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}