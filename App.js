
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ReceiptsScreen from './src/screens/ReceiptsScreen';
import ReceiptViewScreen from './src/screens/ReceiptViewScreen';
import QRScanScreen from './src/screens/QRScanScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import { Provider as PaperProvider } from 'react-native-paper';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="Receipts" component={ReceiptsScreen} />
          <Stack.Screen name="ReceiptView" component={ReceiptViewScreen} options={{ title: 'Receipt' }} />
          <Stack.Screen name="ScanQR" component={QRScanScreen} options={{ title: 'Scan QR' }} />
          <Stack.Screen name="Payment" component={PaymentScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
