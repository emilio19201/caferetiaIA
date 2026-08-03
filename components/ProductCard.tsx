// components/ProductCard.tsx
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Producto } from '../types';

interface ProductCardProps {
  product: Producto;
  onEdit: (product: Producto) => void;
  onDelete: (id: number) => void;
}

export default function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const stockPercentage = Math.min((product.stock / 50) * 100, 100);
  const isLowStock = product.stock < 10;

  return (
    <View className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant shadow-sm mb-4">
      <View className="relative h-48 w-full rounded-xl overflow-hidden mb-4">
        <Image 
          source={{ uri: product.imagen || 'https://via.placeholder.com/300x200/725a39/ffffff?text=Café' }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute top-2 right-2 px-2 py-1 bg-white/90 rounded-lg">
          <Text className="text-primary font-bold text-sm">${product.precio}</Text>
        </View>
        {isLowStock && (
          <View className="absolute top-2 left-2 px-2 py-1 bg-error/90 rounded-lg">
            <Text className="text-white font-bold text-[10px] uppercase tracking-wider">
              Bajo Stock
            </Text>
          </View>
        )}
      </View>

      <View className="mb-2">
        <Text className="text-primary text-lg font-semibold" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
          {product.nombre}
        </Text>
        <Text className="text-on-surface-variant text-sm">
          {product.categoria?.nombre || 'Sin categoría'}
        </Text>
      </View>

      <View className="mt-auto">
        <View className="flex-row justify-between mb-1">
          <Text className="text-on-surface-variant text-sm">Stock</Text>
          <Text className={`font-bold ${isLowStock ? 'text-error' : 'text-primary'}`}>
            {product.stock} unidades
          </Text>
        </View>
        <View className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
          <View 
            className={`h-full rounded-full ${isLowStock ? 'bg-error' : 'bg-secondary'}`} 
            style={{ width: `${stockPercentage}%` }}
          />
        </View>
      </View>

      <View className="flex-row justify-end gap-2 mt-4 pt-4 border-t border-outline-variant">
        <TouchableOpacity 
          onPress={() => onEdit(product)}
          className="p-2 bg-secondary-container/20 rounded-lg active:opacity-60"
        >
          <Ionicons name="create-outline" size={20} color="#33210d" />
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => onDelete(product.id)}
          className="p-2 bg-error-container/10 rounded-lg active:opacity-60"
        >
          <Ionicons name="trash-outline" size={20} color="#ba1a1a" />
        </TouchableOpacity>
      </View>
    </View>
  );
}