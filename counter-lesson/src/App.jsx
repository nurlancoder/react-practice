// useState — React-ın built-in "hook"-u.
// Komponent içərisindəki dəyişəni yadda saxlayır.
// Bu dəyər dəyişəndə React avtomatik ekranı yeniləyir.
import { useState } from 'react';

// "export default" — bu komponenti başqa fayllar (main.jsx) import edə bilsin deyə.
// Hər faylda yalnız bir "export default" ola bilər.
export default function App() {

  // useState(0) — başlanğıc dəyər 0-dır.
  //
  // Bu sətir 2 dəyər qaytarır (array destructuring):
  //   sayi    → hazırki rəqəm. JSX-də {sayi} ilə oxuyuruq.
  //   setSayi → rəqəmi dəyişdirən funksiya. Çağırdıqda React yenidən render edir.
  //
  // NİYƏ useState? — Adi "let sayi = 0" yazsaydıq React dəyişikliyi görmürdü,
  // ekran yenilənmirdi. useState ilə dəyişəndə avtomatik yenilənir.
  const [sayi, setSayi] = useState(0);

  // JSX — HTML-ə bənzər sintaksis. React bunu real DOM elementlərinə çevirir.
  // Bütün JSX mütləq bir kök element içinə yerləşdirliməlidir (burada <div>).
  return (
    // Tailwind class-larının izahı:
    //   flex          → display: flex (uşaq elementləri yan-yana/sıraya düzür)
    //   flex-col      → flex-direction: column (şaquli sıra)
    //   items-center  → align-items: center (üfüqi ortada)
    //   justify-center→ justify-content: center (şaquli ortada)
    //   min-h-screen  → minimum-height: 100vh (tam ekran hündürlüyü)
    //   gap-8         → hər iki element arasında 32px boşluq
    <div className="flex flex-col items-center justify-center min-h-screen gap-8">

      {/* ── Rəqəm göstərilən blok ── */}
      {/* text-center → içindəkiləri ortaya hizalayır */}
       <div className="text-center">

        {/* {sayi} → fiqurlu mötərizə JSX-də JavaScript dəyər göstərməyə yarayır.
            sayi dəyişəni nə olarsa, buraya yazılır (0, 1, −3...).
            text-8xl   → font-size: 6rem (≈96px) — çox böyük
            font-medium→ font-weight: 500 (orta qalınlıq)  */}
        <p className="text-8xl font-medium">{sayi}</p>

        {/* Rəqəmin altındakı "sayğac" yazısı.
            text-gray-400 → açıq boz rəng (#9ca3af)
            mt-2          → margin-top: 8px (üstdən boşluq)  */}
        <p className="text-gray-400 mt-2">sayğac</p>

      </div>

      {/* ── Düymələr bloku ── */}
      {/* flex        → yan-yana düzür
          items-center→ şaquli ortada hizalayır
          gap-4       → düymələr arası 16px boşluq  */}
      <div className="flex items-center gap-4">

        {/* ── AZALT düyməsi (−) ──
            onClick={() => setSayi(sayi - 1))
              → istifadəçi basanda çağrılır
              → sayi-dən 1 çıxarır (məs. 3 → 2)
              → () => ... ox funksiyasıdır; birbaşa setSayi(sayi-1) yazsaydıq
                səhifə yüklənəndə özü çağrılardı (bug!)

            Tailwind:
              w-12 h-12    → 48×48px kvadrat
              rounded-full → border-radius: 9999px (tam dairə)
              border       → 1px solid kənar
              border-gray-300 → kənar rəngi açıq boz
              text-xl      → font-size: 1.25rem
              hover:bg-gray-100 → üzərinə gələndə arxa fon açıq boz olur  */}
        <button
          onClick={() => setSayi(sayi - 1)}
          className="w-12 h-12 rounded-full border border-gray-300 text-xl hover:bg-gray-100"
        >
          −
        </button>

        {/* ── SIFIRLA düyməsi ──
            setSayi(0) → sayi-i birbaşa 0-a qaytarır.
            "sayi - sayi" kimi deyil, sabit 0 veririk — daha sadə və etibarlı.

            Tailwind:
              px-5   → padding-left/right: 20px (geniş düymə)
              h-9    → height: 36px (−/+ düymələrindən bir az alçaq)
              text-sm → font-size: 14px
              text-gray-500 → orta boz rəng  */}
        <button
          onClick={() => setSayi(0)}
          className="px-5 h-9 rounded-full border border-gray-300 text-sm text-gray-500 hover:bg-gray-100"
        >
          Sıfırla
        </button>

        {/* ── ARTIР düyməsi (+) ──
            setSayi(sayi + 1) → sayi-ə 1 əlavə edir (məs. 2 → 3)
            Dizayn "−" düyməsi ilə eynidir — simmetrik görünüş üçün  */}
        <button
          onClick={() => setSayi(sayi + 1)}
          className="w-12 h-12 rounded-full border border-gray-300 text-xl hover:bg-gray-100"
        >
          +
        </button>

      </div>

    </div>
  );
}
