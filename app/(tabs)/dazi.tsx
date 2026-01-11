import { IconSymbol } from '../../components/ui/icon-symbol';
import { Colors } from '../../constants/Colors';
import { MOCK_PROFILES, UserProfile } from '../../constants/MockData';
import { findMatches } from '../../utils/matching';
import { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SCREEN_WIDTH = Dimensions.get('window').width;

// Mock current user profile (in real app, this would come from auth/context)
const CURRENT_USER: UserProfile = {
    id: 'current',
    name: 'You',
    avatar: 'https://placehold.co/100x100/FF007F/FFFFFF?text=YOU',
    age: 23,
    location: 'Hall A',
    favoriteGroups: ['NewJeans', 'NCT WISH', 'LE SSERAFIM'],
    interests: ['Trading', 'Concert', 'Food', 'Photocards'],
    lookingFor: 'all',
    bio: 'Looking for festival buddies!',
    isOnline: true,
};

interface MatchCardProps {
    profile: UserProfile;
    onLike: () => void;
    onPass: () => void;
}

// Simple QR Code Visual Component (frontend-only mock)
function QRCodeDisplay({ value }: { value: string }) {
    // Generate a simple visual pattern based on value hash
    const gridSize = 25;
    const pattern: boolean[][] = [];
    
    // Simple deterministic pattern based on string hash
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
        hash = ((hash << 5) - hash) + value.charCodeAt(i);
        hash = hash & hash;
    }
    
    for (let i = 0; i < gridSize; i++) {
        pattern[i] = [];
        for (let j = 0; j < gridSize; j++) {
            // Create pattern based on hash + position
            const seed = (hash + i * gridSize + j) % 3;
            pattern[i][j] = seed === 0 || seed === 1;
        }
    }

    return (
        <View style={styles.qrCodeContainer}>
            <View style={styles.qrCodeGrid}>
                {pattern.map((row, i) => (
                    <View key={i} style={styles.qrCodeRow}>
                        {row.map((filled, j) => (
                            <View
                                key={j}
                                style={[
                                    styles.qrCodeCell,
                                    filled && styles.qrCodeCellFilled,
                                ]}
                            />
                        ))}
                    </View>
                ))}
            </View>
            <Text style={styles.qrCodeLabel}>Scan to exchange contact</Text>
        </View>
    );
}

function MatchCard({ profile, onLike, onPass }: MatchCardProps) {
    const [showQRCode, setShowQRCode] = useState(false);

    return (
        <View style={styles.matchCard}>
            <View style={styles.matchHeader}>
                <View style={styles.avatarContainer}>
                    <Image source={{ uri: profile.avatar }} style={styles.avatar} />
                    {profile.isOnline && <View style={styles.onlineIndicator} />}
                    {profile.isVerified && (
                        <View style={styles.verifiedBadge}>
                            <IconSymbol name="checkmark.seal.fill" size={16} color={Colors.dark.secondary} />
                        </View>
                    )}
                    <View style={styles.matchScoreBadge}>
                        <Text style={styles.matchScoreText}>{profile.matchScore}%</Text>
                    </View>
                </View>
                <View style={styles.profileInfo}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>{profile.name}</Text>
                        {profile.isVerified && (
                            <IconSymbol name="checkmark.seal.fill" size={18} color={Colors.dark.secondary} />
                        )}
                        <Text style={styles.age}> • {profile.age}</Text>
                    </View>
                    <View style={styles.locationRow}>
                        <IconSymbol name="location.fill" size={14} color={Colors.dark.primary} />
                        <Text style={styles.location}>{profile.location}</Text>
                        {profile.distance !== undefined && (
                            <Text style={styles.distance}> • {profile.distance.toFixed(1)}km</Text>
                        )}
                    </View>
                </View>
            </View>

            <Text style={styles.bio}>{profile.bio}</Text>

            <View style={styles.groupsContainer}>
                <Text style={styles.sectionLabel}>Favorite Groups</Text>
                <View style={styles.tagsContainer}>
                    {profile.favoriteGroups.map((group, index) => (
                        <View key={index} style={styles.tag}>
                            <Text style={styles.tagText}>{group}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <View style={styles.interestsContainer}>
                <Text style={styles.sectionLabel}>Interests</Text>
                <View style={styles.tagsContainer}>
                    {profile.interests.map((interest, index) => (
                        <View key={index} style={[styles.tag, styles.interestTag]}>
                            <Text style={styles.tagText}>{interest}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <View style={styles.lookingForContainer}>
                <Text style={styles.lookingForLabel}>Looking for:</Text>
                <Text style={styles.lookingForValue}>
                    {profile.lookingFor === 'all'
                        ? 'Everything!'
                        : profile.lookingFor.charAt(0).toUpperCase() + profile.lookingFor.slice(1)}
                </Text>
            </View>

            {profile.isVerified && (
                <View style={styles.verifiedSection}>
                    <View style={styles.verifiedInfo}>
                        <IconSymbol name="checkmark.seal.fill" size={20} color={Colors.dark.secondary} />
                        <Text style={styles.verifiedText}>Verified Account</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.qrCodeButton}
                        onPress={() => setShowQRCode(!showQRCode)}
                    >
                        <IconSymbol name="qrcode" size={20} color={Colors.dark.primary} />
                        <Text style={styles.qrCodeButtonText}>
                            {showQRCode ? 'Hide QR Code' : 'Show QR Code'}
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {showQRCode && profile.qrCode && (
                <View style={styles.qrCodeSection}>
                    <QRCodeDisplay value={profile.qrCode} />
                    <Text style={styles.qrCodeHint}>
                        Both users scan each other's QR codes to exchange contact info
                    </Text>
                </View>
            )}

            <View style={styles.actionButtons}>
                <TouchableOpacity style={[styles.actionButton, styles.passButton]} onPress={onPass}>
                    <IconSymbol name="xmark" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.likeButton]} onPress={onLike}>
                    <IconSymbol name="heart.fill" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default function DaziScreen() {
    const [matches, setMatches] = useState<UserProfile[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [filterVisible, setFilterVisible] = useState(false);

    useEffect(() => {
        // Find matches using matching algorithm
        const matchedProfiles = findMatches(CURRENT_USER, MOCK_PROFILES);
        setMatches(matchedProfiles);
    }, []);

    const handleLike = () => {
        // In real app, would send like/match request to backend
        console.log('Liked:', matches[currentIndex]?.name);
        if (currentIndex < matches.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            // No more matches
            setMatches([]);
        }
    };

    const handlePass = () => {
        console.log('Passed:', matches[currentIndex]?.name);
        if (currentIndex < matches.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setMatches([]);
        }
    };

    const currentMatch = matches[currentIndex];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Da-zi Finder 🤝</Text>
                    <Text style={styles.headerSubtitle}>Find your festival buddy</Text>
                </View>
                <TouchableOpacity onPress={() => setFilterVisible(!filterVisible)}>
                    <IconSymbol
                        name={filterVisible ? 'slider.horizontal.3' : 'line.3.horizontal.decrease'}
                        size={24}
                        color={Colors.dark.text}
                    />
                </TouchableOpacity>
            </View>

            {filterVisible && (
                <View style={styles.filterPanel}>
                    <Text style={styles.filterTitle}>Filters</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={styles.filterChips}>
                            <View style={[styles.filterChip, styles.filterChipActive]}>
                                <Text style={styles.filterChipText}>All Groups</Text>
                            </View>
                            <View style={styles.filterChip}>
                                <Text style={styles.filterChipText}>Within 2km</Text>
                            </View>
                            <View style={styles.filterChip}>
                                <Text style={styles.filterChipText}>Online Now</Text>
                            </View>
                            <View style={styles.filterChip}>
                                <Text style={styles.filterChipText}>80%+ Match</Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>
            )}

            <View style={styles.content}>
                {matches.length === 0 ? (
                    <View style={styles.emptyState}>
                        <IconSymbol name="person.2.slash" size={64} color="#666" />
                        <Text style={styles.emptyTitle}>No more matches!</Text>
                        <Text style={styles.emptySubtitle}>
                            Check back later or adjust your filters
                        </Text>
                    </View>
                ) : currentMatch ? (
                    <>
                        <Text style={styles.matchCounter}>
                            {currentIndex + 1} of {matches.length}
                        </Text>
                        <MatchCard profile={currentMatch} onLike={handleLike} onPass={handlePass} />
                    </>
                ) : (
                    <View style={styles.emptyState}>
                        <IconSymbol name="person.2" size={64} color="#666" />
                        <Text style={styles.emptyTitle}>Finding matches...</Text>
                    </View>
                )}
            </View>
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
        paddingVertical: 16,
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
    filterPanel: {
        backgroundColor: '#1A1A1A',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    filterTitle: {
        color: Colors.dark.text,
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 8,
        letterSpacing: 1,
    },
    filterChips: {
        flexDirection: 'row',
        gap: 8,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#2A2A2A',
        borderWidth: 1,
        borderColor: '#333',
    },
    filterChipActive: {
        backgroundColor: Colors.dark.primary,
        borderColor: Colors.dark.primary,
    },
    filterChipText: {
        color: Colors.dark.text,
        fontSize: 12,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    matchCounter: {
        color: '#666',
        fontSize: 12,
        textAlign: 'center',
        marginBottom: 12,
    },
    matchCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#333',
    },
    matchHeader: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 16,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 3,
        borderColor: Colors.dark.primary,
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#00FF00',
        borderWidth: 2,
        borderColor: Colors.dark.background,
    },
    matchScoreBadge: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: Colors.dark.secondary,
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderWidth: 2,
        borderColor: Colors.dark.background,
    },
    matchScoreText: {
        color: '#000',
        fontSize: 12,
        fontWeight: 'bold',
    },
    profileInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
    },
    age: {
        fontSize: 20,
        color: '#888',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    location: {
        fontSize: 14,
        color: '#AAA',
    },
    distance: {
        fontSize: 14,
        color: '#666',
    },
    bio: {
        fontSize: 16,
        color: Colors.dark.text,
        marginBottom: 16,
        lineHeight: 22,
    },
    groupsContainer: {
        marginBottom: 16,
    },
    interestsContainer: {
        marginBottom: 16,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#888',
        marginBottom: 8,
        letterSpacing: 1,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        backgroundColor: Colors.dark.primary + '33',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.dark.primary,
    },
    interestTag: {
        backgroundColor: Colors.dark.secondary + '33',
        borderColor: Colors.dark.secondary,
    },
    tagText: {
        color: Colors.dark.text,
        fontSize: 12,
        fontWeight: '600',
    },
    lookingForContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    lookingForLabel: {
        fontSize: 14,
        color: '#888',
        marginRight: 8,
    },
    lookingForValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.dark.accent,
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        gap: 16,
    },
    actionButton: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
    },
    passButton: {
        backgroundColor: '#444',
    },
    likeButton: {
        backgroundColor: Colors.dark.primary,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 16,
        color: '#888',
        textAlign: 'center',
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        backgroundColor: Colors.dark.background,
        borderRadius: 12,
        padding: 2,
        borderWidth: 2,
        borderColor: Colors.dark.secondary,
    },
    verifiedSection: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    verifiedInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    verifiedText: {
        fontSize: 14,
        color: Colors.dark.secondary,
        fontWeight: '600',
    },
    qrCodeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: Colors.dark.primary + '20',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.dark.primary + '40',
    },
    qrCodeButtonText: {
        fontSize: 14,
        color: Colors.dark.primary,
        fontWeight: '600',
    },
    qrCodeSection: {
        marginTop: 12,
        padding: 16,
        backgroundColor: '#0A0A0A',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.dark.primary + '40',
        alignItems: 'center',
    },
    qrCodeContainer: {
        alignItems: 'center',
    },
    qrCodeGrid: {
        backgroundColor: '#FFF',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
    },
    qrCodeRow: {
        flexDirection: 'row',
    },
    qrCodeCell: {
        width: 8,
        height: 8,
        backgroundColor: '#FFF',
    },
    qrCodeCellFilled: {
        backgroundColor: '#000',
    },
    qrCodeLabel: {
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
        marginTop: 8,
    },
    qrCodeHint: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        marginTop: 8,
        fontStyle: 'italic',
    },
});
