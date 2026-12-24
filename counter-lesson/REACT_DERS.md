# React — Birinci Dərs (Tam Bələdçi)

> Bu dərs Counter App layihəsi üzərindən yazılmışdır. Hər konsept real kod nümunəsi ilə izah edilir.

---

## Mündəricat

1. [Node.js yüklə](#1-nodejs-yüklə)
2. [İlk React layihəsini yarat](#2-i̇lk-react-layihəsini-yarat)
3. [Layihənin quruluşu — nə nədir?](#3-layihənin-quruluşu--nə-nədir)
4. [index.html — hər şeyin başladığı yer](#4-indexhtml--hər-şeyin-başladığı-yer)
5. [main.jsx — React-ı işə salan fayl](#5-mainjsx--reactı-işə-salan-fayl)
6. [JSX nədir?](#6-jsx-nədir)
7. [Komponent nədir?](#7-komponent-nədir)
8. [Tailwind CSS — sürətli dizayn](#8-tailwind-css--sürətli-dizayn)
9. [useState — yadda saxlamaq, dəyişmək](#9-usestate--yadda-saxlamaq-dəyişmək)
10. [Event — istifadəçi hərəkəti](#10-event--istifadəçi-hərəkəti)
11. [Counter App-in tam kodu — sətir-sətir izah](#11-counter-appın-tam-kodu--sətir-sətir-izah)
12. [Ümumi axın — brauzerə qədər nə baş verir?](#12-ümumi-axın--brauzerə-qədər-nə-baş-verir)
13. [Yadda saxla — Ən çox edilən səhvlər](#13-yadda-saxla--ən-çox-edilən-səhvlər)

---

## 1. Node.js yüklə

React layihəsi çalışmaq üçün Node.js lazımdır. Node.js JavaScript-i kompüterindəki terminaldə işlədən mühitdir. Onsuz `npm` əmrləri işləmir.

### Addımlar

1. Brauzerdə **nodejs.org** aç
2. **"Download Node.js"** düyməsinə bas (LTS versiyasını seç — daha sabit olur)
3. `.msi` faylı yüklənəcək — aç, **Növbəti → Növbəti → Quraşdır** de
4. Quraşdırma bitəndən sonra VS Code-u aç, terminal aç (`Ctrl + ~`) və yaz:

```
npm --version
```

Əgər nömrə çıxarsa (məs. `11.6`) — Node.js düzgün quraşdırılıb. Əgər `command not found` yazarsa — VS Code-u yenidən başlat.

---

## 2. İlk React layihəsini yarat

### Addımlar

**1. Boş qovluq yarat**

Masaüstündə `react-dersim` adlı bir qovluq yarat. VS Code-u aç, `File → Open Folder` ilə həmin qovluğu aç.

**2. Terminal aç**

VS Code-da: `Terminal → New Terminal` (yuxarı menyu). Aşağıda qara pəncərə açılır.

**3. React layihəsini yarat**

```bash
npm create vite@latest . -- --template react
```

> Nöqtə (`.`) — "bu qovluğa quraşdır" deməkdir. Soruşarsa `y` yaz (bəli).

**4. Paketləri yüklə**

```bash
npm install
```

Bu əmr `package.json`-da adları yazılmış bütün kitabxanaları (React, Tailwind və s.) `node_modules` qovluğuna yükləyir.

**5. Layihəni işə sal**

```bash
npm run dev
```

Brauzerə `localhost:5173` yaz. React-ın ilk ekranını görəcəksən!

---

## 3. Layihənin quruluşu — nə nədir?

Layihəni açanda belə bir quruluş görəcəksən:

```
layihə-qovluğu/
├── public/              ← şəkillər, ikonlar
├── src/                 ← BÜTÜN KODUN BURADADIR
│   ├── App.jsx          ← əsas komponent
│   ├── main.jsx         ← React-ı işə salan fayl
│   ├── App.css          ← App komponentinin CSS-i
│   └── index.css        ← ümumi CSS (Tailwind buradan yüklənir)
├── index.html           ← brauzerə gedən yeganə HTML fayl
├── vite.config.js       ← Vite-in konfiqurasiyası
├── package.json         ← layihənin pasportu
└── node_modules/        ← yüklənmiş kitabxanalar (GitHub-a göndərilmir!)
```

### Hər qovluğun / faylın mənası

| Fayl / Qovluq | Nə işə yarar |
|---|---|
| `src/` | Bütün React kodun buradadır. Yeni komponentlər, CSS — hamısı burada yaranır. |
| `src/App.jsx` | Brauzerda gördüyün hər şey buradan gəlir. Başlanğıc komponent. |
| `src/main.jsx` | React-ı işə salır. `App` komponentini götürüb HTML-ə yapışdırır. |
| `src/index.css` | Tailwind-i buradan yükləyirik. Ümumi stillər də bura yazılır. |
| `index.html` | Brauzer yalnız bu bir HTML faylını görür. İçi demək olar boşdur — React-ın özü içini doldurur. |
| `vite.config.js` | Vite-in (build alətinin) ayarları. React + Tailwind pluginləri bura əlavə edilir. |
| `package.json` | Layihənin sənədidir: adı, versiyası, hansı kitabxanaları istifadə etdiyi. `npm install` bu faylı oxuyur. |
| `node_modules/` | `npm install` zamanı yüklənən kitabxanalar. GitHub-a **göndərilmir** — çox böyükdür. |

> **Vacib:** `node_modules` qovluğunu heç vaxt özün silmə/dəyişdirmə. Lazım olarsa `npm install` yenidən yükləyir.

---

## 4. index.html — hər şeyin başladığı yer

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>tasklar</title>
  </head>
  <body>
    <!-- React bütün ekranı buraya yazır -->
    <div id="root"></div>

    <!-- React-ın JavaScript faylı bura yüklənir -->
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**`<div id="root">`** — Bu div başlanğıcda tamamilə boşdur. React işə düşəndə bütün ekranı bu div-in içinə yazır. Buna görə bu layihədə yalnız bir `.html` faylı var.

---

## 5. main.jsx — React-ı işə salan fayl

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Bu fayl iki şey edir:

1. **`createRoot(document.getElementById('root'))`** — HTML-dəki `<div id="root">` elementini tapır
2. **`.render(<App />)`** — `App` komponentini həmin div-in içinə "yazır" (render edir)

**`StrictMode` nədir?** — React-ın xəta axtarma rejimi. İnkişaf zamanı əlavə xəbərdarlıqlar verir. İstifadəçi bunu görməz.

> Bu faylı adətən dəyişmirsən. Bir dəfə anlayıb keç.

---

## 6. JSX nədir?

JSX = **JavaScript + HTML birlikdə yazılır**.

Normal `.js` faylında HTML kodu yaza bilməzsən. Amma React-da `.jsx` uzantılı faylda mümkündür:

```jsx
// Normal JavaScript (uzun, çətin)
React.createElement('h1', null, 'Salam')

// JSX ilə (sadə, oxunaqlı)
return <h1>Salam</h1>
```

React arxada JSX-i sol tərəfdəki formata çevirir — amma bunu bilirsən, özün yazmırsan.

### JSX-in Qaydaları

**1. Hər şeyi bir elementlə bağla**

```jsx
// Yanlış — iki ayrı element var
return (
  <h1>Başlıq</h1>
  <p>Mətn</p>
)

// Düzgün — hamısı bir div-in içindədir
return (
  <div>
    <h1>Başlıq</h1>
    <p>Mətn</p>
  </div>
)

// Alternativ — boş teq (Fragment) istifadə et, ekstra div olmaz
return (
  <>
    <h1>Başlıq</h1>
    <p>Mətn</p>
  </>
)
```

**2. `class` deyil `className` yaz**

HTML-də `class="..."` yazırdın. JSX-də `className="..."` yazmalısan, çünki `class` JavaScript-də ayrı bir sözdür.

```jsx
// HTML
<div class="container">...</div>

// JSX
<div className="container">...</div>
```

**3. Fiqurlu mötərizə `{ }` — JavaScript əlavə etmək üçün**

JSX-in içinə JavaScript yazmaq istəyəndə `{ }` açırsan:

```jsx
const ad = 'Orxan'
const yas = 25

return (
  <p>{ad} — {yas} yaşında</p>  // çıxış: "Orxan — 25 yaşında"
)
```

**4. Özü bağlanan teqlər**

HTML-də `<input>` yazıb qoyurdun. JSX-də mütləq bağlamalısan:

```jsx
// HTML
<input type="text">
<br>
<img src="foto.jpg">

// JSX
<input type="text" />
<br />
<img src="foto.jpg" />
```

---

## 7. Komponent nədir?

Komponent = **JSX qaytaran funksiyadır.**

```jsx
// Bu sadəcə bir funksiyadır — amma React buna "komponent" deyir
export default function App() {
  return (
    <div>
      <h1>Salam dünya!</h1>
    </div>
  );
}
```

### Komponent Qaydaları

- Adı **böyük hərflə** başlamalıdır: `App`, `Dugme`, `CounterCard` — `dugme` deyil
- Mütləq **JSX qaytarmalıdır** (`return` olmalıdır)
- Faylı `.jsx` uzantısı ilə saxla

### Komponentləri bir-birinə yaz (nesting)

Böyük proyektlərdə hər hissəni ayrı komponent kimi yazıb birləşdirirlər:

```jsx
function Baslig() {
  return <h1>Mənim Sayğacım</h1>
}

function Dugmeler() {
  return (
    <div>
      <button>−</button>
      <button>+</button>
    </div>
  )
}

// Əsas komponent hər iki komponentdən istifadə edir
export default function App() {
  return (
    <div>
      <Baslig />
      <Dugmeler />
    </div>
  )
}
```

---

## 8. Tailwind CSS — sürətli dizayn

Tailwind CSS-də hazır class-larla elementi birbaşa dizayn edirsən — ayrı CSS faylı yazmadan.

### Quraşdırma

```bash
npm install tailwindcss @tailwindcss/vite
```

`vite.config.js`:
```js
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

`src/index.css`:
```css
@import "tailwindcss";
```

### Ən Çox İstifadə Edilən Class-lar

| Class | Nə edir |
|---|---|
| `flex` | `display: flex` — elementləri yan-yana düzür |
| `flex-col` | flex-in istiqamətini şaquli edir |
| `items-center` | elemntləri ox boyunca ortalar |
| `justify-center` | elementləri əsas ox boyunca ortalar |
| `gap-4` | elementlər arası 16px boşluq |
| `min-h-screen` | minimum hündürlük = ekranın tam hündürlüyü |
| `text-8xl` | çox böyük şrift (6rem ≈ 96px) |
| `font-medium` | orta qalınlıqda şrift (500) |
| `text-gray-400` | açıq boz rəng |
| `mt-2` | `margin-top: 8px` |
| `w-12` / `h-12` | en/hündürlük = 48px |
| `rounded-full` | tam yuvarlaq kənarlar |
| `border` | nazik kənar |
| `border-gray-300` | açıq boz kənar rəngi |
| `px-5` | soldan-sağdan padding 20px |
| `text-sm` | kiçik şrift (14px) |
| `text-gray-500` | orta boz rəng |
| `hover:bg-gray-100` | üzərinə gələndə açıq boz arxa fon |

---

## 9. useState — yadda saxlamaq, dəyişmək

`useState` React-ın ən vacib xüsusiyyətidir. Bir dəyəri **yadda saxlamağa** və onu **dəyişəndə ekranı avtomatik yeniləməyə** yarayır.

### İmport etmək

```jsx
import { useState } from 'react'
```

### İstifadə

```jsx
const [dəyər, setDəyər] = useState(başlanğıcDəyər)
```

- **`dəyər`** — hazırki dəyər (oxumaq üçün)
- **`setDəyər`** — dəyəri dəyişmək üçün funksiya
- **`başlanğıcDəyər`** — komponent ilk yükləndikdə nə olsun

### Counter App-dəki nümunə

```jsx
const [sayi, setSayi] = useState(0)
```

- `sayi` — hazırki rəqəm (başlanğıcda `0`)
- `setSayi` — rəqəmi dəyişdirən funksiya

```jsx
setSayi(sayi + 1)  // 0 → 1 → 2 → ...
setSayi(sayi - 1)  // 2 → 1 → 0 → ...
setSayi(0)         // istənilən andan sıfıra qaytarır
```

### Render nə deməkdir?

Render = React-ın komponentin JSX-ini oxuyub brauzerə yazdırmasıdır.

**Komponent 3 halda yenidən render olunur:**

1. **İlk yükləndikdə** — səhifəni açanda bir dəfə
2. **State dəyişəndə** — `setSayi(...)` çağrılanda
3. **Prop dəyişəndə** — valideyn komponentdən gələn dəyər dəyişəndə

> Sadə JavaScript dəyişəni (`let sayi = 0`) dəyişsə React xəbər tutmur, ekran yenilənmir. Yalnız `useState` ilə dəyişdirdikdə React "görür" və yenidən render edir.

---

## 10. Event — istifadəçi hərəkəti

Event = istifadəçinin etdiyi hərəkət: düyməyə basmaq, input-a yazmaq, siçanı hərəkət etdirmək.

### onClick

```jsx
function handleClick() {
  alert('Basıldı!')
}

<button onClick={handleClick}>Klik et</button>
```

Yaxud birbaşa (inline) da yaza bilərsən — **Counter App-də bu üsul işlədilir:**

```jsx
<button onClick={() => setSayi(sayi + 1)}>+</button>
```

`() => setSayi(sayi + 1)` — bu bir ox funksiyasıdır (arrow function). Düyməyə basdıqda çağrılır.

### onChange (Input üçün)

```jsx
const [metn, setMetn] = useState('')

<input
  type="text"
  onChange={(e) => setMetn(e.target.value)}
/>
<p>{metn}</p>
```

`e` — hadisə obyektidir (event object). `e.target.value` — input-da yazılan mətni verir.

### Ən çox istifadə edilən event-lər

| Event | Nə vaxt işləyir |
|---|---|
| `onClick` | Klik ediləndə |
| `onChange` | Input dəyişəndə |
| `onSubmit` | Form göndəriləndə |
| `onMouseEnter` | Siçan üzərə gələndə |
| `onMouseLeave` | Siçan uzaqlaşanda |
| `onKeyDown` | Klaviatura düyməsi basılanda |

---

## 11. Counter App-ın tam kodu — sətir-sətir izah

### `src/main.jsx`

```jsx
// React kitabxanasından "StrictMode" alətini götürürük
// StrictMode — inkişaf zamanı potensial problemləri görür
import { StrictMode } from 'react'

// react-dom/client-dən "createRoot" funksiyasını götürürük
// createRoot — React-ın HTML-ə "kökləşəcəyi" nöqtəni müəyyən edir
import { createRoot } from 'react-dom/client'

// Tailwind CSS-i yükləyən CSS faylını import edirik
import './index.css'

// Öz yazdığımız App komponentini import edirik
import App from './App.jsx'

// HTML-dəki <div id="root"> elementini tapırıq
// Sonra həmin div-in içinə App komponentini render edirik
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />    {/* App komponentimiz bura yazılır */}
  </StrictMode>,
)
```

---

### `src/App.jsx`

```jsx
// React-ın useState hook-unu import edirik
// "Hook" — React-ın xüsusi funksiyaları (use ilə başlayır)
import { useState } from 'react';

// App — əsas komponentimiz
// "export default" — bu komponenti başqa fayllar import edə bilsin deyə
export default function App() {

  // useState(0) — başlanğıc dəyər 0-dır
  // sayi     — hazırki rəqəm (oxumaq üçün)
  // setSayi  — rəqəmi dəyişdirən funksiya (çağıranda React ekranı yeniləyir)
  const [sayi, setSayi] = useState(0);

  return (
    // Tailwind class-ları:
    // flex flex-col     → elementlər şaquli düzülür
    // items-center      → üfüqi ortada
    // justify-center    → şaquli ortada
    // min-h-screen      → ən azı ekranın tam hündürlüyü
    // gap-8             → elementlər arası 32px boşluq
    <div className="flex flex-col items-center justify-center min-h-screen gap-8">

      {/* ---- Rəqəmin göstərildiyi hissə ---- */}
      <div className="text-center">

        {/* sayi dəyişkənini ekrana çıxarırıq — {} JSX-də JS dəyər göstərir */}
        {/* text-8xl → çox böyük şrift | font-medium → orta qalınlıq */}
        <p className="text-8xl font-medium">{sayi}</p>

        {/* text-gray-400 → açıq boz rəng | mt-2 → üstdən 8px boşluq */}
        <p className="text-gray-400 mt-2">sayğac</p>

      </div>

      {/* ---- Düymələrin hissəsi ---- */}
      {/* flex → yan-yana | items-center → şaquli ortada | gap-4 → aralarında boşluq */}
      <div className="flex items-center gap-4">

        {/* ---- Azalt düyməsi (−) ---- */}
        {/* onClick → düyməyə basılanda çağrılır */}
        {/* () => setSayi(sayi - 1) → sayi-dən 1 çıxarır */}
        {/* w-12 h-12 → 48×48px | rounded-full → tam dairə */}
        <button
          onClick={() => setSayi(sayi - 1)}
          className="w-12 h-12 rounded-full border border-gray-300 text-xl hover:bg-gray-100"
        >
          −
        </button>

        {/* ---- Sıfırla düyməsi ---- */}
        {/* setSayi(0) → sayi-i birbaşa 0-a qaytarır, current dəyərindən asılı deyil */}
        {/* px-5 → soldan-sağdan padding | h-9 → hündürlük 36px | text-sm → kiçik şrift */}
        <button
          onClick={() => setSayi(0)}
          className="px-5 h-9 rounded-full border border-gray-300 text-sm text-gray-500 hover:bg-gray-100"
        >
          Sıfırla
        </button>

        {/* ---- Artır düyməsi (+) ---- */}
        {/* setSayi(sayi + 1) → sayi-ə 1 əlavə edir */}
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
```

---

### `vite.config.js`

```js
// Vite-in defineConfig funksiyasını import edirik
// defineConfig — tip dəstəyi və kod tamamlama üçündür
import { defineConfig } from 'vite'

// React plugin — JSX-i işlədə bilmək üçün lazımdır
import react from '@vitejs/plugin-react'

// Tailwind CSS plugin — Tailwind-i Vite ilə birləşdirir
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),        // JSX → JavaScript çevrilməsini edir
    tailwindcss(),  // Tailwind class-larını CSS-ə çevirir
  ],
})
```

---

### `src/index.css`

```css
/* Tailwind CSS-in bütün class-larını yükləyir */
/* Bu bir sətir bütün Tailwind class-larını (flex, text-xl, gap-4 və s.) işlədə bilməyi təmin edir */
@import "tailwindcss";
```

---

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- favicon — brauzer tabında görünən kiçik ikon -->
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <!-- viewport — mobil ekranlarda düzgün görünmək üçün -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>tasklar</title>
  </head>
  <body>
    <!-- React bütün ekranı buraya yazır — başlanğıcda boş div -->
    <!-- main.jsx createRoot ilə bu id-ni tapır və içini doldurur -->
    <div id="root"></div>

    <!-- React-ın JavaScript faylı — type="module" ES modulları istifadəsinə icazə verir -->
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 12. Ümumi axın — brauzerə qədər nə baş verir?

```
Brauzer localhost:5173 acar
        ↓
index.html yüklənir
        ↓
<script src="/src/main.jsx"> işə düşür
        ↓
main.jsx: createRoot(div#root).render(<App />)
        ↓
App.jsx işə düşür, useState(0) ilə sayi=0 olur
        ↓
App JSX qaytarır (rəqəm + 3 düymə)
        ↓
React həmin JSX-i brauzerə (DOM-a) yazır
        ↓
İstifadəçi "+" düyməsinə basır
        ↓
onClick: setSayi(sayi + 1) çağrılır
        ↓
React "state dəyişdi" görür
        ↓
App funksiyası yenidən çağrılır (re-render)
        ↓
Yeni JSX qaytarılır (sayi indi 1-dir)
        ↓
React yalnız dəyişən hissəni (rəqəmi) yeniləyir
        ↓
Brauzer yeni rəqəmi göstərir
```

---

## 13. Yadda saxla — Ən çox edilən səhvlər

### 1. `state`-i birbaşa dəyişmək

```jsx
// YANLIŞ — React bunu görmür, ekran yenilənmir
sayi = sayi + 1

// DÜZGÜN — setState ilə dəyiş
setSayi(sayi + 1)
```

### 2. Komponent adını kiçik hərflə başlatmaq

```jsx
// YANLIŞ — React bunu HTML elementi hesab edir
function app() { ... }
<app />

// DÜZGÜN — böyük hərf
function App() { ... }
<App />
```

### 3. JSX-də `class` yazmaq

```jsx
// YANLIŞ
<div class="container">

// DÜZGÜN
<div className="container">
```

### 4. Birddən çox kök element qaytarmaq

```jsx
// YANLIŞ
return (
  <h1>Başlıq</h1>
  <p>Mətn</p>
)

// DÜZGÜN — bir div-ə yığ
return (
  <div>
    <h1>Başlıq</h1>
    <p>Mətn</p>
  </div>
)
```

### 5. `useState`-i şərt içinə yazmaq

```jsx
// YANLIŞ
if (bir_şey) {
  const [sayi, setSayi] = useState(0)  // hook burada ola bilməz!
}

// DÜZGÜN — həmişə komponentin ən yuxarısında
function App() {
  const [sayi, setSayi] = useState(0)  // ən üstdə
  // ...
}
```

### 6. `onClick`-ə funksiya çağırışı vermək

```jsx
// YANLIŞ — səhifə yükləndikdə dərhal çağrılır!
<button onClick={setSayi(sayi + 1)}>

// DÜZGÜN — ox funksiyası içinə al, yalnız basılanda çağrılsın
<button onClick={() => setSayi(sayi + 1)}>
```

---

## Növbəti addımlar

Bu dərsi başa vurandan sonra aşağıdakıları öyrənə bilərsən:

- **`useEffect`** — komponent yükləndikdə nə baş versin (API çağırışı, timer)
- **Props** — komponentlər arasında məlumat ötürmək
- **Şərti render** — `if` / `&&` / `? :` ilə fərqli JSX göstərmək
- **`.map()` ilə list** — massivi JSX elementlərə çevirmək
- **Formlar** — input, select, checkbox ilə işləmək
- **Komponent bölünməsi** — böyük `App.jsx`-i kiçik fayllara ayırmaq

---

*Bu sənəd Counter App layihəsi (React 19 + Vite + Tailwind CSS 4) əsasında hazırlanmışdır.*
