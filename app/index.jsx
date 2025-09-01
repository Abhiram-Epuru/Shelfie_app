// app/index.jsx
import React, { useEffect } from 'react';
import { 
    View, 
    Text, 
    ImageBackground, 
    StyleSheet, 
    TouchableOpacity, 
    Dimensions,
    StatusBar 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './_layout';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function HomePage() {
    const router = useRouter();
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            router.replace('/dashboard');
        }
    }, [user]);

    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' }}
            style={styles.backgroundImage}
            resizeMode="cover"
        >
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <LinearGradient
                colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.7)']}
                style={styles.overlay}
            >
                <View style={styles.container}>
                    {/* Header Section */}
                    <View style={styles.headerSection}>
                        <Text style={styles.mainTitle}>Tourist Protection</Text>
                        <Text style={styles.subtitle}>
                            Your safety is our priority. Travel with confidence and peace of mind.
                        </Text>
                    </View>

                    {/* Features Section */}
                    <View style={styles.featuresSection}>
                        <View style={styles.feature}>
                            <Text style={styles.featureIcon}>🛡️</Text>
                            <Text style={styles.featureText}>24/7 Emergency Support</Text>
                        </View>
                        <View style={styles.feature}>
                            <Text style={styles.featureIcon}>📍</Text>
                            <Text style={styles.featureText}>Real-time Location Tracking</Text>
                        </View>
                        <View style={styles.feature}>
                            <Text style={styles.featureIcon}>🚨</Text>
                            <Text style={styles.featureText}>Instant Alert System</Text>
                        </View>
                    </View>

                    {/* Auth Buttons Section */}
                    <View style={styles.authSection}>
                        <TouchableOpacity 
                            style={styles.primaryButton} 
                            onPress={() => router.push('/signup')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.primaryButtonText}>Get Started</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                            style={styles.secondaryButton} 
                            onPress={() => router.push('/login')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.secondaryButtonText}>Already have an account? Sign In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </LinearGradient>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    backgroundImage: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
    },
    headerSection: {
        alignItems: 'center',
        marginTop: 40,
    },
    mainTitle: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 15,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        fontSize: 18,
        color: '#f0f0f0',
        textAlign: 'center',
        lineHeight: 26,
        marginBottom: 30,
        paddingHorizontal: 10,
    },
    featuresSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    feature: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginVertical: 8,
        borderRadius: 25,
        width: width * 0.85,
        backdropFilter: 'blur(10px)',
    },
    featureIcon: {
        fontSize: 24,
        marginRight: 15,
    },
    featureText: {
        fontSize: 16,
        color: '#ffffff',
        fontWeight: '500',
    },
    authSection: {
        alignItems: 'center',
    },
    primaryButton: {
        backgroundColor: '#FF6B6B',
        paddingVertical: 16,
        paddingHorizontal: 50,
        borderRadius: 30,
        marginBottom: 15,
        width: width * 0.8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    primaryButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: '#ffffff',
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '500',
    },
});