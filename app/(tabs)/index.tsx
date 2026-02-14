import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PostCard } from '@/components/posts/PostCard';
import { seedArticles } from '@/lib/articles-seed-data';
import { useCollection } from '@/lib/firebase/useCollection';
import { Article } from '@/lib/types';

export default function TabOneScreen() {
  // Dynamic Fetch
  const { data: dynamicArticles, loading } = useCollection<Article>(
    'articles',
    (ref) => ref.where('category', '==', 'K-Pop News')
  );

  // Merge or Fallback
  const articles = useMemo(() => {
    if (!loading && dynamicArticles.length > 0) {
      return dynamicArticles;
    }
    return seedArticles.filter(a => a.category === 'K-Pop News');
  }, [dynamicArticles, loading]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={articles}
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
            K-Pop News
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
