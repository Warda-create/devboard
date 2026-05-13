"use client";

import { useState, useEffect, useCallback } from "react";

import {
  LoginInput,
  SignupInput,
  AuthState,
} from "@/types";

import {
  loginUser,
  signupUser,
  logoutUser,
  getCurrentUser,
} from "@/services/authService";

import { useToastStore } from "@/store/toastStore";

export function useAuth() {
  const { showToast } = useToastStore();

  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const user = getCurrentUser();

    setState({
      user,
      isAuthenticated: user !== null,
      isLoading: false,
    });
  }, []);

  const login = useCallback(
    async (input: LoginInput) => {
      try {
        setState((prev) => ({
          ...prev,
          isLoading: true,
        }));

        const { user } = await loginUser(input);

        setState({
          user,
          isAuthenticated: true,
          isLoading: false,
        });

        showToast({
          message: "Login successful 🎉",
          type: "success",
        });

        return user;
      } catch (error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
        }));

        showToast({
          message:
            error instanceof Error
              ? error.message
              : "Login failed",
          type: "error",
        });

        throw error;
      }
    },
    [showToast]
  );

  const signup = useCallback(
    async (input: SignupInput) => {
      try {
        setState((prev) => ({
          ...prev,
          isLoading: true,
        }));

        const { user } = await signupUser(input);

        setState({
          user,
          isAuthenticated: true,
          isLoading: false,
        });

        showToast({
          message: "Account created successfully 🎉",
          type: "success",
        });

        return user;
      } catch (error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
        }));

        showToast({
          message:
            error instanceof Error
              ? error.message
              : "Signup failed",
          type: "error",
        });

        throw error;
      }
    },
    [showToast]
  );

  const logout = useCallback(() => {
    logoutUser();

    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });

    showToast({
      message: "Logged out successfully",
      type: "info",
    });
  }, [showToast]);

  return {
    ...state,
    login,
    signup,
    logout,
  };
}