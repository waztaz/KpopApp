import { useAuth } from '@/components/auth/AuthContext';
import { FeaturedPartnerCard } from '@/components/ui/FeaturedPartnerCard';
import { db } from '@/config/firebaseConfig';
import { useCollection } from '@/lib/firebase/useCollection';
import { openTrackedLink } from '@/lib/tracking';
import { Article, Comment, UserPost } from '@/lib/types';
import firestore from '@react-native-firebase/firestore';
import { formatDistanceToNow } from 'date-fns';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Send } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PostDetailScreen() {
    const { id, type } = useLocalSearchParams<{ id: string, type?: 'article' | 'post' }>();
    const [post, setPost] = useState<UserPost | Article | null>(null);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState('');
    const { user } = useAuth();
    const router = useRouter();

    const collectionName = type === 'article' ? 'articles' : 'user-posts';

    // Fetch Post/Article
    useEffect(() => {
        if (!id) return;
        const fetchPost = async () => {
            try {
                const docRef = db.collection(collectionName).doc(id);
                const docSnap = await docRef.get();
                if (docSnap.exists()) {
                    setPost({ id: docSnap.id, ...docSnap.data() } as any);
                } else {
                    // Handle seed data fallback for articles if needed, 
                    // or just show "not found"
                    // For now, let's assume if it's not in DB, it might be seed data passed via params? 
                    // No, params are string.
                    // We'll handle seed data fallback in the list view, but detail view relies on ID.
                    // If ID starts with 'seed-', we might need to look it up in local data.
                    if (id.startsWith('seed-')) {
                        const { seedArticles } = require('@/lib/articles-seed-data');
                        const seedData = seedArticles.find((a: Article) => a.id === id);
                        if (seedData) setPost(seedData);
                    }
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id, collectionName]);

    // Determine comments path based on parent collection
    const commentsPath = `${collectionName}/${id}/comments`;

    // Fetch Comments
    const { data: comments, loading: commentsLoading } = useCollection<Comment>(
        commentsPath,
        (ref) => ref.orderBy('createdAt', 'desc')
    );

    const handleSendComment = async () => {
        if (!commentText.trim()) return;
        if (!user) {
            Alert.alert('Login Required', 'Please login to leave a comment.');
            return;
        }

        try {
            await db.collection(commentsPath).add({
                userId: user.uid,
                author: user.displayName || user.email?.split('@')[0] || 'Anonymous',
                text: commentText.trim(),
                createdAt: firestore.FieldValue.serverTimestamp(),
            });
            setCommentText('');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    if (loading) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center bg-white">
                <ActivityIndicator size="large" color="#E11D48" />
            </SafeAreaView>
        );
    }

    if (!post) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center bg-white">
                <Text>Post not found</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4">
                    <Text className="text-primary">Go Back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const isArticle = (p: any): p is Article => 'category' in p;

    // Helper to get title/content string (handling translated content if it's an article)
    const getTitle = () => isArticle(post) ? (typeof post.title === 'string' ? post.title : post.title.en) : post.title;
    const getContent = () => isArticle(post) ? (typeof post.content === 'string' ? post.content : post.content.en) : post.content;
    const getImage = () => isArticle(post) ? post.image?.url : undefined;

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />
            <View className="flex-row items-center px-4 py-3 border-b border-gray-100">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <ChevronLeft size={28} color="black" />
                </TouchableOpacity>
                <Text className="font-headline font-bold text-lg flex-1 text-center pr-8" numberOfLines={1}>
                    {type === 'article' ? 'Article' : 'Community Post'}
                </Text>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <ScrollView className="flex-1">
                    {getImage() && (
                        <Image source={{ uri: getImage() }} style={{ width: '100%', height: 250 }} contentFit="cover" />
                    )}
                    <View className="p-4">
                        <Text className="text-2xl font-headline font-bold text-gray-900 mb-2">{getTitle()}</Text>

                        <View className="flex-row items-center mb-6">
                            <View className="bg-gray-200 px-2 py-1 rounded-md mr-2">
                                <Text className="text-xs text-gray-600">
                                    {isArticle(post) ? post.category : 'Community'}
                                </Text>
                            </View>
                            <Text className="text-gray-500 text-sm">
                                {post.createdAt && typeof post.createdAt.toDate === 'function'
                                    ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true })
                                    : 'Recently'}
                            </Text>
                            {!isArticle(post) && (
                                <Text className="text-gray-500 text-sm ml-2">• by {post.author}</Text>
                            )}
                        </View>

                        <Text className="font-body text-base text-gray-800 leading-6 mb-8">
                            {getContent()}
                        </Text>

                        {isArticle(post) && post.partnerLinks && post.partnerLinks.length > 0 && (
                            <View className="mb-8 mt-2 pt-6 border-t border-gray-100">
                                <Text className="font-headline font-bold text-lg mb-4">Partner Offers</Text>
                                {post.partnerLinks.map((link, idx) => (
                                    <FeaturedPartnerCard
                                        key={idx}
                                        title={link.title}
                                        onPress={() => openTrackedLink(link.url, 'post', 'partner_offers')}
                                        badgeText={link.type === 'booking' ? 'BOOK NOW' : 'SPECIAL OFFER'}
                                        containerClassName="mb-3"
                                    />
                                ))}
                            </View>
                        )}

                        {isArticle(post) && post.mapLocations && post.mapLocations.length > 0 && (
                            <View className="mb-8">
                                <TouchableOpacity
                                    onPress={() => router.push('/map')}
                                    className="bg-gray-900 p-4 rounded-xl flex-row items-center justify-center"
                                >
                                    <Text className="font-semibold text-white ml-2">Open Locations in Map</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        <Text className="font-headline font-bold text-lg mb-4">Comments</Text>
                        {comments.map((comment) => (
                            <View key={comment.id} className="mb-4 bg-gray-50 p-3 rounded-lg">
                                <View className="flex-row justify-between mb-1">
                                    <Text className="font-bold text-sm text-gray-800">{comment.author}</Text>
                                    <Text className="text-xs text-gray-500">
                                        {comment.createdAt ? formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true }) : 'Just now'}
                                    </Text>
                                </View>
                                <Text className="text-gray-700">{comment.text}</Text>
                            </View>
                        ))}
                        {comments.length === 0 && (
                            <Text className="text-gray-500 italic mb-8">No comments yet.</Text>
                        )}
                    </View>
                </ScrollView>

                <View className="p-4 border-t border-gray-100 bg-white flex-row items-center">
                    <TextInput
                        placeholder="Add a comment..."
                        value={commentText}
                        onChangeText={setCommentText}
                        className="flex-1 bg-gray-100 rounded-full px-4 py-3 mr-3 font-body"
                    />
                    <TouchableOpacity
                        onPress={handleSendComment}
                        className="bg-primary w-10 h-10 rounded-full items-center justify-center"
                    >
                        <Send size={20} color="white" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}


