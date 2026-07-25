# PROMPT DEVELOPER: INTERACTIVE MODERN PORTFOLIO

Tolong buatkan website portofolio personal yang ultra-responsive, modern, dan performant dengan spesifikasi teknis dan desain sebagai berikut:

---

## 1. IDENTITY & BIODATA DATASET
Gunakan data bawaan berikut sebagai initial state / mock data website:
- **Nama**: Septiyan Bintang Ramadhan Putra
- **Panggilan**: Putra
- **Status/Pendidikan**: Siswa Kelas 12 RPL 2 SMKN 1 Bondowoso (Sedang Mengikuti PKL / Industrial Internship)
- **Role / Specialization**: Web Developer & Mobile Developer
- **Operating System Preference**: Ubuntu Linux
- **Hardware/Device Setup**: Laptop HP G20
- **Tools Primary**: Antigravity
- **Databases**: MySQL & PostgreSQL
- **Primary Frameworks**: Laravel & Flutter

---

## 2. TECH STACK & ARCHITECTURE
- **Framework**: React (Vite) + TypeScript
- **Styling**: Tailwind CSS (Supports Light/Dark mode via `class` modifier)
- **Animation**: Framer Motion (smooth scroll, layout animations, stacked card mechanics) & Reactbits components (Lanyard card, SplitText, Magnetic button)
- **UI Components & Icons**: Lucide React, Shadcn UI / Radix primitives (Dialog, Switch, Badge)
- **State Management**: React State / LocalStorage / Supabase Client (Persistansi data project)

---

## 3. DESIGN SYSTEM & VISUAL STYLE
- **Aesthetic**: Minimalist dark-dominant UI, subtle border glow, noise/grain texture, bento-grid modularity.
- **Color Palette (Dark Theme Focus)**:
  - Background: Deep Dark Charcoal / Onyx (`#0d0e11` atau `#121316`) — *bukan hitam murni #000000 agar tidak bikin mata lelah/sopan di mata*.
  - Surface/Cards: Dark Slate / Graphite (`#1a1d24`) dengan border subtle (`border-white/10`).
  - Accents: Slate blue / Muted Indigo / Sage Green (kontras lembut, hindari neon berlebihan).
- **Anti-AI Slop Rules**:
  - DILARANG menggunakan gradien cyan/purple neon yang klise.
  - HINDARI komponen melayang/floating berlebihan tanpa tujuan fungsional.
  - Utamakan mikro-interaksi yang crisp, snappier transition, dan feel tactile/realistis.
- **Responsiveness & Performance**:
  - Fully responsive dari mobile (screen width 320px) hingga monitor ultrawide.
  - Implementasi `will-change`, CSS transform hardware acceleration, serta Framer Motion `viewport={{ once: true }}` agar animasi hemat memori dan tidak lag di device spesifikasi menengah.

---

## 4. SECTIONS STRUCTURE
Buatlah section website yang kaya namun tetap terstruktur rapi:

1. **Header / Navbar**:
   - Floating glassmorphism navbar dengan indikator posisi scroll, theme switcher (Dark/Light), dan quick link ke admin trigger.
2. **Hero Section**:
   - Headline interaktif.
   - Live Badge status: *"Interning at PKL | Class of 12 RPL 2 SMKN 1 Bondowoso"*.
   - **Reactbits Lanyard Card**: Sediakan area/space card foto profil 3D physics berbasis Lanyard dari Reactbits yang bisa di-drag/diinteraksi pengguna.
3. **About Me & Environment Bento**:
   - Layout bento-grid yang menampilkan bio ringkas, OS environment badge (Ubuntu Linux), device setup (Laptop HP G20), dan primary tool (Antigravity).
4. **Skills & Tech Ecosystem**:
   - Pengelompokan interaktif:
     - *Backend & Frameworks*: Laravel, Flutter
     - *Databases*: MySQL, PostgreSQL
     - *Development OS & Tools*: Ubuntu Linux, Antigravity
5. **Stacked Projects Section (Interactive Core)**:
   - Tampilan card ditaruh secara bertumpuk (*stacked cards layout*) memanfaatkan Framer Motion `layoutId`.
   - Efek swipe/scroll/click untuk menggeser card teratas ke belakang.
   - **Project Detail Popup (Modal)** ketika card diklik:
     - Banner/Mockup preview project
     - Problem solved & detail arsitektur
     - Tech stack badges (Laravel, Flutter, MySQL, dsb)
     - Live demo & GitHub link
6. **Work Experience / PKL Timeline**:
   - Timeline interaktif kegiatan PKL dan riwayat project sekolah SMKN 1 Bondowoso.
7. **Contact & Socials Section**:
   - Form kontak cepat dengan feedback toast notification + direct link ke media sosial.

---

## 5. SECRET ADMIN DASHBOARD (RUTE RAHASIA)
- **Akses Tersembunyi**: Dashboard TIDAK BISA diakses publik dari menu navigasi biasa.
- Akses via secret shortcut (misal: penekanan kombinasi tombol keyboard tertentu `Ctrl + Shift + A` atau modal login tersembunyi ber-password).
- **Fitur Dashboard**:
  - Simple Authentication (Passcode/Password lock).
  - CRUD interface untuk menambah, mengedit, atau menghapus data project di website.
  - Image Uploader preview (Base64 / URL link upload) untuk update screenshot project/foto profil secara instan.

---

## 6. FILE STRUCTURE & EXECUTION
- Generate dan setup project langsung di folder root saat ini (`./`).
- Buat struktur folder yang modular:
  - `/src/components/ui` (Reusable UI components)
  - `/src/components/sections` (Hero, Lanyard, BentoAbout, Projects, Experience, AdminModal)
  - `/src/hooks` (Theme, Auth, & Project management hooks)
  - `/src/types` (TypeScript definitions untuk Project, Profile, & Experience)
  - `/src/data` (Initial dataset berdasarkan biodata Septiyan Bintang Ramadhan Putra)
- Berikan instruksi command terminal untuk menginstall semua library yang dibutuhkan.