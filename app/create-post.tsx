import { useAuth } from '@/components/auth/AuthContext';
import { db } from '@/config/firebaseConfig';
import firestore from '@react-native-firebase/firestore';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreatePostScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePublish = async () => {
        if (!title.trim() || !content.trim()) {
            Alert.alert('Error', 'Please fill in both title and content');
            return;
        }

        if (!user) {
            Alert.alert('Error', 'You must be logged in to post');
            return;
        }

        setLoading(true);
        try {
            await db.collection('user-posts').add({
                userId: user.uid,
                author: user.displayName || user.email?.split('@')[0] || 'Anonymous',
                title: title.trim(),
                content: content.trim(),
                createdAt: firestore.FieldValue.serverTimestamp(),
            });

            Alert.alert('Success', 'Post published!');
            router.back();
        } catch (error: any) {
            console.error(error);
            Alert.alert('Error', 'Failed to publish post: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <ChevronLeft size={28} color="black" />
                </TouchableOpacity>
                <Text className="font-headline font-bold text-lg">Create Post</Text>
                <TouchableOpacity
                    onPress={handlePublish}
                    disabled={loading}
                    className={`px-4 py-2 rounded-full ${loading ? 'bg-gray-300' : 'bg-primary'}`}
                >
                    {loading ? <ActivityIndicator color="white" size="small" /> : <Text className="text-white font-bold">Publish</Text>}
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 p-4">
                <TextInput
                    placeholder="Title"
                    value={title}
                    onChangeText={setTitle}
                    className="font-headline text-2xl font-bold mb-4"
                    placeholderTextColor="#9CA3AF"
                    multiline
                />
                <TextInput
                    placeholder="Share your thoughts..."
                    value={content}
                    onChangeText={setContent}
                    className="font-body text-lg text-gray-800 h-64"
                    placeholderTextColor="#9CA3AF"
                    multiline
                    textAlignVertical="top"
                />
            </ScrollView>
        </SafeAreaView>
    );
}
