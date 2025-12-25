# 🎓 MBA TECH AI - 5 YEARS WRAPPED

**The First Ever MBA Tech AI Batch**  
MPSTME, NMIMS | 2021-2026

---

## 🚀 What Is This?

An interactive, Spotify Wrapped-style tribute to the **MBA Tech AI batch's 5-year journey**. This Next.js + React application transforms 94,025 WhatsApp messages into an emotional, nostalgic, and visually stunning experience.

### ✨ Features

- 🎨 **Spotify Wrapped-style animations** with Framer Motion
- 🌓 **Dark mode toggle** (starts in dark mode by default)
- 📊 **Interactive data visualizations** of 5 years of memories
- 🎭 **Movie character assignments** for all 40 members
- 📅 **Year-by-year journey** with highlights, stats, and quotes
- 🎵 **Custom playlist** representing the group's story
- 💫 **Smooth scroll animations** throughout
- 📱 **Fully responsive** (mobile, tablet, desktop)

---

## 📦 What's Included?

### **Data Analysis**
- **94,025 messages** analyzed
- **40 active members** profiled
- **5 years** (2021-2026) documented
- **131 drama threads** archived
- **3,826 birthday** celebrations tracked
- **858 exam panic** moments captured
- **244 placement celebrations** recorded

### **Sections**
1. **Hero** - Epic intro
2. **The Numbers** - Overall stats, emojis, top words
3. **Hall of Fame** - Top 5 most active members
4. **Year by Year** - Detailed journey through 2021-2025
5. **Special Moments** - Birthdays, Drama, Exams, Placements
6. **Playlist** - 10 tracks that tell your story
7. **Character Assignments** - Everyone gets a movie character
8. **Farewell Message** - Emotional sendoff

---

## 🛠️ Setup Instructions

### **Prerequisites**
- Node.js 18+ installed
- npm or yarn package manager

### **Installation**

1. **Navigate to the project directory**
```bash
cd mba-wrapped
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

---

## 🎨 Customization

### **Want to add more members or data?**

Edit `/data/wrappedData.ts`:

```typescript
export const wrappedData = {
  // Add more members to topMembers array
  topMembers: [
    {
      name: "Your Name",
      messages: 1234,
      title: "Your Title",
      character: "Your Character",
      movie: "Movie Name",
      // ... etc
    }
  ],
  // ... rest of data
};
```

### **Want to change colors/themes?**

Edit `/app/globals.css` for custom gradients and animations.

Edit `/tailwind.config.ts` for color scheme changes.

---

## 🚀 Deployment

### **Option 1: Vercel (Recommended - Easy)**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repo
5. Deploy! ✨

**It's THAT easy. Vercel is optimized for Next.js.**

### **Option 2: Netlify**

1. Build the project:
```bash
npm run build
```

2. Deploy the `.next` folder to Netlify

### **Option 3: Build for Static Export**

Add to `next.config.js`:
```javascript
module.exports = {
  output: 'export',
}
```

Then:
```bash
npm run build
```

This creates a static site in `/out` that you can host anywhere.

---

## 🎵 Adding Sound (Optional Enhancement)

Want ambient sounds? Add this to your project:

1. **Download ambient sound files**:
   - Chill beats for night owl sections
   - Celebration sounds for placement moments
   - Tense music for exam panic sections
   - Emotional piano for farewell

2. **Place in `/public/sounds/`**

3. **Add audio elements** in components:
```tsx
const [audio] = useState(new Audio('/sounds/ambient.mp3'));
```

---

## 🎯 Features Breakdown

### **Animations**
- ✅ Fade-in on scroll
- ✅ Scale animations for cards
- ✅ Stagger animations for lists
- ✅ Gradient text animations
- ✅ Smooth page scrolling
- ✅ Hover effects on all cards

### **Interactive Elements**
- ✅ Dark/Light mode toggle
- ✅ Scroll hint that disappears
- ✅ Card hover animations
- ✅ Responsive grid layouts
- ✅ Mobile-optimized touch interactions

### **Data Visualization**
- ✅ Message counts by year
- ✅ Top emojis with counts
- ✅ Top words cloud
- ✅ Member statistics
- ✅ Time-based activity patterns

---

## 📊 Tech Stack

- **Framework**: Next.js 14
- **UI**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Build Tool**: Turbopack (Next.js built-in)

---

## 🎭 Movie Character System

Each member was assigned a character based on:
- **Chat frequency** (how active they were)
- **Message style** (short/long, emoji usage)
- **Time patterns** (night owl vs. early bird)
- **Personality traits** (helpful, funny, curious)
- **Vibe** (their overall energy in the group)

Examples:
- **Kreesha** → Hermione (always there, knows everything)
- **Neha** → Poo from K3G (expressive, dramatic, loyal)
- **Atharva** → Jim Carrey in The Mask (comedian energy)

---

## 💡 Pro Tips

### **For Presentations**
1. **Full-screen mode**: Press F11
2. **Auto-scroll**: Use Page Down or Space bar
3. **Dark mode**: Perfect for projector presentations

### **For Sharing**
1. **Deploy to Vercel** - get a shareable link
2. **Take screenshots** - share on social media
3. **Record screen** - make a video walkthrough

### **For Memories**
- The farewell section is designed to be screenshot-friendly
- Each year section can be saved as individual images
- Character assignments make great profile pic captions

---

## 🐛 Troubleshooting

### **Build Errors?**
```bash
rm -rf node_modules .next
npm install
npm run build
```

### **Animations Not Working?**
- Check if JavaScript is enabled
- Try a different browser (Chrome/Firefox recommended)
- Clear cache and reload

### **Mobile Issues?**
- The site is responsive but best viewed on tablets/desktops
- Some animations may be reduced on mobile for performance

---

## 📝 File Structure

```
mba-wrapped/
├── app/
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Main page component
│   └── globals.css       # Global styles
├── data/
│   └── wrappedData.ts    # All the wrapped data
├── public/               # Static assets (if any)
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind configuration
├── postcss.config.js     # PostCSS config
└── next.config.js        # Next.js config
```

---

## 🎉 Credits

**Created for**: MBA Tech AI Batch 2021-2026  
**Group**: MBA TECH AI WhatsApp Group  
**College**: MPSTME, NMIMS  
**Messages Analyzed**: 94,025  
**Love**: ∞

---

## 📄 License

This is a personal project created for the MBA Tech AI batch.  
Feel free to adapt it for your own groups! ❤️

---

## 🚀 Next Steps

1. ✅ **Install dependencies**: `npm install`
2. ✅ **Run dev server**: `npm run dev`
3. ✅ **Customize data**: Edit `data/wrappedData.ts`
4. ✅ **Deploy**: Push to Vercel
5. ✅ **Share**: Send the link to everyone!
6. 🎉 **Celebrate**: You made something awesome!

---

## 💬 Need Help?

- Check Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Framer Motion guide: [framer.com/motion](https://www.framer.com/motion/)
- Tailwind CSS: [tailwindcss.com](https://tailwindcss.com)

---

**Made with ❤️ for the pioneers of MBA Tech AI**

🎓 **Class of 2026 - Forever** 🎓
