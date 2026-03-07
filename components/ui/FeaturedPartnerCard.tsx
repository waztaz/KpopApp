import { ArrowUpRight, Sparkles } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';

interface FeaturedPartnerCardProps {
    title: string;
    onPress: () => void;
    pulseColor?: string;
    badgeText?: string;
    containerClassName?: string;
}

export function FeaturedPartnerCard({
    title,
    onPress,
    pulseColor = 'rgba(225, 29, 72, 0.15)', // Default rose / primary color
    badgeText = 'SPONSORED',
    containerClassName = '',
}: FeaturedPartnerCardProps) {
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.03,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [pulseAnim]);

    return (
        <Pressable onPress={onPress} className={containerClassName}>
            <Animated.View
                style={{ transform: [{ scale: pulseAnim }], backgroundColor: pulseColor }}
                className="absolute inset-0 rounded-2xl"
            />
            {/* The actual Glassmorphic Card */}
            <View className="relative bg-white/95 border border-primary/20 p-4 rounded-xl flex-row items-center justify-between overflow-hidden">
                <View className="flex-1 pr-4">
                    <View className="flex-row items-center mb-1">
                        <Sparkles size={12} color="#E11D48" />
                        <Text className="text-[10px] font-bold text-primary tracking-wider ml-1 uppercase">{badgeText}</Text>
                    </View>
                    <Text className="font-headline font-bold text-gray-900 text-base">{title}</Text>
                </View>

                {/* Call To Action Icon Bubble */}
                <View className="bg-primary w-10 h-10 rounded-full items-center justify-center shadow-sm">
                    <ArrowUpRight size={20} color="white" />
                </View>
            </View>
        </Pressable>
    );
}
