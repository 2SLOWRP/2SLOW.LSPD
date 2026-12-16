# 2SLOW.LSPD

موقع LSPD (دليل + جدول العسكر) بألوان red/blue/gold، خلفية شعار LSPD (داكنة)، تسجيل دخول Discord، وجدول عسكر مستقل (Convex).

## الإعداد

### 1) Convex
```bash
cd lspd-site
npm install
npx convex login
npx convex deploy
```
في لوحة Convex، اضبط Environment Variables:
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`

### 2) Discord OAuth
في Discord Developer Portal → OAuth2، أضف Redirect URI:
`https://2slowrp.github.io/2SLOW.LSPD/`

### 3) Frontend config
في `index.html` أو قبل `app.js`، عيّن:
```js
window.LSPD_CONVEX_URL = "https://YOUR.convex.cloud";
window.LSPD_DISCORD_CLIENT_ID = "YOUR_CLIENT_ID";
window.LSPD_REDIRECT_URI = "https://2slowrp.github.io/2SLOW.LSPD/";
```

### 4) GitHub Pages
Settings → Pages → Source: main / root.

## ملاحظات
- تعديل جدول العسكر: Lieutenant فما فوق (canEdit).
- إضافة militaries: من نموذج في قسم Roster.
- كتيب LSPD: محفوظ في قسم الدليل (data-*.js).