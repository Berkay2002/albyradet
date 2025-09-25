# Albyrådet

![Albyrådet Logo](./app/icon.png)

**Av unga, för unga** - Albyrådet är en oberoende plattform för ungdomar i Alby, Botkyrka som arbetar för att motverka kriminalitet, mobbning och diskriminering.

🌐 **Live Site**: [www.albyradet.se](https://www.albyradet.se)

## 📖 Om Projektet

Albyrådet grundades för snart ett decennium sedan av ungdomar från Alby. Denna webbapplikation är den officiella digitala plattformen för organisationen och syftar till att:

- 🛡️ Skapa en trygg och säker miljö för ungdomar
- ⚖️ Motverka kriminalitet, mobbning och diskriminering
- 💡 Stimulera kreativitet och ledarskap bland unga
- 👥 Främja inkludering och gemenskap

## 🛠️ Teknologi Stack

- **Framework**: [Next.js 15.3.3](https://nextjs.org/) (React 18)
- **Språk**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui komponenter
- **Animationer**: Framer Motion
- **Backend**: Express.js server
- **Databas**: MongoDB med Mongoose
- **Autentisering**: JWT (JSON Web Tokens)
- **Email**: Nodemailer
- **Deployment**: Vercel (frontend) + separat server (backend)

## ✨ Huvudfunktioner

### 🎨 Frontend
- Responsiv design med mörkt/ljust tema stöd
- Interaktiva animationer med Framer Motion
- SEO-optimerad med strukturerad data
- Moderna UI-komponenter från shadcn/ui
- Internationalisering för svenska språket

### 🔧 Backend
- RESTful API med Express.js
- Säker autentisering med JWT
- MongoDB integration för datahantering
- Email-funktionalitet för kontaktformulär
- Användarhantering för medlemskap

### 📄 Sidor & Funktionalitet
- **Startsida**: Hero-sektion med video bakgrund och organisationsinformation
- **Om Oss**: Information om Albyrådet och dess mission
- **Projekt**: Showcase av pågående och avslutade projekt
- **Bli Medlem**: Medlemsansökan med formulär
- **Kontakta Oss**: Kontaktformulär och kontaktinformation
- **Sponsorer**: Information om partners och sponsorer
- **Juridisk**: Integritetspolicy, användarvillkor och GDPR-efterlevnad

## 🚀 Installation & Setup

### Förutsättningar
- Node.js (version 16 eller högre)
- MongoDB-databas
- SMTP-server för email (Strato konfiguration)

### 1. Klona Repository
```bash
git clone https://github.com/Berkay2002/albyradet.git
cd albyradet
```

### 2. Installera Dependencies
```bash
npm install
```

### 3. Miljövariabler
Skapa en `.env.local` fil baserad på `.env.example`:

```bash
cp .env.example .env.local
```

Fyll i följande värden:
```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here

# Email Configuration
STRATO_EMAIL=kontakt@albyradet.se
STRATO_EMAIL_PASSWORD=your_strato_email_password_here
CONTACT_EMAIL=kontakt@albyradet.se

# Next.js Configuration
NEXT_PUBLIC_SITE_URL=https://www.albyradet.se

# Node Environment
NODE_ENV=development
```

### 4. Starta Development Server
```bash
# Starta Next.js utvecklingsserver
npm run dev

# Starta Express backend (i separat terminal)
npm run server
```

Applikationen kommer att vara tillgänglig på [http://localhost:3000](http://localhost:3000)

## 📝 Tillgängliga Scripts

```bash
npm run dev          # Starta utvecklingsserver
npm run build        # Bygg för produktion
npm start            # Starta produktionsserver
npm run lint         # Kör ESLint
npm run server       # Starta Express backend server

# Utility scripts för bildhantering
npm run convert-images      # Konvertera bilder
npm run sort-images         # Sortera bilder efter orientation
npm run sort-images-dry     # Dry run för bildsortering
npm run verify-media        # Verifiera media filer
```

## 🏗️ Projektstruktur

```
albyradet/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── bli-medlem/        # Medlemskapsida
│   ├── kontakta-oss/      # Kontaktsida
│   ├── legal/             # Juridiska sidor
│   ├── om-oss/            # Om oss-sida
│   ├── projekt/           # Projektsida
│   └── sponsorer/         # Sponsorsida
├── components/            # Återanvändbara komponenter
│   └── ui/               # shadcn/ui komponenter
├── lib/                  # Utility funktioner
├── public/               # Statiska filer
│   ├── logo/             # Logotyper
│   ├── sektionen/        # Teambilder
│   └── botkyrkachill/    # Media filer
├── scripts/              # Utility scripts
├── server/               # Express.js backend
├── utils/                # Helper funktioner
└── middleware.ts         # Next.js middleware
```

## 🎨 Design System

Projektet använder ett anpassat tema med Alby-specifika färger:

- **Primära färger**: Alby beige och gråtoner
- **Responsiv design**: Mobile-first approach
- **Komponenter**: shadcn/ui med anpassade stilar
- **Typografi**: Inter font med optimering

## 🔒 Säkerhet

- JWT-baserad autentisering
- Lösenordshashning med bcryptjs
- CORS-konfiguration
- Input-validering på både frontend och backend
- Säkra miljövariabler för känslig data

## 📱 SEO & Performance

- Next.js App Router för optimal prestanda
- Strukturerad data (JSON-LD) för SEO
- Optimerade bilder med Next.js Image component
- Sitemap och robots.txt generering
- Meta tags och Open Graph support

## 🤝 Bidra till Projektet

1. **Fork** projektet
2. Skapa din feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit dina ändringar (`git commit -m 'Add some AmazingFeature'`)
4. Push till branchen (`git push origin feature/AmazingFeature`)
5. Öppna en **Pull Request**

## 📄 Licens

Detta projekt är privat och tillhör Albyrådet. Alla rättigheter förbehålls.

## 📞 Support & Kontakt

- **Email**: [kontakt@albyradet.se](mailto:kontakt@albyradet.se)
- **Telefon**: +46-072-310-9958
- **Address**: Alhagsvägen 42, tr 5, 145 59 Norsborg

### Social Media
- [Facebook](https://www.facebook.com/people/Albyr%C3%A5det/100081907873482/)
- [Instagram](https://www.instagram.com/albyradet/)
- [LinkedIn](https://www.linkedin.com/company/albyr%C3%A5det/)

## 🏆 Team

**Aktuell styrelse**:
- **Muhammet Tozak** - Ordförande
- **Anahit Tovmasyan** - Vice ordförande  
- **Jessica Mwaura** - PR-ansvarig
- **Sara Dhahri** - Styrelseledamot
- **Jalil Saleem** - Styrelseledamot

---

**Gjort med ❤️ av ungdomar för ungdomar i Alby, Botkyrka**