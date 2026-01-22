# 📧 **EmailJS Setup Guide för Kontaktformuläret**

## 🚀 **Steg 1: Skapa EmailJS-konto**
1. Gå till [https://www.emailjs.com/](https://www.emailjs.com/)
2. Skapa ett gratis konto
3. Verifiera din e-postadress

## ⚙️ **Steg 2: Konfigurera Email Service**
1. I EmailJS Dashboard, gå till "Email Services"
2. Klicka "Add New Service"
3. Välj din e-postleverantör (Gmail, Outlook, etc.)
4. Följ instruktionerna för att ansluta
5. **Kopiera Service ID** (t.ex. `gmail`)

## 📝 **Steg 3: Skapa E-postmall**
1. Gå till "Email Templates"
2. Klicka "Create New Template"
3. Använd denna mall:

```html
<h2>Nytt kontaktformulär från {{from_name}}</h2>

<p><strong>Namn:</strong> {{from_name}}</p>
<p><strong>Företag:</strong> {{from_company}}</p>
<p><strong>E-post:</strong> {{from_email}}</p>
<p><strong>Telefon:</strong> {{from_phone}}</p>

<h3>Meddelande:</h3>
<p>{{message}}</p>

<hr>
<p><em>Skickat via kodkompaniet.se kontaktformulär</em></p>
```

4. **Kopiera Template ID** (t.ex. `template_abc123`)

## 🔑 **Steg 4: Hämta Public Key**
1. Gå till "Account" → "API Keys"
2. **Kopiera Public Key** (t.ex. `user_xyz789`)

## ⚙️ **Steg 5: Konfigurera i Projektet**

### **Alternativ A: Miljövariabler (Rekommenderat)**
Skapa en `.env.local` fil i projektets rot:

```bash
# EmailJS Configuration
NEXT_PUBLIC_EMAILJS_SERVICE_ID=din_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=din_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=din_public_key
```

### **Alternativ B: Direkt i koden**
Uppdatera `src/config/emailjs.ts`:

```typescript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'din_service_id',
  TEMPLATE_ID: 'din_template_id',
  PUBLIC_KEY: 'din_public_key'
}
```

## 🧪 **Steg 6: Testa**
1. Starta om utvecklingsservern: `npm run dev`
2. Fyll i kontaktformuläret
3. Klicka "Skicka meddelande 🚀"
4. Kontrollera att du får e-post

## 📧 **Vad som händer nu:**

✅ **Formuläret skickas till din e-post** via EmailJS  
✅ **Alla fält skickas med** (namn, företag, e-post, telefon, meddelande)  
✅ **Automatisk svar** till användarens e-postadress  
✅ **Professionell hantering** utan backend-kod  

## 🔒 **Säkerhet:**
- EmailJS använder endast publika nycklar (säkert)
- Ingen känslig data lagras på servern
- Rate limiting ingår i gratisversionen

## 💰 **Kostnad:**
- **Gratis:** 200 e-post per månad
- **Betald:** Från $15/månad för fler e-post

**Efter denna setup kommer alla kontaktformulär skickas direkt till din e-post!** 📧✨
