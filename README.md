# 🚀 Modern Chat Application

A real-time chat application built with React frontend and Express backend, featuring modern dark theme, emoji support, and Lottie animations.

## ✨ Features

- **Real-time Chat**: Socket.IO powered instant messaging
- **Modern UI**: Dark theme with gradient accents and smooth animations
- **Mobile Responsive**: Optimized for both desktop and mobile devices
- **Emoji Support**: Built-in emoji picker for expressive conversations
- **Lottie Animations**: Beautiful animated elements throughout the interface
- **User Management**: Set custom display names and track online status

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time communication
- **Emoji Mart** - Emoji picker component
- **React Lottie Player** - Lottie animation support

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Socket.IO** - Real-time bidirectional communication
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development server with auto-restart

## 🚀 Quick Start

### Prerequisites
- Node.js 20.11+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd chat-app
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Start the servers**
   ```bash
   # Terminal 1: Start backend (port 4000)
   cd backend
   npm run dev
   
   # Terminal 2: Start frontend (port 5173)
   cd frontend
   npm run dev
   ```

4. **Access the app**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:4000

## 📱 Mobile Access

To access from mobile devices on the same network:
1. Note the Network URL shown by Vite (e.g., `http://192.168.x.x:5173`)
2. Use this URL on your mobile device
3. Ensure both devices are on the same Wi-Fi network

## 🔧 Development

### Project Structure
```
chat-app/
├── backend/           # Express + Socket.IO server
│   ├── index.js      # Main server file
│   └── package.json  # Backend dependencies
├── frontend/         # React application
│   ├── src/         # Source code
│   ├── public/      # Static assets
│   └── package.json # Frontend dependencies
├── drill.sh         # Auto-commit and push script
└── README.md        # This file
```

### Available Scripts

#### Backend
```bash
cd backend
npm run dev    # Start with nodemon (auto-restart)
npm start      # Start production server
```

#### Frontend
```bash
cd frontend
npm run dev    # Start Vite dev server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🚀 Drill Script

The `drill.sh` script automates the git workflow:

### Usage
```bash
# Auto-commit with generated message
./drill.sh

# Commit with custom message
./drill.sh "Your custom commit message"
```

### What it does
1. ✅ Stages all modified/untracked files
2. 💬 Creates intelligent commit message (or uses custom)
3. 🚀 Pushes to upstream (if remote configured)
4. 📊 Shows summary of changes

### Setup Remote (First time only)
```bash
git remote add origin <your-github-repo-url>
git branch -M main  # Optional: rename master to main
```

## 🎨 Customization

### Changing Lottie Animation
Edit `frontend/src/App.jsx`:
```jsx
<Lottie
  loop
  play
  src="https://assets10.lottiefiles.com/packages/lf20_touohxv0.json" // Change this URL
  style={{ height: 32, width: 32 }}
/>
```

### Adding Local Lottie Files
1. Place `.json` files in `frontend/public/`
2. Update src: `src="/your-animation.json"`

### Theme Colors
Modify Tailwind classes in `frontend/src/App.jsx`:
- Background: `bg-neutral-900`, `bg-neutral-800`
- Accents: `from-indigo-500 via-fuchsia-500 to-rose-500`
- Borders: `border-neutral-700`, `border-neutral-800`

## 🔒 Environment Variables

Create `.env` files for custom configuration:

### Frontend (.env)
```env
VITE_BACKEND_URL=http://localhost:4000
```

### Backend (.env)
```env
PORT=4000
NODE_ENV=development
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Render)
```bash
cd backend
npm start
# Set NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run the drill script: `./drill.sh "Description of changes"`
5. Push and create a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

**Frontend won't connect to backend**
- Ensure backend is running on port 4000
- Check CORS settings in backend
- Verify network URL for mobile access

**Emoji picker not working**
- Check if all emoji dependencies are installed
- Verify PostCSS configuration

**Mobile layout issues**
- Use `100dvh` for proper mobile viewport
- Check sticky positioning and safe-area-inset

**Socket connection errors**
- Verify backend is accessible from frontend
- Check firewall/network settings

### Getting Help
- Check the console for error messages
- Verify all dependencies are installed
- Ensure Node.js version compatibility
