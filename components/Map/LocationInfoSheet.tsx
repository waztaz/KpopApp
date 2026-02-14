import { Location } from '@/lib/types';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { X } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';

interface LocationInfoSheetProps {
    location: Location | null;
    onClose: () => void;
}

export function LocationInfoSheet({ location, onClose }: LocationInfoSheetProps) {
    if (!location) return null;

    return (
        <View className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl shadow-lg border-t border-border p-4 pb-10 max-h-[60%]">
            <View className="flex-row justify-between items-start mb-4">
                <View className="flex-1 mr-4">
                    <Text className="text-xl font-headline font-bold text-foreground">{location.name}</Text>
                    <Text className="text-sm text-muted-foreground font-body">{location.address}</Text>
                </View>
                <Pressable onPress={onClose} className="p-2 -mr-2 -mt-2 bg-muted rounded-full">
                    <X size={20} color="#6b7280" />
                </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View className="h-48 w-full rounded-xl overflow-hidden bg-muted mb-4">
                    <Image
                        source={{ uri: location.image.url }}
                        style={{ width: '100%', height: '100%' }}
                        contentFit="cover"
                        transition={200}
                    />
                </View>

                <View className="flex-row mb-4">
                    <View className="bg-secondary px-3 py-1 rounded-full">
                        <Text className="text-xs font-semibold text-secondary-foreground">{location.category}</Text>
                    </View>
                </View>

                {location.cosmeticPrices && location.cosmeticPrices.length > 0 && (
                    <View className="mb-4">
                        <Text className="font-headline font-semibold mb-2">Cosmetic Prices</Text>
                        <View className="border border-border rounded-lg overflow-hidden">
                            {location.cosmeticPrices.map((item, index) => (
                                <View
                                    key={index}
                                    className={`flex-row justify-between p-3 ${index !== location.cosmeticPrices!.length - 1 ? 'border-b border-border' : ''}`}
                                >
                                    <Text className="font-body text-sm flex-1 mr-4">{item.item}</Text>
                                    <Text className="font-body font-semibold text-sm">₩{item.price.toLocaleString()}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {location.postId && (
                    <Link href={`/posts/${location.postId}`} asChild>
                        <Pressable className="bg-primary py-3 rounded-lg items-center active:opacity-90">
                            <Text className="text-primary-foreground font-semibold">View Details & Reviews</Text>
                        </Pressable>
                    </Link>
                )}
            </ScrollView>
        </View>
    );
}
