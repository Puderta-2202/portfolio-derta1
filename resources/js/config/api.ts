/**
 * API Configuration
 * 
 * Konfigurasi untuk koneksi API dengan Laravel backend
 */

export const API_CONFIG = {
  // Development configuration
  development: {
    baseURL: 'http://localhost:8000/api',
    timeout: 10000,
  },
  
  // Production configuration
  production: {
    baseURL: 'https://yourdomain.com/api', // Ganti dengan URL production Anda
    timeout: 15000,
  },
  
  // Staging configuration (optional)
  staging: {
    baseURL: 'https://staging.yourdomain.com/api',
    timeout: 12000,
  }
};

// Environment detection
// Dalam environment browser, kita tidak bisa detect NODE_ENV
// Jadi kita hardcode ke development untuk sekarang
export const CURRENT_ENV: keyof typeof API_CONFIG = 'development';

// Current configuration
export const currentConfig = API_CONFIG[CURRENT_ENV];

// Headers yang akan selalu dikirim
export const defaultHeaders = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  // Tambahkan headers lain jika diperlukan
  // 'X-Requested-With': 'XMLHttpRequest',
};

// Status codes yang dianggap berhasil
export const successStatusCodes = [200, 201, 202, 204];

// Error messages mapping
export const errorMessages = {
  400: 'Permintaan tidak valid',
  401: 'Tidak terotorisasi',
  403: 'Akses ditolak',
  404: 'Data tidak ditemukan',
  422: 'Data tidak valid',
  429: 'Terlalu banyak permintaan',
  500: 'Terjadi kesalahan server',
  502: 'Server tidak dapat dijangkau',
  503: 'Layanan tidak tersedia',
  504: 'Koneksi timeout',
} as const;

export type ErrorStatusCode = keyof typeof errorMessages;