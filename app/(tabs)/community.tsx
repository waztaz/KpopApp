import { useAuth } from '@/components/auth/AuthContext';
import LoginScreen from '@/components/auth/LoginScreen';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection } from '@/lib/firebase/useCollection';
import { UserPost } from '@/lib/types';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Temporary reuse of PostCard, we might want a specific UserPostCard later
function UserPostItem({ post }: { post: UserPost }) {
    const router = useRouter();
    return (
        <TouchableOpacity
            onPress={() => router.push({ pathname: '/posts/[id]', params: { id: post.id, type: 'post' } })}
            className="mb-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm"
        >
            <Text className="font-headline font-semibold text-lg mb-2">{post.title}</Text>
            <Text className="font-body text-gray-600 mb-2" numberOfLines={3}>{post.content}</Text>
            <View className="flex-row justify-between items-center mt-2">
                <Text className="text-xs text-gray-400">By {post.author}</Text>
                {/* <Text className="text-xs text-primary">Read More</Text> */}
            </View>
        </TouchableOpacity>
    );
}

export default function CommunityScreen() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [showLogin, setShowLogin] = useState(false);

    // Fetch user posts
    const { data: posts, loading: postsLoading } = useCollection<UserPost>('user-posts', (ref) => ref.orderBy('createdAt', 'desc'));

    const handleCreatePost = () => {
        if (!user) {
            setShowLogin(true);
        } else {
            router.push('/create-post');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="px-4 py-4 flex-row justify-between items-center border-b border-gray-100 bg-white">
                <View>
                    <Text className="text-2xl font-headline font-bold text-foreground">Community</Text>
                    <Text className="text-sm text-muted-foreground">Join the conversation</Text>
                </View>
                <TouchableOpacity
                    onPress={handleCreatePost}
                    className="bg-primary w-10 h-10 rounded-full items-center justify-center shadow-sm"
                >
                    <Plus size={24} color="white" />
                </TouchableOpacity>
            </View>

            {postsLoading ? (
                <View className="p-4 space-y-4">
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-32 w-full" />
                </View>
            ) : (
                <FlatList
                    data={posts}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <UserPostItem post={item} />}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="items-center py-10">
                            <Text className="text-gray-500">No posts yet. Be the first!</Text>
                        </View>
                    }
                />
            )}

            <Modal visible={showLogin} animationType="slide" presentationStyle="pageSheet">
                <LoginScreen onClose={() => setShowLogin(false)} />
            </Modal>
        </SafeAreaView>
    );
}
