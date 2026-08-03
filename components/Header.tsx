// components/Header.tsx
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightIcon?: boolean;
  onRightPress?: () => void;
  avatar?: string;
}

export default function Header({ 
  title, 
  showBack = false, 
  onBackPress, 
  rightIcon = true,
  onRightPress,
  avatar = 'https://i.pravatar.cc/100?img=1'
}: HeaderProps) {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View className="flex-row justify-between items-center px-4 h-16 bg-background border-b border-outline-variant/20">
      <View className="flex-row items-center gap-3">
        {showBack && (
          <TouchableOpacity 
            onPress={handleBack} 
            className="p-2 -ml-2 active:opacity-60"
          >
            <Ionicons name="arrow-back" size={24} color="#33210d" />
          </TouchableOpacity>
        )}
        <View className="w-10 h-10 rounded-full bg-secondary-container overflow-hidden">
          <Image 
            source={{ uri: avatar }}
            className="w-full h-full"
          />
        </View>
        <Text className="text-[22px] font-bold text-primary" style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
          {title}
        </Text>
      </View>
      {rightIcon && (
        <TouchableOpacity 
          onPress={onRightPress}
          className="w-10 h-10 items-center justify-center active:opacity-60"
        >
          <Ionicons name="notifications-outline" size={24} color="#33210d" />
        </TouchableOpacity>
      )}
    </View>
  );
}