// screens/ProductsScreen.tsx
import { View, Text, ScrollView, TextInput, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';
import { Producto } from '../types';

type RootStackParamList = {
  NewProduct: { product?: Producto } | undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'NewProduct'>;

const categories: string[] = ['Todos', 'Café en Grano', 'Bollería', 'Bebidas Frías', 'Accesorios'];

export default function ProductsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [products, setProducts] = useState<Producto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (): Promise<void> => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
      // Datos de ejemplo para pruebas
      setProducts([
        { 
          id: 1, 
          nombre: 'Ethiopia Yirgacheffe', 
          precio: 24.50, 
          stock: 12, 
          categoria: { id: 1, nombre: 'Café en Grano' }, 
          categoria_id: 1,
          activo: true,
          imagen: 'https://via.placeholder.com/300x200/725a39/ffffff?text=Yirgacheffe'
        },
        { 
          id: 2, 
          nombre: 'Matcha Latte', 
          precio: 5.20, 
          stock: 999, 
          categoria: { id: 2, nombre: 'Bebidas Calientes' }, 
          categoria_id: 2,
          activo: true,
          imagen: 'https://via.placeholder.com/300x200/725a39/ffffff?text=Matcha'
        },
        { 
          id: 3, 
          nombre: 'Croissant de Mantequilla', 
          precio: 3.75, 
          stock: 4, 
          categoria: { id: 3, nombre: 'Bollería Artesanal' }, 
          categoria_id: 3,
          activo: true,
          imagen: 'https://via.placeholder.com/300x200/725a39/ffffff?text=Croissant'
        },
        { 
          id: 4, 
          nombre: 'Cold Brew Signature', 
          precio: 6.50, 
          stock: 45, 
          categoria: { id: 4, nombre: 'Bebidas Frías' }, 
          categoria_id: 4,
          activo: true,
          imagen: 'https://via.placeholder.com/300x200/725a39/ffffff?text=Cold+Brew'
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(async (): Promise<void> => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  }, []);

  const handleEdit = (product: Producto): void => {
    navigation.navigate('NewProduct', { product });
  };

  const handleDelete = (productId: number): void => {
    console.log('Delete product:', productId);
  };

  const filteredProducts = products.filter((product: Producto) => {
    const matchSearch = product.nombre.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === 'Todos' || product.categoria?.nombre === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <View className="flex-1 bg-[#fcf9f8]">
      <Header title="Café Management" />
      
      <View className="px-4 mt-4">
        {/* Search */}
        <View className="flex-row items-center bg-[#f6f3f2] rounded-xl px-4 mb-4">
          <Ionicons name="search-outline" size={20} color="#80756c" />
          <TextInput
            className="flex-1 h-14 px-3 text-base text-[#1b1c1c]"
            placeholder="Buscar productos, categorías o SKU..."
            placeholderTextColor="#80756c"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          <View className="flex-row gap-2">
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full active:opacity-60 ${
                  selectedCategory === cat 
                    ? 'bg-[#33210d]' 
                    : 'bg-[#eae7e7]'
                }`}
              >
                <Text className={selectedCategory === cat ? 'text-white' : 'text-[#4e453d]'}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Products Grid */}
      <ScrollView 
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#33210d" />
        }
      >
        <View className="flex-row flex-wrap gap-4 pb-24">
          {filteredProducts.map((product) => (
            <View key={product.id} className="w-[calc(50%-8px)]">
              <ProductCard
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </View>
          ))}
        </View>
        {filteredProducts.length === 0 && (
          <View className="items-center py-8">
            <Text className="text-[#4e453d]">No se encontraron productos</Text>
          </View>
        )}
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity 
        onPress={() => navigation.navigate('NewProduct')}
        className="absolute bottom-28 right-6 w-16 h-16 bg-[#33210d] rounded-2xl items-center justify-center shadow-lg active:opacity-80"
      >
        <Ionicons name="add" size={32} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}