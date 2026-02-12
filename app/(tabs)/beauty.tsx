import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendCard } from '../../components/Beauty/TrendCard';

export default function BeautyScreen() {
    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="px-4 py-3 border-b border-gray-100">
                <Text className="font-poppins-bold text-2xl text-primary">K-Beauty Trends</Text>
            </View>
            <ScrollView className="flex-1 p-4">
                <Text className="font-poppins-bold text-lg mb-4 text-gray-800">Top 5 This Week</Text>

                <TrendCard
                    rank={1}
                    title="Glass Skin Serum"
                    description="The viral serum everyone is talking about for that dewy look."
                />
                <TrendCard
                    rank={2}
                    title="Cica Soothing Cream"
                    description="Calms redness instantly. A must-have for sensitive skin."
                />
                <TrendCard
                    rank={3}
                    title="Water Tint Lip"
                    description="Long-lasting natural color that doesn't smudge."
                />
            </ScrollView>
        </SafeAreaView>
    );
}
