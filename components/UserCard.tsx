// components/UserCard.tsx
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Usuario } from '../types';

interface UserCardProps {
  user: Usuario;
  onEdit?: (user: Usuario) => void;
  onDelete: (id: number) => void;
  onReactivate?: (id: number) => void;
}

const rolIcon: Record<string, keyof typeof Ionicons.glyphMap> = {
  admin: 'shield-checkmark',
  barista: 'cafe',
  mesero: 'restaurant',
  cliente: 'person',
};

const rolColor: Record<string, string> = {
  admin: 'text-secondary',
  barista: 'text-secondary',
  mesero: 'text-secondary',
  cliente: 'text-secondary',
};

export default function UserCard({ user, onEdit, onDelete, onReactivate }: UserCardProps) {
  const isActive = user.activo !== false;

  const handleAction = () => {
    if (!isActive && onReactivate) {
      onReactivate(user.id);
    } else if (onEdit) {
      onEdit(user);
    }
  };

  return (
    <View className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 mb-4">
      <View className="flex-row justify-between items-start">
        <View className="flex-row gap-4 items-center flex-1">
          <View className="w-14 h-14 rounded-2xl overflow-hidden bg-secondary-container">
            <Image 
              source={{ uri: user.imagen || 'https://i.pravatar.cc/100' }}
              className="w-full h-full"
            />
          </View>
          <View className="flex-1">
            <Text className="text-primary text-lg font-semibold" style={{ fontFamily: 'WorkSans_600SemiBold' }}>
              {user.nombre}
            </Text>
            <Text className="text-on-surface-variant text-sm" numberOfLines={1}>
              {user.correo}
            </Text>
          </View>
        </View>
        <TouchableOpacity className="p-2 active:opacity-60">
          <Ionicons name="ellipsis-vertical" size={20} color="#4e453d" />
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center justify-between mt-2">
        <View className="flex-row items-center gap-2">
          <Ionicons name={rolIcon[user.rol] || 'person'} size={18} color="#725a39" />
          <Text className={`font-semibold ${rolColor[user.rol] || 'text-secondary'}`}>
            {user.rol.charAt(0).toUpperCase() + user.rol.slice(1)}
          </Text>
        </View>
        <View className={`px-3 py-1 rounded-full ${isActive ? 'bg-green-100' : 'bg-red-100'}`}>
          <Text className={`text-xs font-semibold ${isActive ? 'text-green-700' : 'text-red-700'}`}>
            {isActive ? 'Activo' : 'Inactivo'}
          </Text>
        </View>
      </View>

      <View className="border-t border-outline-variant/20 pt-4 flex-row gap-2">
        <TouchableOpacity 
          onPress={handleAction}
          className="flex-1 py-2 bg-surface-container-low rounded-lg active:opacity-60"
        >
          <Text className="text-primary font-label-sm text-center">
            {isActive ? 'Editar' : 'Reactivar'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => onDelete(user.id)}
          className="px-3 py-2 bg-error-container/10 rounded-lg active:opacity-60"
        >
          <Ionicons name="trash-outline" size={20} color="#ba1a1a" />
        </TouchableOpacity>
      </View>
    </View>
  );
}