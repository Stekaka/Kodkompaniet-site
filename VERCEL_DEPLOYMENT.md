# Vercel Deployment Guide

## Steg för att deploya till Vercel

### 1. Skapa Vercel-konto
- Gå till [vercel.com](https://vercel.com)
- Logga in med GitHub/GitLab/Bitbucket

### 2. Importera projekt
- Klicka "New Project"
- Välj ditt repository
- Vercel kommer automatiskt att detektera Next.js

### 3. Konfigurera miljövariabler
I Vercel dashboard, gå till Project Settings → Environment Variables och lägg till:

```
RESEND_API_KEY=re_9AXFzSvF_Eb4Fa4c3d43nfJiytD6BFxt9
```

Eller använd SMTP_PASSWORD (samma värde):
```
SMTP_PASSWORD=re_9AXFzSvF_Eb4Fa4c3d43nfJiytD6BFxt9
```

### 4. Deploy
- Vercel deployar automatiskt när du pushar till main branch
- Eller klicka "Deploy" i dashboard

### 5. Domän (valfritt)
- Gå till Project Settings → Domains
- Lägg till din domän (kodco.se)
- Följ DNS-instruktionerna

## Viktigt
- API-nyckeln lagras säkert i Vercel (inte exponerad i klienten)
- API routes fungerar perfekt på Vercel
- Automatisk HTTPS och CDN
- Gratis tier är generös för små projekt

## Efter deployment
1. Testa kontaktformuläret
2. Verifiera att emails skickas korrekt
3. När kodco.se är verifierad i Resend, ändra till-adressen i `src/app/api/send-email/route.ts`
