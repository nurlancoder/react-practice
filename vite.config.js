// ============================================================
// vite.config.js — Vite build alətinin konfiqurasiyası
// ============================================================
// Vite — React layihəsini işlədən, build edən alətdir.
// "npm run dev" əmri bu faylı oxuyub layihəni başladır.
// ============================================================

// defineConfig — Vite-in helper funksiyası.
// Birbaşa {} yazsaq da işləyir, amma defineConfig ilə
// tip dəstəyi (VS Code kod tamamlama) aktiv olur.
import { defineConfig } from 'vite'

// @vitejs/plugin-react — JSX dəstəyi üçün lazımdır.
// Onsuz .jsx fayllarındakı HTML kimi görünən kod işləməz.
import react from '@vitejs/plugin-react'

// @tailwindcss/vite — Tailwind CSS-i Vite ilə birləşdirir.
// Bu plugin Tailwind class-larını tarayıb yalnız istifadə olunanları
// CSS-ə çevirir — final fayl kiçik olur.
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),       // JSX → JavaScript çevrilməsi (App.jsx-i işlədə bilmək üçün)
    tailwindcss(), // Tailwind class-larını CSS-ə çevirir (flex, text-xl, gap-4...)
  ],
})
