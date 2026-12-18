# Rencana Penyelarasan UI `shiroine-docs` dengan `shiroine-web`

Tujuan: membuat UI `shiroine-docs` memakai bahasa desain, sistem token, kerangka, dan pola interaksi yang sama dengan `shiroine-web` tanpa mengubah fungsi dokumentasi yang sudah ada (hash routing, pencarian `Ctrl+K`, favorit, recents, arguments builder, simulated chat, generator JSON).

Acuan sumber: `../shiroine-web/src/design-system/` (`token.js`, `design-system.css`, `kerangka.jsx`, `komponen-dasar.jsx`) dan `../shiroine-web/src/index.css` (token warna, background biru ambient, micro-dot matrix, tipografi sistem).

---

## 1. Kondisi Saat Ini vs Target

| Aspek | `shiroine-docs` sekarang | Target (`shiroine-web`) |
|---|---|---|
| Token & style | Token tersebar di `src/index.css` + `tailwind.config.js`; angka lokal di tiap halaman | Satu sumber di `src/design-system/token.ts` + `design-system.css`; halaman hanya pakai kelas `ds-*` / token |
| Radius | Kartu `rounded-2xl` (1.25rem), kontrol `rounded-xl` (1rem) | Kartu `--ds-radius-card: 0.625rem`, kontrol `--ds-radius-control: 0.4375rem` |
| Font | Import Google Fonts (Inter, Outfit, JetBrains Mono) | Font sistem (`ui-sans-serif/system-ui` + monospace sistem), tanpa request font eksternal |
| Background | `bg-ambient` radial ungu/biru + dot matrix | Gradien ambient biru halus (light & dark) + dot matrix; kartu solid kontras |
| Header halaman | Judul/breadcrumb ad-hoc per halaman | `KepalaAtas` kanonik: meta strip horizontal (`::before`), scope badge, entity, title, description, actions di baris bawah |
| Kerangka | `Layout` + `max-w-7xl` langsung di tiap halaman | `KerangkaHalaman` (`ds-page`, `ds-page-main`, `ds-container` dengan varian `narrow/medium/wide/full`) |
| Footer | Footer statis biasa, tanpa guard keyboard | `SlotFooter` di alur dokumen (`margin-top:auto`), keyboard guard `html[data-keyboard-open]` |
| Daftar | Card grid / flex manual; padding longgar | `WadahDaftar` + `BarisDaftar` + `LencanaBaris`, padat di mobile, pembatas konsisten |
| Tombol | Banyak `h-11/h-12`, `px-5/6`, `rounded-xl`, ukuran tidak konsisten | Komponen tombol ringkas + aturan kompaksi legacy |
| Copy | `CopyButton` kotak terpisah | Tombol salin kecil menempel di samping teks target (syntax, usage, contoh, referensi) dan aksi kanan konsisten |
| Warna aksen | Banyak warna ad-hoc (`amber`, `violet`, `emerald`, `cyan`, dll.) | Token semantik (`primary`, `secondary`, `success`, `warning`, `error`, `muted`) |

---

## 2. Arsitektur Target

Buat folder `src/design-system/` di `shiroine-docs`:

- `token.ts` — port dari `token.js` (spacing, radius, z-index, breakpoints, mobile/desktop, typography, footer, `KELAS`).
- `design-system.css` — port dari `design-system.css` (variabel `--ds-*`, `.app-shell`, `.ds-page`, `.ds-container`, `.ds-header*`, `.ds-list*`, `.ds-toolbar`, `.ds-chip-row`, `.ds-slot-footer`, kompaksi tombol, keyframes sheet).
- `kerangka.tsx` — `KerangkaHalaman`, `KepalaAtas`, `KepalaBagian`, `SlotFooter`, `ShellAplikasi`.
- `komponen-dasar.tsx` — `WadahDaftar`, `BarisDaftar`, `BarisDaftarUtama`, `LencanaBaris`, `TombolSalin` (adaptasi `AnimatedCopyButton`), `Tombol` ringkas.
- `index.ts` — re-export.

Lalu:
1. Pindahkan token warna (`:root` / `.dark`) ke satu blok di `src/index.css` mengikuti nilai `shiroine-web` (light: background slate `216 18% 93%`, primary `221 78% 46%`, card putih solid; dark: `220 14% 6%` / card `220 14% 11%` / primary `221 84% 67%`).
2. Hapus import Google Fonts; set `--font-sans`, `--font-display`, `--font-mono` ke font sistem.
3. Import `design-system.css` setelah `index.css` di `src/main.tsx`.
4. `tailwind.config.js` tetap memetakan warna HSL ke token yang sama; radius Tailwind mengarah ke variabel `--ds-radius-*`; hapus nilai lokal yang tidak sinkron.
5. Background: gradien ambient biru di `body` (light & dark) + dot matrix; `.app-shell`/`.ds-page` transparan agar gradien terlihat; kartu/panel tetap solid `hsl(var(--card))`.
6. Perbarui `index.html` (`lang="id"` atau pertahankan sesuai kebutuhan SEO, meta deskripsi) tanpa mengubah entry Vite.

---

## 3. Rencana Per Halaman / Komponen

### 3.1 `Layout.tsx` → Shell Aplikasi
- Ganti wrapper manual dengan `app-shell` / `app-shell-content`.
- Header sticky memakai token (`--ds-z-header`, tinggi ringkas, border `hsl(var(--border))`, background `hsl(var(--background)/0.85)` + blur).
- Brand, search trigger (`Ctrl K`), link Dashboard, dan theme toggle memakai tombol ringkas `h-9`.
- Search mobile tetap tombol ikon.
- `main` memakai `KerangkaHalaman` (atau setara) dengan `ds-container`; halaman memilih lebar `narrow/medium/wide`.
- Footer memakai `SlotFooter` + `useKeyboardFooterGuard` (port hook dari `shiroine-web`), `position: static`, `margin-top:auto`.
- Pertahankan shortcut `Ctrl/Cmd+K`, event `open-search`, dan persistensi tema di `localStorage`.

### 3.2 `Home.tsx`
- Hero memakai `KepalaAtas size="hero"` dengan meta strip (`Panduan Resmi & Registri Perintah`), scope badge, deskripsi, dan search trigger besar yang rapi.
- Grid kategori memakai kartu solid `bg-card border-border rounded-[var(--ds-radius-card)]`, ikon memakai warna semantik terbatas (bukan palet rainbow acak; minimal primary/muted + aksen status).
- Daftar kategori padat di mobile (padding & gap mengikuti `--ds-mobile-*`), tombol/CTA ringkas.
- Skeleton loading memakai radius & border token, tanpa animasi berlebihan.

### 3.3 `CategoryDetail.tsx`
- Breadcrumb + `KepalaAtas` kanonik (`meta="Kategori"`, `scope` jumlah perintah, `entity={catId}`, title `catName`, actions: tombol kembali + pencarian).
- Filter chip memakai `.ds-chip-row` (scroll horizontal di mobile, tidak wrap berantakan).
- Daftar perintah memakai `WadahDaftar` + `BarisDaftar` dengan informasi padat: nama perintah (mono), deskripsi singkat, badge izin/premium/limit/AI/media, panah detail.
- Tombol salin inline di samping nama perintah/alias bila relevan.
- State kosong dan loading memakai komponen/kelas standar.

### 3.4 `CommandDetail.tsx`
- Header memakai `KepalaAtas` (`meta="Perintah"`, `scope` kategori/izin, `entity={".nama"}`, title, description, actions: favorit, salin perintah, kembali).
- Konten utama 2 kolom di desktop, 1 kolom di mobile; semua panel memakai `rounded-[var(--ds-radius-card)]`, border dan shadow token.
- Blok syntax/usage/contoh: tombol salin kecil (`h-5 w-5` / `h-7 w-7`) menempel tepat di samping teks yang disalin, bukan kolom terpisah.
- Metadata (limit, argumen minimal, permission, chat types, require media, delay, nsfw, dll.) memakai `LencanaBaris` / baris daftar ringkas, bukan badge warna acak.
- `ArgumentsBuilder` dan `SimulatedChat` dirapikan memakai token (`bg-card`, `bg-muted`, `text-foreground`, `border-border`); simulasi bubble WhatsApp tetap dipertahankan tetapi tidak memakai warna hardcoded di luar palet gelap konsisten.
- Related commands memakai `WadahDaftar` + `BarisDaftar` dengan baris padat.
- Skeleton dan state "tidak ditemukan" memakai pola yang sama.

### 3.5 `SearchModal.tsx`
- Modal memakai `createPortal` ke `document.body`, z-index `--ds-z-modal`, overlay `bg-background/80 backdrop-blur`.
- Panel memakai radius card, border, shadow layer-2; input ringkas; daftar hasil memakai `WadahDaftar`/`BarisDaftar` atau baris padat seragam.
- Navigasi keyboard (`↑ ↓ Enter Esc`) dan debounce dipertahankan.
- Footer hint keyboard memakai `kbd` token; fokus awal dan scroll item terpilih tetap berjalan.
- Pastikan tidak ada konflik stacking dengan header sticky.

### 3.6 `CopyButton.tsx` → `TombolSalin`
- Port perilaku `AnimatedCopyButton` dari `shiroine-web`: ikon copy → check, label aksesibel, `stopPropagation`, fallback `execCommand` bila clipboard API tidak tersedia.
- Ukuran compact (`h-7 w-7` default, `h-5 w-5` untuk inline di samping teks).
- Ganti semua pemakaian `CopyButton` agar konsisten; tombol salin selalu menempel pada teks target.

### 3.7 Komponen command (`ArgumentsBuilder.tsx`, `SimulatedChat.tsx`)
- Ganti warna ad-hoc (`amber`, `violet`, `emerald`) dengan token semantik (`primary`, `warning`, `success`, `muted`) atau kelas `LencanaBaris`.
- Rapikan spacing, radius, border, dan tipografi mengikuti token.
- Pertahankan seluruh logika builder/simulasi dan data JSON.

---

## 4. Urutan Implementasi

1. **Fondasi**
   - Tambah `src/design-system/` (token, CSS, kerangka, komponen dasar, index).
   - Sinkronkan token warna/font/radius di `src/index.css` + `tailwind.config.js`.
   - Aktifkan background biru ambient + dot matrix; pastikan `.app-shell`/`.ds-page` transparan.
   - Tambah hook `useKeyboardFooterGuard`.
2. **Shell & Layout**
   - Refactor `Layout.tsx` memakai shell, header kanonik, footer `SlotFooter`, keyboard guard.
3. **Komponen bersama**
   - `TombolSalin` compact, `Tombol` ringkas, `LencanaBaris`, `WadahDaftar`, `BarisDaftar`.
4. **Halaman**
   - `Home.tsx` → `CategoryDetail.tsx` → `CommandDetail.tsx` → `SearchModal.tsx`.
   - Rapikan `ArgumentsBuilder.tsx` dan `SimulatedChat.tsx`.
5. **Pembersihan**
   - Hapus CSS/utility lama yang tidak terpakai, duplikasi token, dan import font eksternal.
   - Pastikan tidak ada warna/ukuran hardcoded baru di luar token.

---

## 5. Verifikasi & Kriteria Terima

- `npm run lint` lolos tanpa error.
- `npm run build` lolos (`tsc -b && vite build`).
- Data JSON di `public/docs/` tetap terbaca; routing hash `/`, `/category/:catId`, `/command/:catId/:cmdName` berfungsi.
- `Ctrl/Cmd+K` membuka modal pencarian; panah/Enter/Esc bekerja; hasil navigasi ke detail benar.
- Favorit, recents, arguments builder, simulated chat, dan tombol salin tetap berfungsi.
- Tema light & dark sama-sama terbaca jelas; gradien biru terlihat; kartu tetap solid dan kontras.
- Mobile 360–430px: tidak ada overflow horizontal, daftar padat, tombol tidak jumbo, header/footer tidak menutupi konten, footer tidak terangkat saat keyboard virtual terbuka.
- Header halaman memakai strip meta horizontal (bukan teks `--`), action berada di bawah judul/deskripsi.
- Tombol salin menempel di samping teks yang disalin dan tidak berserakan.
- Tidak ada request font eksternal (font sistem).
- Tidak ada `position: fixed` untuk footer.

---

## 6. Di Luar Lingkup

- Tidak mengubah generator JSON Go di repo `shiro` atau skema data dokumentasi.
- Tidak memindahkan aplikasi ke Next.js/framework lain; tetap Vite + React + TypeScript + hash router.
- Tidak mengubah konten dokumentasi perintah.
