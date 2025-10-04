import { useAuthStore } from "@state/authStore";
import { tokenStorage } from "@state/storage";
import { BASE_URL } from "./config";
import axios from "axios";
import { resetAndNavigate } from "@utils/NavigationUtils";

export const refresh_token = async () => {
    try {
      const refreshToken = tokenStorage.getString('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
  
      const response = await axios.post(`${BASE_URL}/refresh-token`, 
        { refreshToken },
        { timeout: 10000 }
      );
  
      if (!response.data?.accessToken) {
        throw new Error('Invalid refresh response');
      }
  
      // Store new tokens
      tokenStorage.set('accessToken', response.data.accessToken);
      if (response.data.refreshToken) {
        tokenStorage.set('refreshToken', response.data.refreshToken);
      }
  
      return response.data.accessToken;
  
    } catch (error) {
      console.error('Refresh token failed:', error);
      tokenStorage.clearAll();
      resetAndNavigate('CustomerLogin');
      throw error; // Important to re-throw
    }
  };
  
  export const customerLogin = async (phone: string) => {
    try {
      // Clear existing tokens first
      tokenStorage.delete('accessToken');
      tokenStorage.delete('refreshToken');
  
      const response = await axios.post(
        `${BASE_URL}/customer/login`,
        { phone },
        { timeout: 10000 }
      );
  
      if (!response.data?.accessToken || !response.data?.refreshToken) {
        throw new Error('Invalid login response');
      }
  
      // Store tokens
      tokenStorage.set('accessToken', response.data.accessToken);
      tokenStorage.set('refreshToken', response.data.refreshToken);
  
      // Update user state
      const { setUser } = useAuthStore.getState();
      setUser(response.data.customer);
  
      return response.data.customer;
  
    } catch (error) {
      console.error('Login failed:', error);
      tokenStorage.clearAll();
      throw error; // Re-throw for error handling in UI
    }
  };

  export const customerLogout = () => {
    tokenStorage.clearAll();
    const { setUser } = useAuthStore.getState();
    setUser(null);
    resetAndNavigate('CustomerLogin');
  }