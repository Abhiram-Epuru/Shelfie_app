// app/dashboard.jsx
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    StatusBar,
    ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './_layout';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert(
            'Confirm Logout',
            'Are you sure you want to logout?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        const result = await logout();
                        if (result.success) {
                            router.replace('/');
                        }
                    },
                },
            ]
        );
    };

    const features = [
        {
            icon: 'shield-checkmark',
            title: 'Emergency Alert',
            description: 'Send instant alerts to emergency contacts',
            color: '#FF6B6B'
        },
        {
            icon: 'location',
            title: 'Live Location',
            description: 'Share your real-time location with family',
            color: '#4ECDC4'
        },
        {
            icon: 'call',
            title: 'Emergency Contacts',
            description: 'Quick access to emergency numbers',
            color: '#45B7D1'
        },
        {
            icon: 'medical',
            title: 'Medical Info',
            description: 'Store important medical information',
            color: '#96CEB4'
        }
    ];

    return (
        <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.container}
        >
            <StatusBar barStyle="light-content" />
            
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome back,</Text>
                    <Text style={styles.userName}>{user?.name || 'User'}</Text>
                </View>
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={24} color="#ffffff" />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Quick Status Card */}
                <View style={styles.statusCard}>
                    <View style={styles.statusHeader}>
                        <Text style={styles.statusTitle}>Safety Status</Text>
                        <View style={styles.statusIndicator}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>Safe</Text>
                        </View>
                    </View>
                    <Text style={styles.statusDescription}>
                        All systems are operational. You're protected and ready to travel.
                    </Text>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.quickActions}>
                        <TouchableOpacity style={[styles.quickAction, { backgroundColor: '#FF6B6B' }]}>
                            <Ionicons name="warning" size={24} color="#ffffff" />
                            <Text style={styles.quickActionText}>Send Alert</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.quickAction, { backgroundColor: '#4ECDC4' }]}>
                            <Ionicons name="location-sharp" size={24} color="#ffffff" />
                            <Text style={styles.quickActionText}>Share Location</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Features Grid */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Safety Features</Text>
                    <View style={styles.featuresGrid}>
                        {features.map((feature, index) => (
                            <TouchableOpacity key={index} style={styles.featureCard}>
                                <View style={[styles.featureIcon, { backgroundColor: feature.color }]}>
                                    <Ionicons name={feature.icon} size={24} color="#ffffff" />
                                </View>
                                <Text style={styles.featureTitle}>{feature.title}</Text>
                                <Text style={styles.featureDescription}>{feature.description}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Recent Activity */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Recent Activity</Text>
                    <View style={styles.activityCard}>
                        <Ionicons name="checkmark-circle" size={20} color="#4ECDC4" />
                        <View style={styles.activityContent}>
                            <Text style={styles.activityTitle}>Account Created</Text>
                            <Text style={styles.activityTime}>Just now</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
    },
    greeting: {
        fontSize: 16,
        color: '#ffffff',
        opacity: 0.8,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    logoutButton: {
        padding: 8,
    },
    content: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 20,
        paddingTop: 30,
    },
    statusCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    statusHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    statusIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#4ECDC4',
        marginRight: 6,
    },
    statusText: {
        fontSize: 14,
        color: '#4ECDC4',
        fontWeight: '600',
    },
    statusDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    quickAction: {
        flex: 1,
        backgroundColor: '#FF6B6B',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    quickActionText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
        marginTop: 8,
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    featureCard: {
        width: '48%',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    featureIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 6,
    },
    featureDescription: {
        fontSize: 12,
        color: '#666',
        lineHeight: 16,
    },
    activityCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    activityContent: {
        marginLeft: 12,
        flex: 1,
    },
    activityTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 2,
    },
    activityTime: {
        fontSize: 12,
        color: '#666',
    },
});