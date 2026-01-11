import { MatchCriteria, UserProfile } from '../constants/MockData';

/**
 * Calculate match score between two user profiles
 * Returns a score from 0-100
 */
export function calculateMatchScore(
    user1: UserProfile,
    user2: UserProfile,
    criteria?: MatchCriteria
): number {
    let score = 0;
    let factors = 0;

    // Distance factor (closer = higher score)
    if (user1.distance !== undefined && user2.distance !== undefined) {
        const avgDistance = (user1.distance + user2.distance) / 2;
        const distanceScore = Math.max(0, 100 - avgDistance * 20); // 0-100 based on distance
        score += distanceScore * 0.3; // 30% weight
        factors += 0.3;
    }

    // Favorite groups overlap (40% weight)
    const commonGroups = user1.favoriteGroups.filter((group) =>
        user2.favoriteGroups.includes(group)
    );
    const groupsScore =
        (commonGroups.length / Math.max(user1.favoriteGroups.length, user2.favoriteGroups.length)) * 100;
    score += groupsScore * 0.4;
    factors += 0.4;

    // Interests overlap (20% weight)
    const commonInterests = user1.interests.filter((interest) =>
        user2.interests.includes(interest)
    );
    const interestsScore =
        (commonInterests.length / Math.max(user1.interests.length, user2.interests.length)) * 100;
    score += interestsScore * 0.2;
    factors += 0.2;

    // Looking for compatibility (10% weight)
    if (user1.lookingFor === user2.lookingFor || user1.lookingFor === 'all' || user2.lookingFor === 'all') {
        score += 100 * 0.1;
    }
    factors += 0.1;

    // Normalize to 0-100
    return Math.min(100, Math.round(score / factors));
}

/**
 * Filter and sort profiles based on match criteria
 */
export function findMatches(
    currentUser: UserProfile,
    allProfiles: UserProfile[],
    criteria?: MatchCriteria
): UserProfile[] {
    // Filter out current user and calculate match scores
    const matches = allProfiles
        .filter((profile) => profile.id !== currentUser.id)
        .map((profile) => ({
            ...profile,
            matchScore: calculateMatchScore(currentUser, profile, criteria),
        }))
        .filter((profile) => {
            // Apply criteria filters
            if (criteria?.minMatchScore && (profile.matchScore || 0) < criteria.minMatchScore) {
                return false;
            }
            if (criteria?.maxDistance && (profile.distance || 0) > criteria.maxDistance) {
                return false;
            }
            if (
                criteria?.preferredGroups &&
                criteria.preferredGroups.length > 0 &&
                !profile.favoriteGroups.some((group) => criteria.preferredGroups!.includes(group))
            ) {
                return false;
            }
            return true;
        })
        .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)); // Sort by match score descending

    return matches;
}
