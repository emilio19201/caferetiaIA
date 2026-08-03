// screens/DashboardScreen.tsx
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useCallback } from 'react';
import Header from '../components/Header';

interface AlertStock {
  nombre: string;
  stock: number;
  unidad: string;
  critico: boolean;
}

interface Pedido {
  id: string;
  cliente: string;
  items: string;
  total: number;
}

export default function DashboardScreen() {
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const stats = {
    totalVentas: 142,
    ingresos: 1240,
  };

  const pedidos: Pedido[] = [
    { id: '#9842', cliente: 'María G.', items: 'Cappuccino, Croissant', total: 12.50 },
    { id: '#9841', cliente: 'Juan P.', items: 'Flat White', total: 5.00 },
    { id: '#9840', cliente: 'Elena R.', items: 'Iced Latte, Muffin', total: 10.20 },
  ];

  const alertasStock: AlertStock[] = [
    { nombre: 'Granos de Café (Espresso)', stock: 1.2, unidad: 'kg', critico: true },
    { nombre: 'Leche Entera (Premium)', stock: 5, unidad: 'L', critico: false },
    { nombre: 'Croissants de Mantequilla', stock: 8, unidad: 'unidades', critico: false },
  ];

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  return (
    <View className="flex-1 bg-[#fcf9f8]">
      <Header title="Café Management" />
      
      <ScrollView 
        className="flex-1 px-4 py-6"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#33210d" />
        }
      >
        {/* Welcome */}
        <View className="mb-8">
          <Text className="text-3xl text-[#33210d] font-bold" style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
            ¡Buen día, Alex! 👋
          </Text>
          <Text className="text-[#4e453d] text-base">
            Aquí tienes el resumen de tu sucursal para hoy.
          </Text>
        </View>

        {/* Quick Actions */}
        <View className="flex-row gap-4 mb-8">
          <TouchableOpacity className="flex-1 items-center justify-center p-6 bg-[#33210d] rounded-xl active:opacity-80">
            <Ionicons name="add-circle-outline" size={28} color="#ffffff" />
            <Text className="text-white text-sm font-medium mt-2">Nuevo Pedido</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 items-center justify-center p-6 bg-white border border-[#d2c4ba] rounded-xl active:opacity-80">
            <Ionicons name="cube-outline" size={28} color="#33210d" />
            <Text className="text-[#33210d] text-sm font-medium mt-2">Añadir Producto</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View className="flex-row gap-4 mb-8">
          <View className="flex-1 p-4 bg-white rounded-xl border border-[#d2c4ba]">
            <Text className="text-3xl font-bold text-[#33210d]" style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
              {stats.totalVentas}
            </Text>
            <Text className="text-[#4e453d] text-sm">Ventas Hoy</Text>
          </View>
          <View className="flex-1 p-4 bg-white rounded-xl border border-[#d2c4ba]">
            <Text className="text-3xl font-bold text-[#33210d]" style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
              ${stats.ingresos}
            </Text>
            <Text className="text-[#4e453d] text-sm">Ingresos</Text>
          </View>
        </View>

        {/* Stock Alerts */}
        <View className="bg-white p-6 rounded-xl border border-[#d2c4ba] mb-8">
          <View className="flex-row items-center gap-2 mb-4">
            <Ionicons name="warning-outline" size={24} color="#ba1a1a" />
            <Text className="text-lg text-[#33210d] font-semibold" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
              Alertas de Stock
            </Text>
          </View>
          
          {alertasStock.map((alert, index) => (
            <View key={index} className="flex-row items-center justify-between p-3 mb-2 bg-[#ffdad6]/10 rounded-lg">
              <View className="flex-1">
                <Text className="font-medium text-[#33210d]">{alert.nombre}</Text>
                <Text className={`text-sm ${alert.critico ? 'text-[#ba1a1a]' : 'text-[#765f3d]'}`}>
                  {alert.critico ? 'Crítico' : 'Bajo'}: {alert.stock} {alert.unidad} restantes
                </Text>
              </View>
            </View>
          ))}
          
          <TouchableOpacity className="mt-4 py-3 items-center active:opacity-60">
            <Text className="text-[#725a39] font-semibold">Ver Inventario Completo</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Orders */}
        <View className="bg-white rounded-xl border border-[#d2c4ba] overflow-hidden mb-8">
          <Text className="text-lg text-[#33210d] font-semibold p-4" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
            Últimos Pedidos
          </Text>
          <View className="border-t border-[#d2c4ba]">
            {pedidos.map((pedido, index) => (
              <View key={index} className="flex-row justify-between items-center p-4 border-b border-[#d2c4ba]/50">
                <View>
                  <Text className="font-medium text-[#33210d]">{pedido.id}</Text>
                  <Text className="text-[#4e453d] text-sm">{pedido.cliente}</Text>
                  <Text className="text-[#4e453d] text-sm">{pedido.items}</Text>
                </View>
                <Text className="font-bold text-[#33210d]">${pedido.total}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}