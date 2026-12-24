# 1-ci Həftə Hesabatı - React Layihəsinin Qurulması

## Görülmüş İşlər

### 1. React Layihəsinin Yaradılması
- Vite build tool istifadə edilərək yeni React layihəsi yaradıldı
- `package.json` faylı konfiqurasiya edildi (React 18.3.1, React Router DOM 6.26.0)
- `vite.config.js` konfiqurasiya faylı yaradıldı
- `index.html` əsas HTML faylı yaradıldı
- `.gitignore` faylı əlavə edildi

### 2. Qovluq (Folder) Strukturunun Qurulması
Aşağıdakı struktur yaradıldı:
```
src/
├── main.jsx           (React entry point)
├── index.css          (Global CSS)
├── App.jsx            (Main app component with router)
└── pages/
    ├── Home.jsx       (Ana səhifə)
    ├── Article.jsx    (Xəbər detalları səhifəsi)
    ├── Saved.jsx      (Saxlanılanlar səhifəsi)
    └── Login.jsx      (Login səhifəsi)
```

### 3. Səhifələrin Yaradılması
- **Home.jsx**: Statik xəbər siyahısı, kateqoriya filterləri, sidebar və right sidebar ilə
- **Article.jsx**: Tək xəbər detalları, rəylər bölməsi ilə
- **Saved.jsx**: Boş saxlanılanlar səhifəsi
- **Login.jsx**: Sadə login formu ilə

### 4. React Router ilə Səhifələr Arasında Keçidlərin Qurulması
- `BrowserRouter` konfiqurasiya edildi
- Route-lar təyin edildi:
  - `/` → Home
  - `/article/:id` → Article
  - `/saved` → Saved
  - `/login` → Login
- Link komponentləri ilə səhifələrarası naviqasiya yaradıldı

### 5. Statik Məlumatların Göstərilməsi
- Mock məlumatlar (articles array) birbaşa komponentlərdə yaradıldı
- Kateqoriya məlumatları statik olaraq təyin edildi
- İnline CSS istifadə edilərək stilizasiya edildi

### 6. Tətbiqin Səhvsiz İşləməsi
- Bütün səhifələr düzgün render olunur
- Router keçidləri işlək vəziyyətdədir
- Responsive dizayn (mobile-first approach)

## Qarşılaşılan Problemlər və Həlləri

1. **Problem**: Vite template-in default konfiqurasiyasının React 19-da işləməməsi
   - **Həll**: React 18.3.1 versiyasına downgrade edildi

2. **Problem**: CSS framework olmadan stilizasiyanın çətin olması
   - **Həll**: İnline CSS istifadə edildi, növbəti həftə Tailwind CSS əlavə ediləcək

## Növbəti Həftə üçün Plan
- Komponentləşdirmə (təkrarlanan hissələrin ayrılması)
- Props istifadəsi
- Tailwind CSS inteqrasiyası
- Clean Code prinsiplərinə uyğunlaşdırma
