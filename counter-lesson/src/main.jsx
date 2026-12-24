// ============================================================
// main.jsx — React-ı işə salan giriş nöqtəsi (entry point)
// ============================================================
// Bu fayl bütün layihədə bir dəfə işləyir.
// Vəzifəsi: React-ı HTML-in <div id="root"> elementinə "köklər".
// Adətən bu faylı dəyişmirsən — sadəcə App import edib render edirsən.
// ============================================================

// StrictMode — React-ın inkişaf rejimi aləti.
// İstifadəçi bunu görməz. Yalnız development zamanı:
//   - potensial problemlər haqqında konsol xəbərdarlıqları verir
//   - köhnəlmiş API-ların istifadəsini xəbər verir
//   - hər komponenti iki dəfə render edib yan təsirləri aşkar edir
import { StrictMode } from 'react'

// createRoot — React 18+ ilə gələn müasir render üsulu.
// HTML-dəki bir elementi götürüb React-ın "kök nöqtəsi" edir.
// Köhnə üsul "ReactDOM.render()" idi — artıq tövsiyə edilmir.
import { createRoot } from 'react-dom/client'

// Tailwind CSS-i yükləyən CSS faylını import edirik.
// Bu import olmadan Tailwind class-ları (flex, text-xl...) işləmir.
import './index.css'

// Öz yazdığımız App komponentini import edirik.
// .jsx uzantısını yazmaq məcburi deyil, amma aydınlıq üçün yazırıq.
import App from './App.jsx'

// document.getElementById('root') → index.html-dəki <div id="root"> tapılır
// createRoot(...)                  → həmin div React-ın idarəsinə verilir
// .render(...)                     → App komponenti həmin div-ə yazılır
//
// StrictMode — App-ı əhatə edir, xəta yoxlaması aktiv olur
// <App />    — bizim Counter App komponenti
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
