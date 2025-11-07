# 🚀 Quick Deployment Guide

## Step-by-Step Instructions

### 📥 Step 1: Download Your Code

1. In Figma Make, look for the **"Export"** or **"Download"** button
2. Download the complete project folder
3. Extract the ZIP file to your computer

---

### 🌐 Step 2: Deploy to Vercel (FREE)

#### Option A: Drag & Drop (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** (or login if you have an account)
3. Click **"Add New Project"**
4. **Drag your project folder** onto the page
5. Click **"Deploy"**
6. Wait 30-60 seconds ⏱️
7. **Done!** Your site is live 🎉

#### Option B: Using GitHub (Recommended for updates)

1. Create a GitHub account at [github.com](https://github.com)
2. Create a new repository
3. Upload your project files
4. Go to [vercel.com](https://vercel.com) and login
5. Click **"Import Project"**
6. Select your GitHub repository
7. Click **"Deploy"**
8. **Done!** Updates will auto-deploy when you push to GitHub

---

### 📱 Step 3: Create QR Code

1. Copy your Vercel URL (looks like: `https://your-event-xyz.vercel.app`)
2. Go to [qr-code-generator.com](https://www.qr-code-generator.com/)
3. Paste your URL
4. Download the QR code image
5. Print or share the QR code with attendees

**Alternative QR Code Generators:**

- [QRCode Monkey](https://www.qrcode-monkey.com/) - More customization options
- [QR.io](https://qr.io/) - Simple and fast

---

### 🎨 Step 4: Test Your Site

Open the URL on:

- ✅ Your phone (scan the QR code)
- ✅ Desktop browser
- ✅ Tablet

Check:

- Events display correctly
- Rating stars work
- Photo wall loads
- Feedback form submits
- Countdown updates

---

### 🔧 Step 5: Make Changes (If Needed)

#### To Update Events:

1. Open your downloaded project folder
2. Edit `/config.ts` file
3. Change event names, times, locations, etc.
4. Save the file
5. Re-upload to Vercel (drag & drop again)
   - OR if using GitHub: commit and push changes

#### To Change Styles:

Edit the `styleConfig` section in `/config.ts`:

```typescript
export const styleConfig = {
  fontFamily: "Default",
  scale: 1.0, // Adjust size here
  nextUpColor: "Blue", // Change color here
};
```

---

## 🎯 Your Event Details

**Event Dates:** November 12-14, 2025  
**Total Events:** 30 events (10 per day)  
**Features:**

- ⏱️ Real-time countdown
- ⭐ 5-star rating system
- 📸 Photo wall
- 📝 Feedback form (appears on last session)

---

## ✅ Checklist

Before the event:

- [ ] Test QR code on different phones
- [ ] Check event times are correct
- [ ] Verify all locations match your venue
- [ ] Test feedback form
- [ ] Print QR codes for attendees
- [ ] Share URL with organizers

---

## 💡 Pro Tips

### Custom Domain

Want `myevent.com` instead of `vercel.app`?

1. Buy a domain from [Namecheap](https://www.namecheap.com/) or [Google Domains](https://domains.google/)
2. In Vercel dashboard, go to **Settings → Domains**
3. Add your custom domain
4. Follow Vercel's DNS setup instructions

### Password Protection

Want to require a password?

1. **Vercel Pro** ($20/month): Built-in password protection
2. **Alternative**: Use [Cloudflare Access](https://www.cloudflare.com/products/zero-trust/access/) (free tier available)

### Analytics

Track how many people visit:

1. In Vercel dashboard, click **Analytics** tab
2. Or add [Google Analytics](https://analytics.google.com/) (free)

---

## 🆘 Common Issues

### "Build Failed" Error

- Make sure you uploaded the entire folder, not just some files
- The folder should contain `package.json`

### QR Code Not Working

- Double-check the URL is correct
- Make sure the site is deployed (not just "building")
- Test the URL in a browser first

### Events Not Updating

- After editing `config.ts`, you must re-deploy
- Changes don't appear until you upload the new version

### Site Too Small/Large on Mobile

- Edit `scale` in `config.ts`
- Try values like `1.2` (larger) or `0.9` (smaller)

---

## 📞 Need Help?

1. **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
2. **Video Tutorial**: Search YouTube for "deploy to Vercel"
3. **Vercel Support**: support@vercel.com

---

## 🎉 You're All Set!

Your event schedule is now live and accessible via QR code.

**Next Steps:**

1. Share the QR code with attendees
2. Print QR codes for event signage
3. Monitor the feedback after the event
4. Download ratings data if needed

**Good luck with your event! 🚀**