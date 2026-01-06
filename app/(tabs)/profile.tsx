import { View, Text, TouchableOpacity } from 'react-native';
import { auth } from '../../src/lib/firebase';
import { signOut } from 'firebase/auth';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function ProfileScreen() {
  const { setUser } = useAuthStore();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold mb-4">Profile</Text>
      <TouchableOpacity
        onPress={handleLogout}
        className="bg-red-500 px-6 py-3 rounded-xl"
      >
        <Text className="text-white font-bold">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}
