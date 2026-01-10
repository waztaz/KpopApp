import { Colors } from '../constants/Colors';
import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, Text, View } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

export function MelonTicker({ message }: { message: string }) {
    const translateX = useRef(new Animated.Value(SCREEN_WIDTH)).current;

    useEffect(() => {
        const animate = () => {
            translateX.setValue(SCREEN_WIDTH);
            Animated.timing(translateX, {
                toValue: -SCREEN_WIDTH * 2, // Scroll completely off screen
                duration: 8000, // Speed
                easing: Easing.linear,
                useNativeDriver: true,
            }).start(() => animate());
        };

        animate();
    }, [translateX]);

    return (
        <View style={styles.container}>
            <View style={styles.labelContainer}>
                <Text style={styles.labelText}>BREAKING</Text>
            </View>
            <View style={styles.tickerContainer}>
                <Animated.Text
                    style={[styles.tickerText, { transform: [{ translateX }] }]}
                    numberOfLines={1}
                >
                    {message}
                </Animated.Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: Colors.dark.tint, // Acid Green
        height: 32,
        alignItems: 'center',
        overflow: 'hidden',
    },
    labelContainer: {
        backgroundColor: Colors.dark.primary, // Neon Pink
        height: '100%',
        paddingHorizontal: 8,
        justifyContent: 'center',
        zIndex: 10,
    },
    labelText: {
        color: '#FFF',
        fontWeight: '900',
        fontSize: 10,
        fontStyle: 'italic',
    },
    tickerContainer: {
        flex: 1,
        overflow: 'hidden',
        height: '100%',
        justifyContent: 'center',
    },
    tickerText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 12,
        width: SCREEN_WIDTH * 2, // Ensure enough width
    },
});
