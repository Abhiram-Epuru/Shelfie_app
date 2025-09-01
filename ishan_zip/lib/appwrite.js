// lib/appwrite.js
import { Client, Account, ID } from 'appwrite';

const client = new Client();

// Replace with your Appwrite project details
client
    .setEndpoint('https://fra.cloud.appwrite.io/v1')  // ✅ Base API endpoint only
    .setProject('68b56ccc000c1f3f9c5e'); 

export const account = new Account(client);
export { ID };

// Auth functions
export const authService = {
    // Create account
    async createAccount(email, password, name) {
        try {
            const userAccount = await account.create(ID.unique(), email, password, name);
            if (userAccount) {
                // Automatically login after signup
                return this.login(email, password);
            } else {
                return userAccount;
            }
        } catch (error) {
            throw error;
        }
    },

    // Login with email and password
    async login(email, password) {
        try {
            return await account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    },

    // Login with Google OAuth
    async loginWithGoogle() {
        try {
            return account.createOAuth2Session('google', 'http://localhost:8081/dashboard', 'http://localhost:8081/login');
        } catch (error) {
            throw error;
        }
    },

    // Get current user
    async getCurrentUser() {
        try {
            return await account.get();
        } catch (error) {
            return null;
        }
    },

    // Logout
    async logout() {
        try {
            return await account.deleteSessions();
        } catch (error) {
            throw error;
        }
    }
};