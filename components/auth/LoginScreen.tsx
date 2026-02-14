import { auth } from '@/config/firebaseConfig';
import firebaseAuth from '@react-native-firebase/auth'; // Import module to access statics like GoogleAuthProvider
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Globe, Mail, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from './AuthContext';

GoogleSignin.configure({
    webClientId: '764116991788-15tcn99cjushhj82n85ge4fao9bh5sok.apps.googleusercontent.com',
});

export default function LoginScreen({ onClose }: { onClose?: () => void }) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { user } = useAuth();

    const handleAnonymousLogin = async () => {
        setLoading(true);
        try {
            await auth.signInAnonymously();
            if (onClose) onClose();
        } catch (error: any) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            await GoogleSignin.hasPlayServices();
            const { data } = await GoogleSignin.signIn();
            const idToken = data?.idToken;
            if (!idToken) throw new Error('No ID token found');

            const googleCredential = firebaseAuth.GoogleAuthProvider.credential(idToken);
            await auth.signInWithCredential(googleCredential);
            if (onClose) onClose();
        } catch (error: any) {
            if (error.code === 'SIGN_IN_CANCELLED') {
                // user cancelled the login flow
            } else if (error.code === 'IN_PROGRESS') {
                // operation (e.g. sign in) is in progress already
            } else if (error.code === 'PLAY_SERVICES_NOT_AVAILABLE') {
                // play services not available or outdated
                Alert.alert('Error', 'Google Play Services not available');
            } else {
                // some other error happened
                console.error(error);
                Alert.alert('Login Failed', error.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleEmailLogin = async () => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email');
            return;
        }
        setLoading(true);
        try {
            const actionCodeSettings = {
                url: 'https://studio-7809189829-1bbe1.firebaseapp.com/login',
                handleCodeInApp: true,
                iOS: {
                    bundleId: 'com.findhalal.kpop',
                },
                android: {
                    packageName: 'com.findhalal.kpop',
                    installApp: true,
                    minimumVersion: '12',
                },
            };
            await auth.sendSignInLinkToEmail(email, actionCodeSettings);
            Alert.alert('Check your email', 'We sent you a login link!');
            if (onClose) onClose();
        } catch (error: any) {
            console.log(error);
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    if (user && onClose) {
        return (
            <View className="flex-1 justify-center items-center p-6 bg-white">
                <Text className="text-xl font-headline mb-4">You are logged in!</Text>
                <TouchableOpacity
                    onPress={onClose}
                    className="bg-primary px-6 py-3 rounded-full"
                >
                    <Text className="text-white font-bold">Close</Text>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <View className="flex-1 justify-center p-6 bg-white">
            {onClose && (
                <TouchableOpacity onPress={onClose} className="absolute top-12 right-6 z-10 p-2 bg-gray-100 rounded-full">
                    <X size={24} color="#000" />
                </TouchableOpacity>
            )}

            <View className="items-center mb-8">
                <View className="w-20 h-20 bg-primary/20 rounded-full items-center justify-center mb-4">
                    <Globe size={40} color="#E11D48" />
                </View>
                <Text className="text-3xl font-headline font-bold text-center mb-2">Welcome Back</Text>
                <Text className="text-gray-500 font-body text-center">Join the K-Culture community</Text>
            </View>

            <View className="space-y-4">
                <View>
                    <Text className="mb-2 font-semibold">Email</Text>
                    <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
                        <Mail size={20} color="gray" className="mr-3" />
                        <TextInput
                            placeholder="name@example.com"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            className="flex-1 font-body"
                        />
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleEmailLogin}
                    disabled={loading}
                    className="bg-primary h-12 rounded-xl items-center justify-center shadow-sm"
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-lg">Send Login Link</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={handleGoogleLogin}
                    disabled={loading}
                    className="bg-white border border-gray-300 h-12 rounded-xl items-center justify-center flex-row mt-4"
                >
                    <Image
                        source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" }}
                        style={{ width: 24, height: 24, marginRight: 12 }}
                        contentFit="contain"
                    />
                    <Text className="font-semibold text-gray-700">Continue with Google</Text>
                </TouchableOpacity>

                <View className="flex-row items-center my-4">
                    <View className="flex-1 h-[1px] bg-gray-200" />
                    <Text className="mx-4 text-gray-400">or</Text>
                    <View className="flex-1 h-[1px] bg-gray-200" />
                </View>

                <TouchableOpacity
                    onPress={handleAnonymousLogin}
                    disabled={loading}
                    className="bg-white border border-gray-300 h-12 rounded-xl items-center justify-center flex-row"
                >
                    <Text className="font-semibold text-gray-700">Continue as Guest (Demo)</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
