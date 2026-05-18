export interface SignupRequest {
  username: string;
  email: string;
  password: string;
  roles?: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  email: string;
  roles: string[];
}

export interface User {
  username: string;
  email: string;
  roles: string[];
}
