import { Linking } from 'react-native';

/**
 * Utility to track outbound link clicks and append UTM parameters for partner tracking.
 */
export const openTrackedLink = async (url: string, source: string, campaign: string) => {
    try {
        const urlObj = new URL(url);
        urlObj.searchParams.set('utm_source', 'kculture_app');
        urlObj.searchParams.set('utm_medium', source);
        urlObj.searchParams.set('utm_campaign', campaign);

        // TODO: Connect Firebase Analytics here
        console.log(`[Analytics] Tracking Outbound Link Click: ${urlObj.toString()}`);

        await Linking.openURL(urlObj.toString());
    } catch (error) {
        // Fallback if URL parsing fails (e.g., tel: links or mailto:)
        console.log(`[Analytics] Tracking Outbound Fallback Click: ${url}`);
        await Linking.openURL(url);
    }
};
