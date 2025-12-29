type Environment = 'development' | 'staging' | 'production';

const getEnvironment = (): Environment => {
  const mode = import.meta.env.MODE;
  
  if (mode === 'production') return 'production';
  if (mode === 'staging') return 'staging';
  return 'development';
};

export const ENV: Environment = getEnvironment();

const BASE_URLS = {
  development: import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api/v1',
  staging: import.meta.env.VITE_BASE_URL || 'https://staging.loventia.metronique.com/api/v1',
  production: import.meta.env.VITE_BASE_URL || 'https://loventia.metronique.com/api/v1',
} as const;

export const BASE_URL = BASE_URLS[ENV];

export const API_CONFIG = {
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
} as const;

export const ENV_CONFIG = {
  apiUrl: BASE_URL,
  
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  
  imageKitUrl: import.meta.env.VITE_IMAGEKIT_URL || '',
  imageKitPublicKey: import.meta.env.VITE_IMAGEKIT_PUBLIC_KEY || '',
  
  cloudflareAccountId: import.meta.env.VITE_CLOUDFLARE_ACCOUNT_ID || '',
  cloudflareStreamUrl: import.meta.env.VITE_CLOUDFLARE_STREAM_URL || '',
  
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  githubClientId: import.meta.env.VITE_GITHUB_CLIENT_ID || '',
  linkedinClientId: import.meta.env.VITE_LINKEDIN_CLIENT_ID || '',
  
  socketUrl: import.meta.env.VITE_SOCKET_URL || BASE_URL.replace('/api/v1', ''),
  
  isDevelopment: ENV === 'development',
  isStaging: ENV === 'staging',
  isProduction: ENV === 'production',
  
  enableDebug: import.meta.env.VITE_ENABLE_DEBUG === 'true' || ENV === 'development',
} as const;

export const validateEnv = () => {
  const required = [
    'VITE_BASE_URL',
  ];
  
  const missing = required.filter(key => !import.meta.env[key]);
  
  if (missing.length > 0 && ENV === 'production') {
    console.error('Missing required environment variables:', missing);
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

if (ENV_CONFIG.isDevelopment) {
  console.log('Loventia Environment:', ENV);
  console.log('API Base URL:', BASE_URL);
}

export default ENV_CONFIG;