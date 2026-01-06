import { View, Text } from 'react-native';
import { useAuthStore } from '../../store/useAuthStore';
import { Flame, Star, Coins } from 'lucide-react-native';

export const StatsBar = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <View className="flex-row justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <View className="items-center flex-1">
        <View className="flex-row items-center mb-1">
          <Flame color="#EF4444" size={20} fill="#EF4444" />
          <Text className="ml-1 font-bold text-gray-900">{user.currentStreak}</Text>
        </View>
        <Text className="text-xs text-gray-500">Day Streak</Text>
      </View>
      
      <View className="w-[1px] bg-gray-200 h-full" />
      
      <View className="items-center flex-1">
        <View className="flex-row items-center mb-1">
          <Star color="#EAB308" size={20} fill="#EAB308" />
          <Text className="ml-1 font-bold text-gray-900">{user.level}</Text>
        </View>
        <Text className="text-xs text-gray-500">Level</Text>
      </View>

      <View className="w-[1px] bg-gray-200 h-full" />

      <View className="items-center flex-1">
        <View className="flex-row items-center mb-1">
          <Coins color="#EAB308" size={20} />
          <Text className="ml-1 font-bold text-gray-900">{user.coins}</Text>
        </View>
        <Text className="text-xs text-gray-500">Coins</Text>
      </View>
    </View>
  );
};
