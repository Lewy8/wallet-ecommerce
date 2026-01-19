import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

export interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: string;
    stock: number;
    category_id: number;
    category?: Category;
    images: string[];
    video_url?: string | null;
    is_active: boolean;
    is_featured: boolean;
    created_at: string;
    updated_at: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    image: string | null;
}

export interface OrderData {
    customer_name: string;
    customer_email?: string;
    customer_phone?: string;
    items: {
        product_id: number;
        quantity: number;
        price: number;
    }[];
    total_price: number;
    notes?: string;
}

export const getProducts = async (params?: any) => {
    const response = await api.get('/products', { params });
    return response.data;
};

export const getProduct = async (slug: string) => {
    const response = await api.get(`/products/${slug}`);
    return response.data;
};

export const getCategories = async () => {
    const response = await api.get('/categories');
    return response.data;
};

export const createOrder = async (data: OrderData) => {
    const response = await api.post('/orders', data);
    return response.data;
};

export const getImageUrl = (path: string | null) => {
    if (!path) return '/placeholder.png'; // Or some placeholder
    if (path.startsWith('http')) return path;
    return `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${path}`;
};

export default api;
