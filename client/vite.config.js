import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config(); // ✅ assumes file is named `.env`

export default defineConfig({
  plugins: [react()],
  
});
