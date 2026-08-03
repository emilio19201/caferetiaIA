// types/index.ts

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: 'admin' | 'barista' | 'mesero' | 'cliente';
  imagen?: string;
  activo?: boolean;
  created_at?: string;
}

export interface Categoria {
  id: number;
  nombre: string;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  imagen?: string;
  activo: boolean;
  categoria_id: number;
  categoria?: Categoria;
}

export interface DetalleOrden {
  id: number;
  producto_id: number;
  cantidad: number;
  precio: number;
  subtotal: number;
  producto?: Producto;
}

export interface Orden {
  id: number;
  usuario_id: number;
  fecha: string;
  estado: 'Pendiente' | 'Preparando' | 'Lista' | 'Entregada' | 'Cancelada';
  total: number;
  usuario?: Usuario;
  detalles?: DetalleOrden[];
}

export interface LoginResponse {
  success: boolean;
  message: string;
  usuario?: Usuario;
}

export interface ProductFormData {
  nombre: string;
  categoria_id: number;
  precio: number;
  descripcion?: string;
  stock: number;
  imagen?: string | null;
}

export interface UserFormData {
  nombre: string;
  correo: string;
  rol: 'admin' | 'barista' | 'mesero' | 'cliente';
  imagen?: string | null;
}