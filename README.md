# Rt Ayan - Premium Developer Portfolio

🎨 **Web Developer | Photo Editor | Poster Designer | Photographer**

A stunning, ultra-modern portfolio built with React and Tailwind CSS featuring dynamic GitHub integration and smooth animations.

## ✨ Features

✅ Professional headshot with animated glow effect  
✅ Typing animation with your creative roles  
✅ Dynamic GitHub project loading  
✅ Live GitHub stats  
✅ Project detail modals  
✅ Smooth scroll animations  
✅ Fully responsive design  
✅ Production ready

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to `http://localhost:5173`

**Done! Your portfolio is running!** 🎉

## ✏️ Customization

### Update Your Information

Open `src/Portfolio.jsx`:

**Line 23** - Your GitHub username:
```javascript
const githubUsername = 'rtayan';
```

**Lines 15-20** - Your roles (already set):
```javascript
const roles = [
  'Web Developer',
  'Photo Editor',
  'Poster Designer',
  'Photographer'
];
```

### Update Your Photo

Your professional photo is already included at `/public/profile.png`!

To replace it:
```bash
cp your-new-photo.jpg public/profile.png
```

### Update About Section

**Lines 487-505** in `Portfolio.jsx` - Write your story!

### Update Skills

**Lines 109-122** - Modify your skill levels:
```javascript
const skills = {
  frontend: [
    { name: 'HTML5', level: 95 },
    // Your skills here
  ]
};
```

## 🌐 Deploy to Vercel

### Quick Deploy

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "My awesome portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main

# 2. Go to vercel.com → Import Project → Deploy
```

**Live in 60 seconds!** 🚀

## 📦 Build for Production

```bash
npm run build
```

Creates optimized `dist` folder ready for deployment.

## 📁 Project Structure

```
portfolio/
├── public/
│   └── profile.png       # Your professional photo
├── src/
│   ├── Portfolio.jsx     # Main component
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind imports
├── package.json         # Dependencies
├── vite.config.js       # Build config
├── tailwind.config.js   # Styling config
└── index.html           # HTML template
```

## 🎨 Your Roles Featured

- **Web Developer** - Building modern, responsive websites
- **Photo Editor** - Professional image enhancement
- **Poster Designer** - Eye-catching visual designs
- **Photographer** - Capturing memorable moments

## 🛠️ Technologies

- React 18
- Vite
- Tailwind CSS
- Lucide React Icons
- GitHub API

## 🐛 Troubleshooting

### Profile image not showing?
- Check file exists: `/public/profile.png`
- Clear browser cache
- Restart dev server

### GitHub projects not loading?
- Check internet connection
- Verify GitHub username
- Check browser console

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 🎯 What's Included

1. **Hero** - Your photo with animated glow, typing effect
2. **About** - Your story with feature cards
3. **Skills** - Animated progress bars
4. **Projects** - Dynamic GitHub integration
5. **Stats** - Live GitHub statistics
6. **Contact** - Contact form and links
7. **Footer** - Quick navigation

## 📧 Links

- **GitHub**: https://github.com/rtayan
- **Portfolio**: https://rtayan.github.io/Ayanweb/

## 📄 License

MIT License - Free to use for your portfolio!

---

**Built with ❤️ by Rt Ayan**

Ready to showcase your creative work! 🚀
