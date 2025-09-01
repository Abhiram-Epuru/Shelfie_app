// app/_layout.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { authService } from '../lib/appwrite';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default function RootLayout() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuthUser();
    }, []);

    const checkAuthUser = async () => {
        try {
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
        } catch (error) {
            console.log('No authenticated user:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const session = await authService.login(email, password);
            const userData = await authService.getCurrentUser();
            setUser(userData);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const signup = async (userData) => {
        try {
            const session = await authService.createAccount(
                userData.email, 
                userData.password, 
                userData.name
            );
            const user = await authService.getCurrentUser();
            setUser(user);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
            setUser(null);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const value = {
        user,
        login,
        signup,
        logout,
        loading
    };

    if (loading) {
        return null; // You can add a loading spinner here
    }

    return (
        <AuthContext.Provider value={value}>
            <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen name="signup" options={{ headerShown: false }} />
                <Stack.Screen name="dashboard" options={{ headerShown: false }} />
            </Stack>
        </AuthContext.Provider>
    );
}