import { IconSymbol } from '../../components/ui/icon-symbol';
import { Colors } from '../../constants/Colors';
import { MOCK_CIRCLES, MOCK_MESSAGES } from '../../constants/MockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatRoomScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const circle = MOCK_CIRCLES.find((c) => c.id === id);

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <IconSymbol name="chevron.left" size={24} color={Colors.dark.text} onPress={() => router.back()} />
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>{circle?.name || 'Chat Room'}</Text>
                    <Text style={styles.headerSubtitle}>{circle?.activeUsers} online</Text>
                </View>
                <IconSymbol name="ellipsis" size={24} color={Colors.dark.text} />
            </View>

            {/* Messages */}
            <FlatList
                data={MOCK_MESSAGES}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.messageRow, item.role === 'user' ? styles.myMessageRow : styles.otherMessageRow]}>
                        {item.role !== 'user' && <Image source={{ uri: item.avatar }} style={styles.avatar} />}
                        <View style={[styles.bubble, item.role === 'admin' ? styles.adminBubble : styles.userBubble]}>
                            {item.role === 'admin' && <Text style={styles.roleLabel}>ADMIN</Text>}
                            <Text style={styles.messageUser}>{item.user}</Text>
                            <Text style={styles.messageText}>{item.content}</Text>
                            <Text style={styles.timestamp}>{item.timestamp}</Text>
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.chatContent}
            />

            {/* Input */}
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Say something..."
                        placeholderTextColor="#666"
                    />
                    <View style={styles.sendButton}>
                        <IconSymbol name="paperplane.fill" size={20} color="#000" />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    headerInfo: {
        flex: 1,
        marginLeft: 16,
    },
    headerTitle: {
        color: Colors.dark.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: Colors.dark.secondary,
        fontSize: 12,
    },
    chatContent: {
        padding: 16,
    },
    messageRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    myMessageRow: {
        justifyContent: 'flex-end',
    },
    otherMessageRow: {
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 8,
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
        backgroundColor: '#222',
    },
    adminBubble: {
        backgroundColor: 'rgba(255, 0, 127, 0.15)', // Tinted Red
        borderWidth: 1,
        borderColor: Colors.dark.primary,
    },
    userBubble: {
        backgroundColor: '#333',
    },
    roleLabel: {
        color: Colors.dark.primary,
        fontSize: 10,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    messageUser: {
        color: '#888',
        fontSize: 10,
        marginBottom: 2,
    },
    messageText: {
        color: '#EEE',
        fontSize: 14,
    },
    timestamp: {
        color: '#555',
        fontSize: 10,
        textAlign: 'right',
        marginTop: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderTopWidth: 1,
        borderTopColor: '#333',
        backgroundColor: '#111',
    },
    input: {
        flex: 1,
        backgroundColor: '#222',
        color: '#FFF',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginRight: 10,
    },
    sendButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.dark.secondary, // Acid Green
        justifyContent: 'center',
        alignItems: 'center',
    },
});
