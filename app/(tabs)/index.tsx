import { IconSymbol } from '../../components/ui/icon-symbol';
import { Colors } from '../../constants/Colors';
import { MOCK_NEWS, MOCK_STORIES, Story } from '../../constants/MockData';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function StoryItem({ story }: { story: Story }) {
  return (
    <View style={styles.storyContainer}>
      <View style={[styles.storyRing, story.isUrgent && styles.urgentRing]}>
        <Image source={{ uri: story.imageUrl }} style={styles.storyImage} />
      </View>
      <Text style={styles.storyTitle}>{story.title}</Text>
    </View>
  );
}

function NewsItemCard({ item }: { item: typeof MOCK_NEWS[0] }) {
  return (
    <View style={[styles.newsCard, { borderLeftColor: item.color }]}>
      <View style={styles.newsHeader}>
        <Text style={[styles.newsCategory, { color: item.color }]}>{item.category}</Text>
        <Text style={styles.newsTime}>{item.timestamp}</Text>
      </View>
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsDesc}>{item.description}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>K-FEST <Text style={styles.headerSubtitle}>LIVE</Text></Text>
        <IconSymbol name="bell.fill" size={24} color={Colors.dark.text} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Stories Section */}
        <View style={styles.storiesSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storiesContent}>
            {MOCK_STORIES.map((story) => (
              <StoryItem key={story.id} story={story} />
            ))}
          </ScrollView>
        </View>

        {/* News Feed Section */}
        <View style={styles.feedSection}>
          <Text style={styles.sectionTitle}>LATEST DROPS</Text>
          {MOCK_NEWS.map((item) => (
            <NewsItemCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.dark.text,
    fontStyle: 'italic',
  },
  headerSubtitle: {
    color: Colors.dark.primary,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  // Stories
  storiesSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  storiesContent: {
    paddingHorizontal: 15,
  },
  storyContainer: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  storyRing: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 2,
    borderColor: Colors.dark.secondary, // Default Green
    padding: 3,
    marginBottom: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  urgentRing: {
    borderColor: Colors.dark.primary, // Urgent Pink
    borderWidth: 3,
  },
  storyImage: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#333',
  },
  storyTitle: {
    color: Colors.dark.text,
    fontSize: 12,
    fontWeight: '600',
  },
  // Feed
  feedSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
    letterSpacing: 1,
  },
  newsCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  newsCategory: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  newsTime: {
    color: '#666',
    fontSize: 12,
  },
  newsTitle: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  newsDesc: {
    color: '#CCC',
    fontSize: 14,
    lineHeight: 20,
  },
});
