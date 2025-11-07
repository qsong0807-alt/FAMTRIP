# 📅 Event Schedule Website

A comprehensive event scheduling application with real-time countdown, event ratings, photo wall, and feedback collection.

## 🎯 Quick Start

### 1. Edit Event Information

Open **`/config.ts`** file to modify all settings:

#### Change Styles
```typescript
export const styleConfig = {
  fontFamily: 'Default',  // Options: 'Default', 'PingFang', 'Source Han Sans'
  scale: 1.0,             // 1.2 = 20% larger, 0.8 = 20% smaller
  nextUpColor: 'Blue',    // Options: Blue, Green, Purple, Orange
};
```

#### Edit Events
Simply modify the `eventConfig` array:
```typescript
{
  id: '1',
  day: 1,
  title: 'Event Name 1',
  location: 'Main Hall A',
  date: '2025-11-12',      // Format: YYYY-MM-DD
  startTime: '09:00',      // Format: HH:MM (24-hour)
  endTime: '10:00',
  description: 'Event description',
  building: 'Main Building',
  floor: '1F',
  mapUrl: 'https://maps.apple.com',  // Leave empty to hide map button
},
```

#### Add New Events
Copy any event object, paste it into the array, and modify the values.

#### Add More Days
Set `day: 4`, `day: 5`, etc. The tabs will automatically appear.

---

## ✨ Features

### 📱 Real-Time Schedule
- **Next Up Card**: Highlighted card showing the upcoming event with live countdown
- **Event Status**: Visual indicators for upcoming, in-progress, and completed events
- **Auto-Updates**: Events automatically update their status based on current time

### ⭐ Event Ratings
- Each event card includes a 5-star rating system
- Tap stars to rate events
- Ratings are saved in real-time

### 📸 Photo Wall
- Dedicated tab for event photos
- Grid layout with image captions and uploader names
- "Upload Photo" button (ready for backend integration)
- Mock photos included for demonstration

### 📝 Feedback Form
- Automatically appears with the last event on Day 3 (Nov 14)
- Collects:
  - Overall rating (5-star)
  - Name (optional)
  - Email (optional)
  - Written feedback (required)
- Form validation included

### 🔔 Smart Notifications
- Automatic reminders 15 minutes before events
- Toggle notifications on/off
- Toast notifications with event details

### 🗓️ Multi-Day Support
- 3 days of events (Nov 12-14, 2025)
- 10 events per day (30 total events)
- Tab navigation between days

---

## 🚀 Deployment Guide

### Method 1: Vercel (Recommended - Free)

1. **Download Code**
   - Click "Export" or "Download" in Figma Make
   - Extract the project folder

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign up/login (can use GitHub/Google)
   - Click **"Add New Project"**
   - Drag and drop your project folder
   - Click **"Deploy"**
   - Get your URL (e.g., `your-event.vercel.app`)

3. **Generate QR Code**
   - Use your Vercel URL to create a QR code
   - Recommended tools:
     - [QR Code Generator](https://www.qr-code-generator.com/)
     - [QRCode Monkey](https://www.qrcode-monkey.com/)

4. **Custom Domain (Optional)**
   - In Vercel settings, add your own domain
   - Or use the auto-generated domain (already secure and unique)

### Method 2: Netlify (Also Free)

1. Visit [netlify.com](https://netlify.com)
2. Sign up/login
3. Drag project folder onto the page
4. Auto-deploy and get URL

---

## 🔒 Access Control Options

### Option 1: Random Domain (Easiest)
- Vercel's auto-generated URL is hard to guess
- Share only via QR code, don't publish link publicly

### Option 2: Password Protection
- **Vercel Pro**: Supports password protection (paid plan)
- **Netlify**: Enable "Password Protection" in settings

### Option 3: Custom Domain
- Purchase a domain (e.g., `myevent2025.com`)
- Add it in Vercel/Netlify settings

---

## 📖 Configuration Guide

### Event Dates
Currently set for **November 12-14, 2025**

To change dates, edit the `date` field in each event:
```typescript
date: '2025-11-12',  // Format: YYYY-MM-DD
```

### Event Titles
Events are named **Event Name 1** through **Event Name 30**

The titles are automatically **bold and enlarged** in the UI.

### Feedback Session
The last event (Event Name 30) is marked as a feedback session:
```typescript
isFeedbackSession: true,
```

This automatically displays the feedback form after this event.

### Photo Wall
Mock photos are configured in `config.ts`:
```typescript
export const mockPhotos = [
  {
    id: 'p1',
    url: 'https://...',
    caption: 'Day 1 Networking',
    uploader: 'John D.',
  },
  // Add more photos...
];
```

---

## 🎨 Customization

### Fonts
Three font options available:
- **Default**: SF Pro (Apple system font)
- **PingFang**: PingFang SC (Chinese-optimized)
- **Source Han Sans**: Noto Sans CJK SC

### Colors
Four color schemes for "Next Up" card:
- Blue (default)
- Green
- Purple
- Orange

### Scaling
Adjust `scale` to fit different screen sizes:
- `1.0` = Normal size
- `1.2` = 20% larger
- `0.8` = 20% smaller

---

## 💡 Tips

- **Time Format**: Use 24-hour format (e.g., `14:00` not `2:00 PM`)
- **Date Format**: YYYY-MM-DD (e.g., `2025-11-12`)
- **Unique IDs**: Ensure each event has a unique `id`
- **Map URLs**: Leave `mapUrl` empty (`''`) to hide the map button
- **Auto-Sort**: Events automatically sort by time within each day

---

## 🔄 Updating After Deployment

### Method 1: Re-upload
1. Edit `config.ts` locally
2. Re-upload to Vercel/Netlify
3. Changes go live immediately

### Method 2: Git Integration (Advanced)
1. Connect Vercel/Netlify to GitHub
2. Push changes to repository
3. Auto-deploy on every commit

---

## 📱 Mobile Responsive

The app is fully responsive and optimized for:
- ✅ Mobile phones (iOS/Android)
- ✅ Tablets
- ✅ Desktop browsers

---

## 🆘 Troubleshooting

**Q: Events not showing in correct order?**  
A: Events auto-sort by `startTime`. Check your time values.

**Q: How to delete an event?**  
A: Remove the entire event object from the `eventConfig` array in `config.ts`.

**Q: Rating not saving?**  
A: Ratings save to local state. For persistent storage, integrate a backend.

**Q: Photo upload not working?**  
A: Upload button is a placeholder. Integrate with a service like Cloudinary or Firebase Storage.

**Q: Feedback form not appearing?**  
A: Ensure the last event has `isFeedbackSession: true` in config.

---

## 🚧 Future Enhancements

Ready for integration:
- Backend API for persistent ratings
- Photo upload to cloud storage
- Feedback form submission to database
- User authentication
- Real-time sync across devices

---

## 📄 File Structure

```
/
├── App.tsx                   # Main app component
├── config.ts                 # 📝 EDIT THIS FILE - All settings here
├── components/
│   ├── EventSchedule.tsx     # Main schedule component
│   ├── EventCard.tsx         # Individual event card with rating
│   ├── EventDetailDialog.tsx # Event details modal
│   ├── Countdown.tsx         # Real-time countdown timer
│   ├── PhotoWall.tsx         # Photo gallery
│   ├── FeedbackForm.tsx      # Feedback collection form
│   └── ui/                   # shadcn/ui components
├── data/
│   └── events.ts             # Auto-generated from config
├── types/
│   └── event.ts              # TypeScript type definitions
└── styles/
    └── globals.css           # Global styles
```

---

## 📞 Support

For questions or issues, please check:
1. This README file
2. Comments in `config.ts`
3. Your deployment platform docs (Vercel/Netlify)

---

**Enjoy your event! 🎉**
