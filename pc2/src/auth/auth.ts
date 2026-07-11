export interface RegisterBody {
  name: string;
  lastname?: string;
  email: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  lastname?: string;
  email: string;
  passwordHash: string;
}

export interface SafeUser {
  id: string;
  name: string;
  lastname?: string;
  email: string;
}
