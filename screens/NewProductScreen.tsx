// screens/NewProductScreen.tsx - Versión CORREGIDA
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Header from '../components/Header';
import { createProduct, updateProduct } from '../services/api';
import { Producto } from '../types';

type RootStackParamList = {
  Products: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface RouteParams {
  product?: Producto;
}

export default function NewProductScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const params = route.params as RouteParams | undefined;
  const editingProduct = params?.product || null;
  
  const [form, setForm] = useState({
    nombre: editingProduct?.nombre || '',
    categoria_id: editingProduct?.categoria_id?.toString() || '',
    precio: editingProduct?.precio?.toString() || '',
    descripcion: editingProduct?.descripcion || '',
    stock: editingProduct?.stock?.toString() || '0',
  });
  const [imageUri, setImageUri] = useState<string | null>(editingProduct?.imagen || null);
  const [loading, setLoading] = useState<boolean>(false);

  const pickImage = async (): Promise<void> => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Necesitamos acceso a tu galería');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = async (): Promise<void> => {
    if (!form.nombre || !form.precio || !form.categoria_id) {
      Alert.alert('Error', 'Por favor llena todos los campos requeridos');
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      
      // ✅ CORRECCIÓN: Convertir todo a string
      data.append('nombre', form.nombre);
      data.append('precio', form.precio); // Ya es string
      data.append('stock', form.stock); // Ya es string
      data.append('categoria_id', form.categoria_id); // Ya es string
      data.append('descripcion', form.descripcion || '');
      
      // ✅ Para la imagen, solo si existe y no es URL
      if (imageUri && !imageUri.startsWith('http')) {
        const filename = imageUri.split('/').pop() || 'product.jpg';
        const type = 'image/jpeg';
        
        // ✅ Forma correcta para React Native
        data.append('imagen', {
          uri: imageUri,
          name: filename,
          type: type,
        } as any);
      }

      if (editingProduct) {
        await updateProduct(editingProduct.id, data);
        Alert.alert('Éxito', 'Producto actualizado correctamente');
      } else {
        await createProduct(data);
        Alert.alert('Éxito', 'Producto creado correctamente');
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el producto');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#fcf9f8]">
      <Header title="Café Management" showBack onBackPress={() => navigation.goBack()} />
      
      <ScrollView className="flex-1 px-4 py-6" showsVerticalScrollIndicator={false}>
        <Text className="text-3xl text-[#33210d] font-bold mb-2" style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
          {editingProduct ? 'Editar Producto' : 'Añadir Nuevo Producto'}
        </Text>
        <Text className="text-[#4e453d] mb-6">
          Ingresa los detalles del artículo para actualizar el inventario.
        </Text>

        {/* General Information */}
        <View className="bg-white rounded-xl p-6 border border-[#d2c4ba] mb-6">
          <Text className="font-semibold text-lg text-[#33210d] mb-4" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
            Información General
          </Text>
          
          <View className="mb-4">
            <Text className="text-[#4e453d] text-sm mb-1">Nombre del Producto *</Text>
            <TextInput
              className="h-12 bg-white border border-[#d2c4ba] rounded-lg px-4 text-base text-[#1b1c1c]"
              placeholder="Ej: Espresso Premium Blend"
              placeholderTextColor="#80756c"
              value={form.nombre}
              onChangeText={(text) => setForm({ ...form, nombre: text })}
            />
          </View>

          <View className="flex-row gap-4 mb-4">
            <View className="flex-1">
              <Text className="text-[#4e453d] text-sm mb-1">Categoría *</Text>
              <TextInput
                className="h-12 bg-white border border-[#d2c4ba] rounded-lg px-4 text-base text-[#1b1c1c]"
                placeholder="ID (1, 2, 3...)"
                placeholderTextColor="#80756c"
                keyboardType="numeric"
                value={form.categoria_id}
                onChangeText={(text) => setForm({ ...form, categoria_id: text })}
              />
            </View>
            <View className="flex-1">
              <Text className="text-[#4e453d] text-sm mb-1">Precio (USD) *</Text>
              <View className="flex-row items-center h-12 bg-white border border-[#d2c4ba] rounded-lg px-4">
                <Text className="text-[#4e453d] mr-2 font-bold">$</Text>
                <TextInput
                  className="flex-1 text-base text-[#1b1c1c]"
                  placeholder="0.00"
                  placeholderTextColor="#80756c"
                  keyboardType="decimal-pad"
                  value={form.precio}
                  onChangeText={(text) => setForm({ ...form, precio: text })}
                />
              </View>
            </View>
          </View>

          <View>
            <Text className="text-[#4e453d] text-sm mb-1">Descripción</Text>
            <TextInput
              className="bg-white border border-[#d2c4ba] rounded-lg p-4 text-base text-[#1b1c1c] min-h-[100px]"
              placeholder="Describe el origen, notas de sabor o ingredientes..."
              placeholderTextColor="#80756c"
              multiline
              textAlignVertical="top"
              value={form.descripcion}
              onChangeText={(text) => setForm({ ...form, descripcion: text })}
            />
          </View>
        </View>

        {/* Inventory */}
        <View className="bg-white rounded-xl p-6 border border-[#d2c4ba] mb-6">
          <Text className="font-semibold text-lg text-[#33210d] mb-4" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
            Control de Inventario
          </Text>
          
          <View>
            <Text className="text-[#4e453d] text-sm mb-1">Stock Inicial</Text>
            <View className="flex-row items-center">
              <TouchableOpacity 
                className="h-12 w-12 items-center justify-center border border-[#d2c4ba] rounded-l-lg bg-[#f6f3f2] active:opacity-60"
                onPress={() => {
                  const val = parseInt(form.stock) || 0;
                  setForm({ ...form, stock: Math.max(0, val - 1).toString() });
                }}
              >
                <Ionicons name="remove" size={20} color="#33210d" />
              </TouchableOpacity>
              <TextInput
                className="h-12 w-20 border-y border-[#d2c4ba] text-center font-bold text-[#33210d] text-lg"
                value={form.stock}
                onChangeText={(text) => setForm({ ...form, stock: text })}
                keyboardType="numeric"
              />
              <TouchableOpacity 
                className="h-12 w-12 items-center justify-center border border-[#d2c4ba] rounded-r-lg bg-[#f6f3f2] active:opacity-60"
                onPress={() => {
                  const val = parseInt(form.stock) || 0;
                  setForm({ ...form, stock: (val + 1).toString() });
                }}
              >
                <Ionicons name="add" size={20} color="#33210d" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Image Upload */}
        <View className="bg-white rounded-xl p-6 border border-[#d2c4ba] mb-6">
          <Text className="font-semibold text-lg text-[#33210d] mb-4" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
            Foto del Producto
          </Text>
          
          <TouchableOpacity 
            onPress={pickImage}
            className="rounded-xl p-8 items-center justify-center border-2 border-dashed border-[#d2c4ba] active:opacity-60"
          >
            {imageUri ? (
              <Image source={{ uri: imageUri }} className="w-full h-48 rounded-lg" resizeMode="cover" />
            ) : (
              <>
                <View className="w-16 h-16 bg-[#fbdbb0] rounded-full items-center justify-center mb-4">
                  <Ionicons name="cloud-upload-outline" size={32} color="#765f3d" />
                </View>
                <Text className="font-semibold text-[#33210d] mb-1">Cargar imagen</Text>
                <Text className="text-[#4e453d] text-sm mb-4">PNG, JPG o WebP (Máx. 5MB)</Text>
                <View className="px-4 py-2 bg-white border border-[#d2c4ba] rounded-full">
                  <Text className="text-[#33210d] font-semibold">Seleccionar archivo</Text>
                </View>
              </>
            )}
          </TouchableOpacity>
          
          {imageUri && (
            <TouchableOpacity 
              onPress={() => setImageUri(null)}
              className="mt-4 py-2 items-center active:opacity-60"
            >
              <Text className="text-[#ba1a1a]">Eliminar imagen</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Actions */}
        <View className="flex-row gap-3 mb-8">
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            className="flex-1 h-14 bg-white border border-[#d2c4ba] rounded-xl items-center justify-center active:opacity-60"
          >
            <Text className="text-[#33210d] font-semibold">Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={handleSubmit}
            disabled={loading}
            className="flex-1 h-14 bg-[#33210d] rounded-xl items-center justify-center active:opacity-80"
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="text-white font-semibold">
                {editingProduct ? 'Actualizar' : 'Guardar Producto'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}