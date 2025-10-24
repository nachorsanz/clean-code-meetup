// Types for Real Cases examples

export interface Order {
  id: string;
  items: OrderItem[];
  customer: Customer;
  subtotal?: number;
  tax?: number;
  total?: number;
  status?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
}

export interface OrderWithTotals extends Order {
  subtotal: number;
  tax: number;
  total: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  status?: string;
  deleted?: boolean;
  verified?: boolean;
  subscription?: string;
  age?: number;
  s?: number;
  q?: number;
}

export interface CreateUserDTO {
  fullName: string;
  email: string;
}

export interface ApiUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  status: string;
}

export interface ApiCreateUser {
  first_name: string;
  last_name: string;
  email: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResult {
  user: User;
  token: string;
}

export interface RequestConfig {
  headers?: Record<string, string>;
  method?: string;
  body?: any;
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "HttpError";
  }
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

export class AuthenticationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthenticationError";
  }
}


