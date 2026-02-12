import { Text, View } from 'react-native';

export function TrendCard({ title, rank, description }: { title: string, rank: number, description: string }) {
    return (
        <View className="flex-row mb-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 items-center">
            <View className="w-12 h-12 bg-primary/10 rounded-full justify-center items-center mr-4">
                <Text className="text-primary font-poppins-bold text-xl">#{rank}</Text>
            </View>
            <View className="flex-1">
                <Text className="font-poppins-bold text-lg mb-1">{title}</Text>
                <Text className="font-ptsans text-gray-500 text-sm">{description}</Text>
            </View>
        </View>
    );
}
