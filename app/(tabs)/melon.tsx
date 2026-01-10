import { MelonTicker } from '../../components/MelonTicker';
import { IconSymbol } from '../../components/ui/icon-symbol';
import { Colors } from '../../constants/Colors';
import { Circle, MOCK_CIRCLES } from '../../constants/MockData';
import { useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function CircleCard({ circle, onPress }: { circle: Circle; onPress: () => void }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: circle.imageUrl }} style={styles.cardImage} />
            <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{circle.name}</Text>
                    <View style={styles.badgeContainer}>
                        <Text style={styles.badgeText}>{circle.category}</Text>
                    </View>
                </View>
                <Text style={styles.activeUsers}>🟢 {circle.activeUsers} currently eating melon</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color="#666" />
        </TouchableOpacity>
    );
}

export default function MelonScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Melon Patch 🍉</Text>
                <Text style={styles.headerSubtitle}>Join a Circle, Spill the Tea</Text>
            </View>

            <MelonTicker message="🚨 NCT WISH Surprise Fan-sign Tickets dropping in 10 minutes at Hall A! •• Lost & Found: Signed photocard found near food court ••" />

            <FlatList
                data={MOCK_CIRCLES}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <CircleCard
                        circle={item}
                        onPress={() => router.push({ pathname: '/chat/[id]', params: { id: item.id } })}
                    />
                )}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    header: {
        padding: 20,
        backgroundColor: Colors.dark.background,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.dark.text,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#888',
        marginTop: 4,
    },
    listContent: {
        padding: 20,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
    },
    cardImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },
    cardContent: {
        flex: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.dark.text,
    },
    badgeContainer: {
        backgroundColor: 'rgba(255, 0, 127, 0.2)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    badgeText: {
        color: Colors.dark.primary,
        fontSize: 10,
        fontWeight: 'bold',
    },
    activeUsers: {
        fontSize: 12,
        color: '#666',
    },
});
