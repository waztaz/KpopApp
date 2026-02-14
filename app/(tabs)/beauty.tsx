import { PostCard } from '@/components/posts/PostCard';
import { seedArticles } from '@/lib/articles-seed-data';
import { useCollection } from '@/lib/firebase/useCollection';
import { Article } from '@/lib/types';
import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BeautyTab() {
    const { data: dynamicArticles, loading } = useCollection<Article>(
        'articles',
        (ref) => ref.where('category', '==', 'K-Beauty Trend')
    );

    const beautyArticles = useMemo(() => {
        if (!loading && dynamicArticles.length > 0) {
            return dynamicArticles;
        }
        return seedArticles.filter(a => a.category === 'K-Beauty Trend');
    }, [dynamicArticles, loading]);

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={beautyArticles}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View className="px-4">
                        <PostCard
                            id={item.id}
                            title={typeof item.title === 'string' ? item.title : item.title.en}
                            excerpt={typeof item.excerpt === 'string' ? item.excerpt : item.excerpt.en}
                            image={item.image}
                            link={{ pathname: '/posts/[id]', params: { id: item.id, type: 'article' } }}
                        />
                    </View>
                )}
                ListHeaderComponent={() => (
                    <Text className="text-3xl font-headline font-bold px-4 py-6 text-foreground">
                        K-Beauty Trends
                    </Text>
                )}
                contentContainerStyle={styles.contentContainer}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    contentContainer: {
        paddingBottom: 20,
    },
});
