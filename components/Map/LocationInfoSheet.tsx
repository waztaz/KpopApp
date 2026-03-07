import { openTrackedLink } from '@/lib/tracking';
import { Location } from '@/lib/types';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { X } from 'lucide-react-native';
import React, { useEffect, useMemo, useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import { FeaturedPartnerCard } from '../ui/FeaturedPartnerCard';

interface LocationInfoSheetProps {
    location: Location | null;
    onClose: () => void;
}

export function LocationInfoSheet({ location, onClose }: LocationInfoSheetProps) {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const snapPoints = useMemo(() => ['40%', '60%', '90%'], []);

    useEffect(() => {
        if (location) {
            bottomSheetRef.current?.snapToIndex(1);
        }
    }, [location]);

    if (!location) return null;

    return (
        <BottomSheet
            ref={bottomSheetRef}
            index={1}
            snapPoints={snapPoints}
            enablePanDownToClose
            onClose={onClose}
            handleIndicatorStyle={{ backgroundColor: '#ccc' }}
            backgroundStyle={{ backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24 }}
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 10 }}
        >
            <BottomSheetScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
                <View className="flex-row justify-between items-start mb-4">
                    <View className="flex-1 mr-4">
                        <Text className="text-xl font-headline font-bold text-foreground">{location.name}</Text>
                        <Text className="text-sm text-muted-foreground font-body">{location.address}</Text>
                    </View>
                    <Pressable onPress={() => bottomSheetRef.current?.close()} className="p-2 -mr-2 -mt-2 bg-muted rounded-full">
                        <X size={20} color="#6b7280" />
                    </Pressable>
                </View>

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
                    <Link href={`/posts/${location.postId}?type=article`} asChild>
                        <Pressable className="bg-primary py-3 rounded-lg items-center active:opacity-90 mb-4">
                            <Text className="text-primary-foreground font-semibold">View Post / Guide</Text>
                        </Pressable>
                    </Link>
                )}

                {location.actionLinks && location.actionLinks.length > 0 && (
                    <View className="gap-2">
                        {location.actionLinks.map((link, index) => {
                            if (link.type === 'partner' || link.type === 'reservation') {
                                return (
                                    <FeaturedPartnerCard
                                        key={index}
                                        title={link.title}
                                        onPress={() => openTrackedLink(link.url, 'map_pin', 'location_info_sheet')}
                                        badgeText={link.type === 'reservation' ? 'BOOK NOW' : 'SPECIAL OFFER'}
                                    />
                                );
                            }
                            return (
                                <Pressable
                                    key={index}
                                    onPress={() => openTrackedLink(link.url, 'map_pin', 'location_info_sheet')}
                                    className="bg-secondary border border-border py-3 rounded-lg flex-row justify-center items-center active:opacity-90"
                                >
                                    <Text className="text-secondary-foreground font-semibold">
                                        {link.title}
                                    </Text>
                                </Pressable>
                            );
                        })}
                    </View>
                )}
            </BottomSheetScrollView>
        </BottomSheet>
    );
}
