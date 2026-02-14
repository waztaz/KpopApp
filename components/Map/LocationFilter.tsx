import { LocationCategory } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
    Coffee,
    HeartPulse,
    Landmark,
    ShoppingBag,
    Sparkles,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';

const categoryDetails: Record<
    LocationCategory,
    { icon: typeof HeartPulse; color: string; bgColor: string }
> = {
    'Pharmacy': { icon: HeartPulse, color: '#ef4444', bgColor: 'bg-red-50' },
    'K-Pop Holy Lands': { icon: Landmark, color: '#3b82f6', bgColor: 'bg-blue-50' },
    'K-Pop Haul': { icon: ShoppingBag, color: '#22c55e', bgColor: 'bg-green-50' },
    'Food/Cafe': { icon: Coffee, color: '#eab308', bgColor: 'bg-yellow-50' },
    'Dermatology': { icon: Sparkles, color: '#a855f7', bgColor: 'bg-purple-50' },
};

interface LocationFilterProps {
    selectedCategories: LocationCategory[];
    onCategoryChange: (category: LocationCategory) => void;
}

export function LocationFilter({
    selectedCategories,
    onCategoryChange,
}: LocationFilterProps) {
    return (
        <View className="absolute top-14 left-0 right-0 z-10">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
            >
                {Object.keys(categoryDetails).map((category) => {
                    const cat = category as LocationCategory;
                    const { icon: Icon, color, bgColor } = categoryDetails[cat];
                    const isSelected = selectedCategories.includes(cat);

                    return (
                        <Pressable
                            key={cat}
                            onPress={() => onCategoryChange(cat)}
                            className={cn(
                                "flex-row items-center px-4 py-2 rounded-full border shadow-sm",
                                isSelected ? "bg-white border-primary" : "bg-white border-border"
                            )}
                        >
                            <Icon size={16} color={isSelected ? color : "#6b7280"} />
                            <Text className={cn(
                                "ml-2 text-sm font-medium",
                                isSelected ? "text-foreground" : "text-muted-foreground"
                            )}>
                                {cat}
                            </Text>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
}
