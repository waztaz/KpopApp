import { IconSymbol } from '../../components/ui/icon-symbol';
import { Colors } from '../../constants/Colors';
import { Booth, MOCK_BOOTHS, MOCK_PHOTOCARDS, MOCK_USER_BADGE, Photocard, UserBadge } from '../../constants/MockData';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import {
    Alert,
    Dimensions,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - 60) / 2; // 2 columns with padding

// Simple QR Code Visual Component for Badge
function BadgeQRCode({ value }: { value: string }) {
    const gridSize = 20;
    const pattern: boolean[][] = [];
    
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
        hash = ((hash << 5) - hash) + value.charCodeAt(i);
        hash = hash & hash;
    }
    
    for (let i = 0; i < gridSize; i++) {
        pattern[i] = [];
        for (let j = 0; j < gridSize; j++) {
            const seed = (hash + i * gridSize + j) % 3;
            pattern[i][j] = seed === 0 || seed === 1;
        }
    }

    return (
        <View style={styles.badgeQRContainer}>
            <View style={styles.badgeQRGrid}>
                {pattern.map((row, i) => (
                    <View key={i} style={styles.badgeQRRow}>
                        {row.map((filled, j) => (
                            <View
                                key={j}
                                style={[
                                    styles.badgeQRCell,
                                    filled && styles.badgeQRCellFilled,
                                ]}
                            />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
}

function BadgeIDCard({ badge, onQRPress }: { badge: UserBadge; onQRPress: () => void }) {
    const getTierColor = () => {
        switch (badge.tier) {
            case 'vip':
                return '#FFD700';
            case 'platinum':
                return '#E5E4E2';
            case 'gold':
                return '#FFD700';
            case 'silver':
                return '#C0C0C0';
            default:
                return '#CD7F32';
        }
    };

    const getTierLabel = () => {
        return badge.tier.charAt(0).toUpperCase() + badge.tier.slice(1);
    };

    return (
        <View style={[styles.badgeCard, { borderColor: getTierColor() + '60' }]}>
            {/* Badge Header */}
            <View style={styles.badgeHeader}>
                <View style={styles.badgeHeaderLeft}>
                    <View style={[styles.badgeTierBadge, { backgroundColor: getTierColor() + '30' }]}>
                        <IconSymbol name="star.fill" size={16} color={getTierColor()} />
                        <Text style={[styles.badgeTierText, { color: getTierColor() }]}>
                            {getTierLabel()}
                        </Text>
                    </View>
                    {badge.verified && (
                        <View style={styles.verifiedBadge}>
                            <IconSymbol name="checkmark.seal.fill" size={16} color={Colors.dark.secondary} />
                        </View>
                    )}
                </View>
                <View style={styles.badgeLevel}>
                    <Text style={styles.badgeLevelLabel}>Lv.</Text>
                    <Text style={styles.badgeLevelValue}>{badge.level}</Text>
                </View>
            </View>

            {/* Badge Content */}
            <View style={styles.badgeContent}>
                <View style={styles.badgeLeft}>
                    <View style={[styles.badgeAvatarContainer, { borderColor: getTierColor() }]}>
                        <Image source={{ uri: badge.avatar }} style={styles.badgeAvatar} />
                        {badge.verified && (
                            <View style={styles.verifiedIcon}>
                                <IconSymbol name="checkmark.seal.fill" size={16} color={Colors.dark.secondary} />
                            </View>
                        )}
                    </View>
                    <View style={styles.badgeUserInfo}>
                        <Text style={styles.badgeName}>{badge.name}</Text>
                        <Text style={styles.badgeNumber}>{badge.badgeNumber}</Text>
                        <View style={styles.badgePoints}>
                            <IconSymbol name="star.fill" size={14} color={Colors.dark.secondary} />
                            <Text style={styles.badgePointsText}>{badge.points.toLocaleString()} pts</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.badgeQRButton}
                    onPress={onQRPress}
                >
                    <BadgeQRCode value={badge.qrCode} />
                    <Text style={styles.badgeQRLabel}>Tap to view</Text>
                </TouchableOpacity>
            </View>

            {/* Festival Name */}
            <View style={styles.badgeFooter}>
                <IconSymbol name="calendar" size={12} color="#888" />
                <Text style={styles.badgeFestival}>{badge.festivalName}</Text>
            </View>
        </View>
    );
}

function BadgeQRModal({ badge, visible, onClose }: { badge: UserBadge; visible: boolean; onClose: () => void }) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <TouchableOpacity
                    style={styles.modalContent}
                    activeOpacity={1}
                    onPress={(e) => e.stopPropagation()}
                >
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>My Badge QR Code</Text>
                        <TouchableOpacity onPress={onClose}>
                            <IconSymbol name="xmark.circle.fill" size={28} color={Colors.dark.text} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.modalQRContainer}>
                        <BadgeQRCode value={badge.qrCode} />
                    </View>

                    <View style={styles.modalBadgeInfo}>
                        <Text style={styles.modalBadgeNumber}>{badge.badgeNumber}</Text>
                        <Text style={styles.modalBadgeName}>{badge.name}</Text>
                        <Text style={styles.modalBadgeHint}>
                            Show this QR code at booths and check-in points
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.modalCloseButton}
                        onPress={onClose}
                    >
                        <Text style={styles.modalCloseButtonText}>Close</Text>
                    </TouchableOpacity>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
}

function PhotocardCard({ photocard }: { photocard: Photocard }) {
    const getRarityColor = () => {
        switch (photocard.rarity) {
            case 'legendary':
                return '#FFD700';
            case 'epic':
                return '#9D4EDD';
            case 'rare':
                return '#4CC9F0';
            default:
                return '#6C757D';
        }
    };

    const getRarityLabel = () => {
        return photocard.rarity.charAt(0).toUpperCase() + photocard.rarity.slice(1);
    };

    return (
        <TouchableOpacity
            style={[styles.photocardCard, { borderColor: getRarityColor() + '40' }]}
            onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                Alert.alert(
                    photocard.name,
                    `${photocard.description}\n\nRarity: ${getRarityLabel()}`,
                    [{ text: 'OK' }]
                );
            }}
        >
            <View style={[styles.rarityBadge, { backgroundColor: getRarityColor() + '30' }]}>
                <Text style={[styles.rarityText, { color: getRarityColor() }]}>
                    {getRarityLabel()}
                </Text>
            </View>
            <Image source={{ uri: photocard.imageUrl }} style={styles.photocardImage} />
            <View style={styles.photocardInfo}>
                <Text style={styles.photocardArtist}>{photocard.artist}</Text>
                <Text style={styles.photocardName}>{photocard.name}</Text>
                <Text style={styles.photocardBooth} numberOfLines={1}>
                    📍 {photocard.booth}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

function BoothCard({ booth }: { booth: Booth }) {
    const progress = (booth.collectedPhotocards / booth.totalPhotocards) * 100;

    return (
        <View style={styles.boothCard}>
            <View style={styles.boothHeader}>
                <View style={styles.boothHeaderLeft}>
                    <View style={[styles.boothIcon, { backgroundColor: booth.color + '30' }]}>
                        <IconSymbol name="ticket.fill" size={20} color={booth.color} />
                    </View>
                    <View style={styles.boothInfo}>
                        <Text style={styles.boothName}>{booth.name}</Text>
                        <Text style={styles.boothLocation}>{booth.location}</Text>
                    </View>
                </View>
                <Text style={styles.boothProgress}>
                    {booth.collectedPhotocards}/{booth.totalPhotocards}
                </Text>
            </View>
            <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: booth.color }]} />
            </View>
            <TouchableOpacity
                style={[styles.checkInButton, { borderColor: booth.color }]}
                onPress={() => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    Alert.alert(
                        'Check-in Success! 🎉',
                        `You checked in at ${booth.name}!\n\nVisit the booth to collect photocards.`,
                        [{ text: 'OK' }]
                    );
                }}
            >
                <IconSymbol name="location.fill" size={16} color={booth.color} />
                <Text style={[styles.checkInText, { color: booth.color }]}>Check In</Text>
            </TouchableOpacity>
        </View>
    );
}

function SettingsModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.settingsModalOverlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <TouchableOpacity
                    style={styles.settingsModalContent}
                    activeOpacity={1}
                    onPress={(e) => e.stopPropagation()}
                >
                    <View style={styles.settingsModalHeader}>
                        <Text style={styles.settingsModalTitle}>Settings</Text>
                        <TouchableOpacity onPress={onClose}>
                            <IconSymbol name="xmark.circle.fill" size={28} color={Colors.dark.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.settingsContent} showsVerticalScrollIndicator={false}>
                        <View style={styles.settingsSection}>
                            <Text style={styles.settingsSectionTitle}>Account</Text>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="person.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Edit Profile</Text>
                                <IconSymbol name="chevron.right" size={20} color="#666" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="bell.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Notifications</Text>
                                <IconSymbol name="chevron.right" size={20} color="#666" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="lock.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Privacy & Security</Text>
                                <IconSymbol name="chevron.right" size={20} color="#666" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.settingsSection}>
                            <Text style={styles.settingsSectionTitle}>Preferences</Text>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="paintbrush.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Theme</Text>
                                <Text style={styles.settingsItemValue}>Dark</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="globe" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Language</Text>
                                <Text style={styles.settingsItemValue}>English</Text>
                                <IconSymbol name="chevron.right" size={20} color="#666" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.settingsSection}>
                            <Text style={styles.settingsSectionTitle}>About</Text>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="info.circle.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>App Version</Text>
                                <Text style={styles.settingsItemValue}>1.0.0</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="doc.text.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Terms of Service</Text>
                                <IconSymbol name="chevron.right" size={20} color="#666" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.settingsItem}>
                                <IconSymbol name="hand.raised.fill" size={20} color={Colors.dark.text} />
                                <Text style={styles.settingsItemText}>Privacy Policy</Text>
                                <IconSymbol name="chevron.right" size={20} color="#666" />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={styles.logoutButton}
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                Alert.alert(
                                    'Log Out',
                                    'Are you sure you want to log out?',
                                    [
                                        { text: 'Cancel', style: 'cancel' },
                                        {
                                            text: 'Log Out',
                                            style: 'destructive',
                                            onPress: () => {
                                                Alert.alert('Logged Out', 'You have been logged out successfully.');
                                                onClose();
                                            },
                                        },
                                    ]
                                );
                            }}
                        >
                            <IconSymbol name="arrow.right.square.fill" size={20} color="#FF6B6B" />
                            <Text style={styles.logoutButtonText}>Log Out</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
}

export default function ProfileScreen() {
    const [selectedTab, setSelectedTab] = useState<'badge' | 'collection' | 'booths'>('badge');
    const [showQRModal, setShowQRModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const badge = MOCK_USER_BADGE;
    
    const totalCards = MOCK_PHOTOCARDS.length;
    const totalBooths = MOCK_BOOTHS.length;
    const completedBooths = MOCK_BOOTHS.filter((b) => b.collectedPhotocards === b.totalPhotocards).length;

    const legendaryCount = MOCK_PHOTOCARDS.filter((p) => p.rarity === 'legendary').length;
    const epicCount = MOCK_PHOTOCARDS.filter((p) => p.rarity === 'epic').length;
    const rareCount = MOCK_PHOTOCARDS.filter((p) => p.rarity === 'rare').length;
    const commonCount = MOCK_PHOTOCARDS.filter((p) => p.rarity === 'common').length;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>My Badge 🆔</Text>
                    <Text style={styles.headerSubtitle}>Digital Photocards & Collection</Text>
                </View>
                <TouchableOpacity
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setShowSettingsModal(true);
                    }}
                >
                    <IconSymbol name="gearshape.fill" size={24} color={Colors.dark.text} />
                </TouchableOpacity>
            </View>

                {/* Tabs */}
                <View style={styles.tabs}>
                    <TouchableOpacity
                        style={[styles.tab, selectedTab === 'badge' && styles.tabActive]}
                        onPress={() => {
                            setSelectedTab('badge');
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                selectedTab === 'badge' && styles.tabTextActive,
                            ]}
                        >
                            Badge
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, selectedTab === 'collection' && styles.tabActive]}
                        onPress={() => {
                            setSelectedTab('collection');
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                selectedTab === 'collection' && styles.tabTextActive,
                            ]}
                        >
                            Collection
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, selectedTab === 'booths' && styles.tabActive]}
                        onPress={() => {
                            setSelectedTab('booths');
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                    >
                        <Text
                            style={[styles.tabText, selectedTab === 'booths' && styles.tabTextActive]}
                        >
                            Booths
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Content based on selected tab - Using ScrollView for scrollable content */}
                {selectedTab === 'badge' && (
                    <ScrollView 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                        style={styles.scrollView}
                    >
                        <View style={styles.badgeTabContent}>
                            {/* Badge ID Card */}
                            <View style={styles.badgeSection}>
                                <BadgeIDCard
                                    badge={badge}
                                    onQRPress={() => {
                                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                        setShowQRModal(true);
                                    }}
                                />
                            </View>

                            {/* Stats Section */}
                            <View style={styles.statsSection}>
                                <View style={styles.statCard}>
                                    <IconSymbol name="photo.fill" size={24} color={Colors.dark.primary} />
                                    <Text style={styles.statValue}>{totalCards}</Text>
                                    <Text style={styles.statLabel}>Photocards</Text>
                                </View>
                                <View style={styles.statCard}>
                                    <IconSymbol name="location.fill" size={24} color={Colors.dark.secondary} />
                                    <Text style={styles.statValue}>{completedBooths}/{totalBooths}</Text>
                                    <Text style={styles.statLabel}>Booths</Text>
                                </View>
                                <View style={styles.statCard}>
                                    <IconSymbol name="star.fill" size={24} color="#FFD700" />
                                    <Text style={styles.statValue}>{legendaryCount + epicCount}</Text>
                                    <Text style={styles.statLabel}>Rare+</Text>
                                </View>
                            </View>

                            {/* Rarity Breakdown */}
                            <View style={styles.raritySection}>
                                <Text style={styles.sectionTitle}>Collection Breakdown</Text>
                                <View style={styles.rarityBreakdown}>
                                    <View style={styles.rarityItem}>
                                        <View style={[styles.rarityDot, { backgroundColor: '#FFD700' }]} />
                                        <Text style={styles.rarityCount}>Legendary: {legendaryCount}</Text>
                                    </View>
                                    <View style={styles.rarityItem}>
                                        <View style={[styles.rarityDot, { backgroundColor: '#9D4EDD' }]} />
                                        <Text style={styles.rarityCount}>Epic: {epicCount}</Text>
                                    </View>
                                    <View style={styles.rarityItem}>
                                        <View style={[styles.rarityDot, { backgroundColor: '#4CC9F0' }]} />
                                        <Text style={styles.rarityCount}>Rare: {rareCount}</Text>
                                    </View>
                                    <View style={styles.rarityItem}>
                                        <View style={[styles.rarityDot, { backgroundColor: '#6C757D' }]} />
                                        <Text style={styles.rarityCount}>Common: {commonCount}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                )}

                {selectedTab === 'collection' && (
                    <ScrollView 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        <View style={styles.collectionContent}>
                            <View style={styles.collectionGrid}>
                                {MOCK_PHOTOCARDS.map((item) => (
                                    <View key={item.id} style={styles.collectionRow}>
                                        <PhotocardCard photocard={item} />
                                    </View>
                                ))}
                            </View>
                        </View>
                    </ScrollView>
                )}

                {selectedTab === 'booths' && (
                    <ScrollView 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        <View style={styles.boothsContent}>
                            {MOCK_BOOTHS.map((item) => (
                                <BoothCard key={item.id} booth={item} />
                            ))}
                        </View>
                    </ScrollView>
                )}

            {/* QR Code Modal */}
            <BadgeQRModal
                badge={badge}
                visible={showQRModal}
                onClose={() => setShowQRModal(false)}
            />

            {/* Settings Modal */}
            <SettingsModal
                visible={showSettingsModal}
                onClose={() => setShowSettingsModal(false)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    scrollView: {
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
    scrollContent: {
        paddingBottom: 40,
        flexGrow: 1,
    },
    badgeTabContent: {
        paddingTop: 20,
        paddingHorizontal: 0,
    },
    badgeSection: {
        paddingHorizontal: 20,
        paddingTop: 0,
        paddingBottom: 20,
    },
    badgeCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 20,
        padding: 20,
        borderWidth: 2,
        borderStyle: 'dashed',
    },
    badgeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    badgeHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    badgeTierBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeTierText: {
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    verifiedBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.dark.secondary + '30',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.dark.secondary,
    },
    badgeLevel: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
        backgroundColor: Colors.dark.primary + '20',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeLevelLabel: {
        fontSize: 12,
        color: Colors.dark.primary,
        fontWeight: '600',
    },
    badgeLevelValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.dark.primary,
    },
    badgeContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    badgeLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        flex: 1,
    },
    badgeAvatarContainer: {
        position: 'relative',
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 3,
        padding: 3,
    },
    badgeAvatar: {
        width: '100%',
        height: '100%',
        borderRadius: 37,
        backgroundColor: '#333',
    },
    verifiedIcon: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.dark.background,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.dark.secondary,
    },
    badgeUserInfo: {
        flex: 1,
    },
    badgeName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 4,
    },
    badgeNumber: {
        fontSize: 14,
        color: '#888',
        fontFamily: 'monospace',
        marginBottom: 8,
    },
    badgePoints: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    badgePointsText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.secondary,
    },
    badgeQRButton: {
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 12,
        borderWidth: 2,
        borderColor: Colors.dark.primary,
    },
    badgeQRContainer: {
        alignItems: 'center',
    },
    badgeQRGrid: {
        backgroundColor: '#FFF',
        padding: 8,
        borderRadius: 4,
    },
    badgeQRRow: {
        flexDirection: 'row',
    },
    badgeQRCell: {
        width: 6,
        height: 6,
        backgroundColor: '#FFF',
    },
    badgeQRCellFilled: {
        backgroundColor: '#000',
    },
    badgeQRLabel: {
        fontSize: 10,
        color: '#000',
        marginTop: 6,
        fontWeight: '600',
    },
    badgeFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#333',
        justifyContent: 'center',
    },
    badgeFestival: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.text,
        letterSpacing: 0.5,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: Colors.dark.background,
        borderRadius: 24,
        padding: 24,
        width: '100%',
        maxWidth: 400,
        borderWidth: 2,
        borderColor: Colors.dark.primary + '40',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
    },
    modalQRContainer: {
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
        borderWidth: 2,
        borderColor: Colors.dark.primary,
    },
    modalBadgeInfo: {
        alignItems: 'center',
        marginBottom: 24,
    },
    modalBadgeNumber: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.dark.text,
        fontFamily: 'monospace',
        marginBottom: 8,
    },
    modalBadgeName: {
        fontSize: 16,
        color: '#888',
        marginBottom: 12,
    },
    modalBadgeHint: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    modalCloseButton: {
        backgroundColor: Colors.dark.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    modalCloseButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFF',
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
    statsSection: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginTop: 8,
    },
    statLabel: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    raritySection: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        backgroundColor: '#1A1A1A',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#222',
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 12,
        letterSpacing: 1,
    },
    rarityBreakdown: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },
    rarityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    rarityDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    rarityCount: {
        fontSize: 12,
        color: '#888',
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 12,
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: '#1A1A1A',
    },
    tabActive: {
        backgroundColor: Colors.dark.primary + '20',
        borderWidth: 1,
        borderColor: Colors.dark.primary + '40',
    },
    tabText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#888',
    },
    tabTextActive: {
        color: Colors.dark.primary,
    },
    collectionContent: {
        padding: 20,
    },
    collectionGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    collectionRow: {
        width: '48%',
        marginBottom: 16,
    },
    photocardCard: {
        width: CARD_WIDTH,
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        borderWidth: 2,
        overflow: 'hidden',
        marginBottom: 16,
    },
    rarityBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 1,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    rarityText: {
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    photocardImage: {
        width: '100%',
        height: CARD_WIDTH * 1.5,
        backgroundColor: '#333',
    },
    photocardInfo: {
        padding: 12,
    },
    photocardArtist: {
        fontSize: 12,
        fontWeight: 'bold',
        color: Colors.dark.primary,
        marginBottom: 4,
    },
    photocardName: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.text,
        marginBottom: 4,
    },
    photocardBooth: {
        fontSize: 10,
        color: '#666',
    },
    boothsContent: {
        padding: 20,
    },
    boothCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#333',
    },
    boothHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    boothHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    boothIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    boothInfo: {
        flex: 1,
    },
    boothName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 4,
    },
    boothLocation: {
        fontSize: 12,
        color: '#888',
    },
    boothProgress: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.dark.secondary,
    },
    progressBar: {
        height: 8,
        backgroundColor: '#333',
        borderRadius: 4,
        marginBottom: 12,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    checkInButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        backgroundColor: 'transparent',
    },
    checkInText: {
        fontSize: 14,
        fontWeight: '600',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 80,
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
        paddingHorizontal: 40,
    },
    // Settings Modal Styles
    settingsModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'flex-end',
    },
    settingsModalContent: {
        backgroundColor: Colors.dark.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '90%',
        paddingBottom: 40,
    },
    settingsModalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    settingsModalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
    },
    settingsContent: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    settingsSection: {
        marginBottom: 32,
    },
    settingsSectionTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#888',
        marginBottom: 12,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    settingsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 16,
        paddingHorizontal: 16,
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#333',
    },
    settingsItemText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    settingsItemValue: {
        fontSize: 14,
        color: '#888',
        marginRight: 8,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        paddingVertical: 16,
        paddingHorizontal: 16,
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        marginTop: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#FF6B6B40',
    },
    logoutButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF6B6B',
    },
});
