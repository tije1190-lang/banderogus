# Project Map (Six Eyes)
> Read once at start. Use `L<n>` ranges with `read_file(StartLine, EndLine)` for files >=300L and check `deps`/`usedBy` before edits; batch reads & `edit_file`.
> Generated: 2026-11-27 08:38:02 | Files: 22 | Edges: 9 | Total: ≈26k tok

- `index.html` (395L, ≈7.4k)
  deps: in:[css/base.css, css/layout.css, css/sections.css, css/modal.css, css/responsive.css (+4)]
  L18 <header#mainHeader> | L25 <nav#mainNav> | L46 <section> | L63 <section#about> | L93 <section#audience> | L118 <section#team> | L161 <section#alumni> | L189 <section#company-life> | L296 <section#directions> | L325 <footer#sponsors> | L388 <script> | L389 <script> | L390 <script> | L391 <script>
- `css/sections.css` (479L, ≈3.8k)
  deps: usedBy:[index.html]
  L1 --- Головний екран (Hero) --- | L178 --- Модуль 4: Команда --- | L264 --- Модуль 5: Випускники --- | L289 --- Життя компанії (Слайдер) --- | L431 --- Напрями ---
- `js/slider.js` (226L, ≈2.6k)
  deps: usedBy:[index.html]
  L18 fn getSlidesPerView | L24 fn getMaxIndex | L28 fn renderDots | L43 fn updateSlider | L71 fn goTo | L117 fn renderPhotoModal | L139 fn openPhotoModal | L146 fn closePhotoModal
- `css/modal.css` (254L, ≈2.2k)
  deps: usedBy:[index.html]
  L1 --- Модальне вікно реєстрації --- | L120 --- Модальне вікно перегляду фото ---
- `.idea/workspace.xml` (139L, ≈2.6k)
- `css/layout.css` (178L, ≈1.4k)
  deps: usedBy:[index.html]
  L1 --- Шапка --- | L145 --- Спонсори (Футер) ---
- `css/responsive.css` (150L, ≈1.1k)
  deps: usedBy:[index.html]
  L1 --- Адаптивність --- | L2 @media (max-width: 768px) | L122 @media (max-width: 992px) | L128 @media (max-width: 600px) | L135 @media (prefers-reduced-motion: reduce)
- `css/base.css` (85L, ≈510)
  deps: usedBy:[index.html]
  L1 --- Базові стилі --- | L25 --- Анімаційні класи (Scroll Reveal) --- | L63 @keyframes fadeUp | L75 @keyframes floatLogo
- `js/modal.js` (47L, ≈436)
  deps: usedBy:[index.html]
  L12 fn openRegistration | L17 fn closeRegistration
- `js/navigation.js` (33L, ≈338)
  deps: usedBy:[index.html]
- `js/animations.js` (20L, ≈205)
  deps: usedBy:[index.html]
- `assets/gallery/photo-2.svg` (14L, ≈396)
- `assets/gallery/photo-3.svg` (14L, ≈396)
- `assets/gallery/photo-5.svg` (14L, ≈396)
- `assets/gallery/photo-4.svg` (14L, ≈396)
- `assets/gallery/photo-10.svg` (14L, ≈396)
- `assets/gallery/photo-7.svg` (14L, ≈396)
- `assets/gallery/photo-6.svg` (14L, ≈396)
- `assets/gallery/photo-1.svg` (14L, ≈396)
- `assets/gallery/photo-8.svg` (14L, ≈396)
- `assets/gallery/photo-9.svg` (14L, ≈396)
- `.gitattributes` (2L, ≈25)
