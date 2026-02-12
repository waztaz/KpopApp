import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewsFeedScreen() {
  useEffect(() => {
    console.log('NewsFeedScreen mounted');
    // You can inspect if styles are working by checking if elements have correct layout in dev tools
    // or by checking if this log appears which confirms the component is rendering
  }, []);
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-3 border-b border-gray-100 flex-row justify-between items-center">
        <Text className="font-poppins-bold text-2xl text-primary">K-News</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Mock News Item */}
        <View className="mb-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <View className="h-48 bg-gray-200 justify-center items-center">
            <Text className="text-gray-400 font-ptsans">Image Placeholder</Text>
          </View>
          <View className="p-4">
            <Text className="font-poppins-bold text-lg mb-1">New K-Pop Group Debut Announced</Text>
            <Text className="font-ptsans text-gray-500 text-sm mb-2">2 hours ago • Breaking News</Text>
            <Text className="font-ptsans text-gray-700 leading-5">
              A highly anticipated new girl group is set to debut next month...
            </Text>
          </View>
        </View>

        <View className="mb-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <View className="h-48 bg-gray-200 justify-center items-center">
            <Text className="text-gray-400 font-ptsans">Image Placeholder</Text>
          </View>
          <View className="p-4">
            <Text className="font-poppins-bold text-lg mb-1">Top 10 K-Beauty Products of 2025</Text>
            <Text className="font-ptsans text-gray-500 text-sm mb-2">5 hours ago • Trends</Text>
            <Text className="font-ptsans text-gray-700 leading-5">
              Discover the skincare routiune that is taking over Seoul...
            </Text>
          </View>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
