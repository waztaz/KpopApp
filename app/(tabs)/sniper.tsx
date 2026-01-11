import { IconSymbol } from '../../components/ui/icon-symbol';
import { Colors } from '../../constants/Colors';
import { MOCK_TICKET_SALES, TicketSale, SniperSettings } from '../../constants/MockData';
import { useState, useEffect, useRef } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    TouchableOpacity,
    Switch,
    Alert,
    AppState,
    AppStateStatus,
    ScrollView,
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { openBrowserAsync } from 'expo-web-browser';

interface CountdownTimerProps {
    saleTime: Date;
    onTimeUp: () => void;
}

function CountdownTimer({ saleTime, onTimeUp }: CountdownTimerProps) {
    const [timeLeft, setTimeLeft] = useState<{
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
    }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isExpired, setIsExpired] = useState(false);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date().getTime();
            const target = saleTime.getTime();
            const difference = target - now;

            if (difference <= 0) {
                setIsExpired(true);
                onTimeUp();
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
            }

            return {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((difference % (1000 * 60)) / 1000),
            };
        };

        setTimeLeft(calculateTimeLeft());

        const interval = setInterval(() => {
            const newTime = calculateTimeLeft();
            setTimeLeft(newTime);

            // Haptic feedback when under 1 minute
            if (newTime.minutes === 0 && newTime.seconds <= 30 && newTime.seconds > 0) {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [saleTime, onTimeUp]);

    if (isExpired) {
        return (
            <View style={styles.countdownExpired}>
                <Text style={styles.countdownExpiredText}>SALE STARTED!</Text>
            </View>
        );
    }

    const formatTime = (value: number) => String(value).padStart(2, '0');

    return (
        <View style={styles.countdownContainer}>
            {timeLeft.days > 0 && (
                <View style={styles.countdownUnit}>
                    <Text style={styles.countdownValue}>{formatTime(timeLeft.days)}</Text>
                    <Text style={styles.countdownLabel}>D</Text>
                </View>
            )}
            <View style={styles.countdownUnit}>
                <Text style={styles.countdownValue}>{formatTime(timeLeft.hours)}</Text>
                <Text style={styles.countdownLabel}>H</Text>
            </View>
            <View style={styles.countdownUnit}>
                <Text style={styles.countdownValue}>{formatTime(timeLeft.minutes)}</Text>
                <Text style={styles.countdownLabel}>M</Text>
            </View>
            <View style={styles.countdownUnit}>
                <Text
                    style={[
                        styles.countdownValue,
                        timeLeft.minutes === 0 && timeLeft.seconds <= 30 && styles.countdownUrgent,
                    ]}
                >
                    {formatTime(timeLeft.seconds)}
                </Text>
                <Text style={styles.countdownLabel}>S</Text>
            </View>
        </View>
    );
}

interface TicketCardProps {
    ticket: TicketSale;
    sniperSettings: SniperSettings;
    onToggleSniper: (ticketId: string) => void;
    onManualClick: (ticket: TicketSale) => void;
}

function TicketCard({ ticket, sniperSettings, onToggleSniper, onManualClick }: TicketCardProps) {
    const [isSniping, setIsSniping] = useState(false);
    const hasClickedRef = useRef(false);
    const appState = useRef(AppState.currentState);

    const handleAutoClick = async () => {
        if (ticket.link && !hasClickedRef.current && !ticket.soldOut) {
            hasClickedRef.current = true;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            
            try {
                // Open the ticket link in browser
                if (ticket.link) {
                    await openBrowserAsync(ticket.link);
                }
            } catch (error) {
                console.error('Error opening ticket link:', error);
                Alert.alert('Error', 'Could not open ticket link. Please try manually.');
            }
        }
    };

    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
            if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
                // App came to foreground - check if sale time is reached
                const now = new Date().getTime();
                const saleTime = ticket.saleTime.getTime();
                if (isSniping && saleTime <= now && saleTime > now - 10000 && !hasClickedRef.current) {
                    // Sale just started (within 10 seconds)
                    handleAutoClick();
                }
            }
            appState.current = nextAppState;
        });

        return () => subscription.remove();
    }, [isSniping, ticket.id]);

    const handleTimeUp = () => {
        if (isSniping && !hasClickedRef.current) {
            handleAutoClick();
        }
    };

    const handleToggleSniper = () => {
        setIsSniping(!isSniping);
        onToggleSniper(ticket.id);
        if (!isSniping) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            Alert.alert(
                'Sniper Activated 🎯',
                `Auto-click enabled for ${ticket.artist}. Ticket will open automatically when sale starts.`
            );
        }
    };

    const getCategoryColor = () => {
        switch (ticket.category) {
            case 'fan-sign':
                return Colors.dark.primary;
            case 'vip':
                return Colors.dark.secondary;
            case 'merch':
                return Colors.dark.accent;
            default:
                return '#666';
        }
    };

    const getCategoryIcon = () => {
        switch (ticket.category) {
            case 'fan-sign':
                return 'person.2.fill';
            case 'vip':
                return 'star.fill';
            case 'merch':
                return 'bag.fill';
            default:
                return 'ticket.fill';
        }
    };

    return (
        <View style={[styles.ticketCard, isSniping && styles.ticketCardActive]}>
            <View style={styles.ticketHeader}>
                <View style={styles.ticketHeaderLeft}>
                    <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor() + '33' }]}>
                        <IconSymbol name={getCategoryIcon()} size={16} color={getCategoryColor()} />
                        <Text style={[styles.categoryText, { color: getCategoryColor() }]}>
                            {ticket.category.toUpperCase().replace('-', ' ')}
                        </Text>
                    </View>
                    {isSniping && (
                        <View style={styles.snipingBadge}>
                            <Text style={styles.snipingText}>🎯 SNIPING</Text>
                        </View>
                    )}
                </View>
                {ticket.soldOut && (
                    <View style={styles.soldOutBadge}>
                        <Text style={styles.soldOutText}>SOLD OUT</Text>
                    </View>
                )}
            </View>

            <Text style={styles.artistName}>{ticket.artist}</Text>
            <Text style={styles.eventName}>{ticket.event}</Text>

            <View style={styles.ticketDetails}>
                <View style={styles.detailRow}>
                    <IconSymbol name="location.fill" size={14} color="#888" />
                    <Text style={styles.detailText}>{ticket.location}</Text>
                </View>
                <View style={styles.detailRow}>
                    <IconSymbol name="dollarsign.circle.fill" size={14} color="#888" />
                    <Text style={styles.detailText}>{ticket.price}</Text>
                </View>
                <View style={styles.detailRow}>
                    <IconSymbol name="ticket.fill" size={14} color="#888" />
                    <Text style={styles.detailText}>{ticket.quantity} tickets available</Text>
                </View>
            </View>

            <View style={styles.countdownSection}>
                <Text style={styles.countdownSectionLabel}>Sale starts in:</Text>
                <CountdownTimer saleTime={ticket.saleTime} onTimeUp={handleTimeUp} />
            </View>

            <View style={styles.actionRow}>
                <View style={styles.sniperToggle}>
                    <Text style={styles.sniperToggleLabel}>Auto-Sniper</Text>
                    <Switch
                        value={isSniping}
                        onValueChange={handleToggleSniper}
                        trackColor={{ false: '#333', true: Colors.dark.primary }}
                        thumbColor={isSniping ? Colors.dark.secondary : '#f4f3f4'}
                    />
                </View>
                <TouchableOpacity
                    style={[styles.actionButton, ticket.soldOut && styles.actionButtonDisabled]}
                    onPress={() => onManualClick(ticket)}
                    disabled={ticket.soldOut}
                >
                    <Text style={styles.actionButtonText}>BUY NOW</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

interface PracticeSession {
    id: string;
    reactionTime: number; // milliseconds
    timestamp: Date;
    success: boolean;
}

function PracticeMode({ onClose }: { onClose: () => void }) {
    const [countdown, setCountdown] = useState<number | null>(null);
    const [isActive, setIsActive] = useState(false);
    const [reactionTime, setReactionTime] = useState<number | null>(null);
    const [practiceHistory, setPracticeHistory] = useState<PracticeSession[]>([]);
    const [bestTime, setBestTime] = useState<number | null>(null);
    const startTimeRef = useRef<number>(0);
    const countdownRef = useRef<NodeJS.Timeout | null>(null);

    const startPractice = () => {
        setReactionTime(null);
        setCountdown(3);
        setIsActive(false);

        // Random countdown between 2-5 seconds
        const randomDelay = 2000 + Math.random() * 3000;
        
        countdownRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev === null || prev <= 1) {
                    clearInterval(countdownRef.current!);
                    setIsActive(true);
                    startTimeRef.current = Date.now();
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                    return null;
                }
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                return prev - 1;
            });
        }, 1000);

        // Set random delay for practice start
        setTimeout(() => {
            if (countdownRef.current) {
                clearInterval(countdownRef.current);
            }
            setCountdown(null);
            setIsActive(true);
            startTimeRef.current = Date.now();
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        }, randomDelay);
    };

    const handleClick = () => {
        if (!isActive) return;

        const elapsed = Date.now() - startTimeRef.current;
        setReactionTime(elapsed);
        setIsActive(false);
        
        const session: PracticeSession = {
            id: Date.now().toString(),
            reactionTime: elapsed,
            timestamp: new Date(),
            success: elapsed < 500, // Success if under 500ms
        };

        setPracticeHistory((prev) => {
            const updated = [session, ...prev].slice(0, 10); // Keep last 10
            const best = Math.min(...updated.map((s) => s.reactionTime));
            setBestTime(best);
            return updated;
        });

        Haptics.notificationAsync(
            elapsed < 500
                ? Haptics.NotificationFeedbackType.Success
                : Haptics.NotificationFeedbackType.Warning
        );
    };

    useEffect(() => {
        return () => {
            if (countdownRef.current) {
                clearInterval(countdownRef.current);
            }
        };
    }, []);

    return (
        <View style={styles.practiceContainer}>
            <View style={styles.practiceHeader}>
                <Text style={styles.practiceTitle}>Practice Mode 🎯</Text>
                <TouchableOpacity onPress={onClose}>
                    <IconSymbol name="xmark.circle.fill" size={28} color={Colors.dark.text} />
                </TouchableOpacity>
            </View>

            <View style={styles.practiceContent}>
                <View style={styles.practiceStats}>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>Best Time</Text>
                        <Text style={styles.statValue}>
                            {bestTime ? `${bestTime}ms` : '--'}
                        </Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>Sessions</Text>
                        <Text style={styles.statValue}>{practiceHistory.length}</Text>
                    </View>
                </View>

                <View style={styles.practiceArea}>
                    {countdown !== null ? (
                        <View style={styles.countdownDisplay}>
                            <Text style={styles.countdownText}>{countdown}</Text>
                            <Text style={styles.countdownLabel}>Get ready...</Text>
                        </View>
                    ) : isActive ? (
                        <TouchableOpacity
                            style={[styles.practiceButton, styles.practiceButtonActive]}
                            onPress={handleClick}
                        >
                            <Text style={styles.practiceButtonText}>CLICK NOW! 🎯</Text>
                            <Text style={styles.practiceHint}>
                                Click as fast as you can!
                            </Text>
                        </TouchableOpacity>
                    ) : reactionTime !== null ? (
                        <View style={styles.resultDisplay}>
                            <Text style={styles.resultLabel}>Reaction Time</Text>
                            <Text
                                style={[
                                    styles.resultValue,
                                    reactionTime < 500 && styles.resultValueGood,
                                    reactionTime >= 500 && reactionTime < 1000 && styles.resultValueOk,
                                    reactionTime >= 1000 && styles.resultValueSlow,
                                ]}
                            >
                                {reactionTime}ms
                            </Text>
                            <Text style={styles.resultFeedback}>
                                {reactionTime < 500
                                    ? '🔥 Excellent! Ready for real drops!'
                                    : reactionTime < 1000
                                    ? '👍 Good! Keep practicing'
                                    : '💪 Needs work - try again!'}
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.instructionArea}>
                            <Text style={styles.instructionTitle}>Practice Your Speed</Text>
                            <Text style={styles.instructionText}>
                                Click "Start Practice" and wait for the button to appear. Click it as fast as you can when it lights up!
                            </Text>
                        </View>
                    )}

                    {!isActive && reactionTime === null && countdown === null && (
                        <TouchableOpacity style={styles.startButton} onPress={startPractice}>
                            <IconSymbol name="play.fill" size={24} color="#FFF" />
                            <Text style={styles.startButtonText}>Start Practice</Text>
                        </TouchableOpacity>
                    )}

                    {reactionTime !== null && (
                        <TouchableOpacity
                            style={styles.tryAgainButton}
                            onPress={() => {
                                setReactionTime(null);
                                setCountdown(null);
                                setIsActive(false);
                            }}
                        >
                            <Text style={styles.tryAgainText}>Try Again</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {practiceHistory.length > 0 && (
                    <View style={styles.historySection}>
                        <Text style={styles.historyTitle}>Recent Sessions</Text>
                        <ScrollView style={styles.historyList}>
                            {practiceHistory.map((session) => (
                                <View key={session.id} style={styles.historyItem}>
                                    <View style={styles.historyLeft}>
                                        <Text style={styles.historyTime}>
                                            {session.reactionTime}ms
                                        </Text>
                                        <Text style={styles.historyDate}>
                                            {session.timestamp.toLocaleTimeString()}
                                        </Text>
                                    </View>
                                    <View
                                        style={[
                                            styles.historyBadge,
                                            session.success && styles.historyBadgeSuccess,
                                        ]}
                                    >
                                        <IconSymbol
                                            name={session.success ? 'checkmark' : 'xmark'}
                                            size={16}
                                            color={session.success ? '#00FF00' : '#FF6B6B'}
                                        />
                                    </View>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                )}
            </View>
        </View>
    );
}

export default function SniperScreen() {
    const [tickets, setTickets] = useState<TicketSale[]>(MOCK_TICKET_SALES);
    const [showPracticeMode, setShowPracticeMode] = useState(false);
    const [sniperSettings, setSniperSettings] = useState<SniperSettings>({
        autoClick: false,
        notificationTime: 5,
        targetQuantity: 1,
    });

    const handleToggleSniper = (ticketId: string) => {
        // In real app, would save sniper preference to backend
        console.log('Toggled sniper for ticket:', ticketId);
    };

    const handleManualClick = async (ticket: TicketSale) => {
        if (ticket.soldOut) {
            Alert.alert('Sold Out', 'This ticket sale has ended.');
            return;
        }

        const now = new Date().getTime();
        const saleTime = ticket.saleTime.getTime();

        if (saleTime > now) {
            const minutesLeft = Math.floor((saleTime - now) / (1000 * 60));
            Alert.alert(
                'Not Yet!',
                `Sale hasn't started yet. ${minutesLeft} minute${minutesLeft !== 1 ? 's' : ''} remaining.`
            );
            return;
        }

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        
        try {
            if (ticket.link) {
                await openBrowserAsync(ticket.link);
            } else {
                Alert.alert('Error', 'Ticket link not available.');
            }
        } catch (error) {
            console.error('Error opening ticket link:', error);
            Alert.alert('Error', 'Could not open ticket link. Please try again.');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Ticket Sniper 🎯</Text>
                    <Text style={styles.headerSubtitle}>Ready? 3... 2... 1...</Text>
                </View>
                <View style={styles.headerButtons}>
                    <TouchableOpacity
                        style={styles.practiceButtonHeader}
                        onPress={() => setShowPracticeMode(true)}
                    >
                        <IconSymbol name="timer" size={20} color={Colors.dark.primary} />
                        <Text style={styles.practiceButtonHeaderText}>Practice</Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <IconSymbol name="gearshape.fill" size={24} color={Colors.dark.text} />
                    </TouchableOpacity>
                </View>
            </View>

            <Modal
                visible={showPracticeMode}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={() => setShowPracticeMode(false)}
            >
                <PracticeMode onClose={() => setShowPracticeMode(false)} />
            </Modal>

            <FlatList
                data={tickets}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TicketCard
                        ticket={item}
                        sniperSettings={sniperSettings}
                        onToggleSniper={handleToggleSniper}
                        onManualClick={handleManualClick}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <IconSymbol name="ticket.fill" size={64} color="#666" />
                        <Text style={styles.emptyTitle}>No Upcoming Sales</Text>
                        <Text style={styles.emptySubtitle}>
                            Check back later for new ticket drops!
                        </Text>
                    </View>
                }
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    practiceButtonHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: Colors.dark.primary + '20',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.dark.primary + '40',
    },
    practiceButtonHeaderText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.primary,
    },
    practiceContainer: {
        flex: 1,
        backgroundColor: Colors.dark.background,
        paddingTop: 60,
    },
    practiceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    practiceTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.dark.text,
    },
    practiceContent: {
        flex: 1,
        padding: 20,
    },
    practiceStats: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    statLabel: {
        fontSize: 12,
        color: '#888',
        marginBottom: 8,
        letterSpacing: 1,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.secondary,
    },
    practiceArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 300,
    },
    countdownDisplay: {
        alignItems: 'center',
    },
    countdownText: {
        fontSize: 72,
        fontWeight: 'bold',
        color: Colors.dark.primary,
        fontFamily: 'monospace',
    },
    countdownLabel: {
        fontSize: 16,
        color: '#888',
        marginTop: 12,
    },
    practiceButton: {
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#666',
    },
    practiceButtonActive: {
        backgroundColor: Colors.dark.primary,
        borderColor: Colors.dark.secondary,
        borderWidth: 6,
    },
    practiceButtonText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 12,
    },
    practiceHint: {
        fontSize: 14,
        color: '#FFF',
        opacity: 0.9,
    },
    instructionArea: {
        alignItems: 'center',
        padding: 20,
    },
    instructionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 12,
    },
    instructionText: {
        fontSize: 16,
        color: '#888',
        textAlign: 'center',
        lineHeight: 24,
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: Colors.dark.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 28,
        marginTop: 24,
    },
    startButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    resultDisplay: {
        alignItems: 'center',
        padding: 32,
    },
    resultLabel: {
        fontSize: 16,
        color: '#888',
        marginBottom: 12,
    },
    resultValue: {
        fontSize: 64,
        fontWeight: 'bold',
        fontFamily: 'monospace',
        marginBottom: 16,
    },
    resultValueGood: {
        color: '#00FF00',
    },
    resultValueOk: {
        color: Colors.dark.secondary,
    },
    resultValueSlow: {
        color: '#FF6B6B',
    },
    resultFeedback: {
        fontSize: 18,
        color: Colors.dark.text,
        fontWeight: '600',
        textAlign: 'center',
    },
    tryAgainButton: {
        marginTop: 24,
        paddingHorizontal: 24,
        paddingVertical: 12,
        backgroundColor: '#333',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#555',
    },
    tryAgainText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    historySection: {
        marginTop: 32,
        maxHeight: 200,
    },
    historyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 12,
    },
    historyList: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 12,
    },
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    historyLeft: {
        flex: 1,
    },
    historyTime: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 4,
    },
    historyDate: {
        fontSize: 12,
        color: '#666',
    },
    historyBadge: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
    },
    historyBadgeSuccess: {
        backgroundColor: '#00FF0020',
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
    ticketCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#333',
    },
    ticketCardActive: {
        borderColor: Colors.dark.primary,
        borderWidth: 2,
        backgroundColor: Colors.dark.primary + '10',
    },
    ticketHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    ticketHeaderLeft: {
        flexDirection: 'row',
        gap: 8,
        flexWrap: 'wrap',
    },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    categoryText: {
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    snipingBadge: {
        backgroundColor: Colors.dark.secondary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    snipingText: {
        color: '#000',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    soldOutBadge: {
        backgroundColor: '#666',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },
    soldOutText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    artistName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark.text,
        marginBottom: 4,
    },
    eventName: {
        fontSize: 16,
        color: '#AAA',
        marginBottom: 16,
    },
    ticketDetails: {
        gap: 8,
        marginBottom: 16,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    detailText: {
        fontSize: 14,
        color: '#888',
    },
    countdownSection: {
        backgroundColor: '#0A0A0A',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#333',
    },
    countdownSectionLabel: {
        fontSize: 12,
        color: '#888',
        marginBottom: 12,
        textAlign: 'center',
        letterSpacing: 1,
        fontWeight: 'bold',
    },
    countdownContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    countdownUnit: {
        alignItems: 'center',
        minWidth: 60,
    },
    countdownValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.dark.secondary,
        fontFamily: 'monospace',
    },
    countdownUrgent: {
        color: Colors.dark.primary,
    },
    countdownLabel: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
        letterSpacing: 1,
    },
    countdownExpired: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    countdownExpiredText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.dark.primary,
        letterSpacing: 2,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    sniperToggle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    sniperToggleLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    actionButton: {
        flex: 1,
        backgroundColor: Colors.dark.primary,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
    },
    actionButtonDisabled: {
        backgroundColor: '#444',
        opacity: 0.5,
    },
    actionButtonText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1,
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
    },
});
