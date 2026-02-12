import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'pharmacy', label: 'Pharmacy' },
    { id: 'market', label: 'K-Pop Holy Lands' },
    { id: 'food', label: 'Food/Cafe' },
    { id: 'dermatology', label: 'Dermatology' },
];

export function LocationFilter({ selected, onSelect }: { selected: string, onSelect: (id: string) => void }) {
    return (
        <View className="absolute top-12 left-0 right-0 z-10">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
                {CATEGORIES.map((cat) => (
                    <TouchableOpacity
                        key={cat.id}
                        onPress={() => onSelect(cat.id)}
                        className={`mr-3 px-4 py-2 rounded-full border ${selected === cat.id
                                ? 'bg-primary border-primary'
                                : 'bg-white border-gray-200 shadow-sm'
                            }`}
                    >
                        <Text
                            className={`font-ptsans ${selected === cat.id ? 'text-white font-bold' : 'text-gray-600'
                                }`}
                        >
                            {cat.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}
