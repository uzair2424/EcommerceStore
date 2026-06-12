import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  addresses: Address[];
  orders: Order[];
  loyaltyPoints: number;
}

export interface Address {
  id: number;
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: CartItem[];
  total: number;
  trackingNumber?: string;
  shippingAddress: Address;
}

interface AppState {
  cart: CartItem[];
  wishlist: number[];
  user: User | null;
  isAuthenticated: boolean;
  darkMode: boolean;
  currency: string;
  language: string;
  searchQuery: string;
  recentlyViewed: number[];
  notifications: Notification[];
  couponCode: string;
  couponDiscount: number;
}

interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
  timestamp: number;
}

type Action =
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_WISHLIST'; payload: number }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_CURRENCY'; payload: string }
  | { type: 'SET_LANGUAGE'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'ADD_RECENTLY_VIEWED'; payload: number }
  | { type: 'ADD_NOTIFICATION'; payload: Omit<Notification, 'id' | 'timestamp'> }
  | { type: 'REMOVE_NOTIFICATION'; payload: number }
  | { type: 'APPLY_COUPON'; payload: { code: string; discount: number } }
  | { type: 'REMOVE_COUPON' };

const initialState: AppState = {
  cart: [],
  wishlist: [],
  user: null,
  isAuthenticated: false,
  darkMode: false,
  currency: 'USD',
  language: 'en',
  searchQuery: '',
  recentlyViewed: [],
  notifications: [],
  couponCode: '',
  couponDiscount: 0,
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex(
        item => item.product.id === action.payload.product.id
      );
      if (existingIndex >= 0) {
        const newCart = [...state.cart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + action.payload.quantity,
        };
        return { ...state, cart: newCart };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload.product, quantity: action.payload.quantity }],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload),
      };
    case 'UPDATE_CART_QUANTITY': {
      const newCart = state.cart.map(item =>
        item.product.id === action.payload.productId
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item
      );
      return { ...state, cart: newCart };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [], couponCode: '', couponDiscount: 0 };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.payload);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter(id => id !== action.payload)
          : [...state.wishlist, action.payload],
      };
    }
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_CURRENCY':
      return { ...state, currency: action.payload };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'ADD_RECENTLY_VIEWED': {
      const viewed = state.recentlyViewed.filter(id => id !== action.payload);
      return { ...state, recentlyViewed: [action.payload, ...viewed].slice(0, 10) };
    }
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [
          ...state.notifications,
          { ...action.payload, id: Date.now(), timestamp: Date.now() },
        ],
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    case 'APPLY_COUPON':
      return { ...state, couponCode: action.payload.code, couponDiscount: action.payload.discount };
    case 'REMOVE_COUPON':
      return { ...state, couponCode: '', couponDiscount: 0 };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Auto-remove notifications after 3 seconds
  useEffect(() => {
    if (state.notifications.length > 0) {
      const timer = setTimeout(() => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: state.notifications[0].id });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state.notifications]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export function useCart() {
  const { state, dispatch } = useApp();
  
  const addToCart = (product: Product, quantity = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { message: `${product.name} added to cart!`, type: 'success' } });
  };
  
  const removeFromCart = (productId: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };
  
  const updateQuantity = (productId: number, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId, quantity } });
  };
  
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  
  const cartTotal = state.cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  );
  
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  
  return { cart: state.cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount };
}

export function useWishlist() {
  const { state, dispatch } = useApp();
  
  const toggleWishlist = (productId: number) => {
    dispatch({ type: 'TOGGLE_WISHLIST', payload: productId });
  };
  
  const isInWishlist = (productId: number) => state.wishlist.includes(productId);
  
  return { wishlist: state.wishlist, toggleWishlist, isInWishlist };
}
