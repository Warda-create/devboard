// services/authService.ts

import {
  User,
  LoginInput,
  SignupInput,
  AuthResponse,
} from "@/types";

import { generateId } from "@/utils/formatDate";
import { STORAGE_KEYS } from "@/utils/constants";

const MOCK_USERS: User[] = [
  {
    id: "user_1",
    name: "Alex Morgan",
    email: "alex@devboard.io",
    role: "admin",
    createdAt: "2024-01-15T08:00:00Z",
  },
];

function setAuthCookie(token: string) {
  if (typeof document !== "undefined") {
    document.cookie = `devboard_token=${token}; path=/; max-age=86400`;
  }
}

function clearAuthCookie() {
  if (typeof document !== "undefined") {
    document.cookie =
      "devboard_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
  }
}

export async function loginUser(
  input: LoginInput
): Promise<AuthResponse> {
  await new Promise((res) => setTimeout(res, 800));

  const user = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === input.email.toLowerCase()
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const token = `fake_token_${user.id}_${Date.now()}`;

  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);

  setAuthCookie(token);

  return {
    user,
    token,
  };
}

export async function signupUser(
  input: SignupInput
): Promise<AuthResponse> {
  await new Promise((res) => setTimeout(res, 800));

  const exists = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === input.email.toLowerCase()
  );

  if (exists) {
    throw new Error("User already exists");
  }

  const newUser: User = {
    id: generateId(),
    name: input.name,
    email: input.email,
    role: "member",
    createdAt: new Date().toISOString(),
  };

  MOCK_USERS.push(newUser);

  const token = `fake_token_${newUser.id}_${Date.now()}`;

  localStorage.setItem(
    STORAGE_KEYS.USER,
    JSON.stringify(newUser)
  );

  localStorage.setItem(STORAGE_KEYS.TOKEN, token);

  setAuthCookie(token);

  return {
    user: newUser,
    token,
  };
}

export function getCurrentUser(): User | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.USER);

    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.TOKEN);

  clearAuthCookie();
}