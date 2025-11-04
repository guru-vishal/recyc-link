# 🗑️ RecycLink Frontend

A beautiful, modern frontend application for controlling and monitoring your RecycLink intelligent waste management system. Built with React, Vite, and Tailwind CSS.

![RecycLink](https://img.shields.io/badge/Status-Active-success)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.18-38bdf8)

## ✨ Features

- 🔐 **User Authentication** - Secure login system
- 📊 **Real-time Monitoring** - Live sensor data display (temperature, humidity, air quality)
- 🎛️ **Compartment Control** - Open/close recyclable and non-recyclable compartments
- 👥 **Multi-user Support** - Handles concurrent users with locking mechanism
- 🎨 **Beautiful UI** - Modern design with smooth animations
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ⚡ **Real-time Updates** - Auto-refresh sensor data every 3 seconds

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
smart-bin-frontend/
├── src/
│   ├── components/          # React components
│   │   ├── LoginForm.jsx    # User login interface
│   │   ├── Dashboard.jsx    # Main control dashboard
│   │   ├── SensorDisplay.jsx # Real-time sensor data
│   │   ├── CompartmentControl.jsx # Bin controls
│   │   ├── Toast.jsx        # Notification component
│   │   └── LoadingSpinner.jsx # Loading indicator
│   ├── services/
│   │   └── api.js           # API communication layer
│   ├── App.jsx              # Main application component
│   ├── App.css              # Additional styles
│   ├── index.css            # Tailwind & global styles
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── README.md               # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Green (Recyclable) - `#22c55e`
- **Secondary**: Blue (Non-recyclable) - `#3b82f6`
- **Background**: Dark gradient with slate tones
- **Accents**: Orange (Temperature), Blue (Humidity), Purple (Air Quality)

### Animations
- ✅ Fade-in on page load
- ✅ Slide animations for components
- ✅ Pulse effects for status indicators
- ✅ Smooth transitions on hover
- ✅ Loading spinners
- ✅ Toast notifications

### Components

#### 1. **LoginForm**
- Centered login card with glassmorphism effect
- Username and password fields
- Error handling with animated alerts
- Loading state with spinner

#### 2. **Dashboard**
- Header with user info and logout button
- Bin status overview
- Real-time sensor display grid
- Compartment control panel

#### 3. **SensorDisplay**
- Three sensor cards (Temperature, Humidity, Air Quality)
- Animated progress bars
- Color-coded status indicators
- Warning badges for high values

#### 4. **CompartmentControl**
- Two compartment cards (Recyclable / Non-recyclable)
- Open/Close buttons with animations
- Status badges (OPEN/CLOSED)
- Lock mechanism for concurrent users

#### 5. **Toast**
- Success, error, warning, info types
- Auto-dismiss after 3 seconds
- Slide-in animation
- Close button

## 🔌 API Integration

The frontend communicates with the NodeMCU backend through REST API:

### Endpoints

```javascript
// Login
POST /login
Body: { username, password }

// Get sensor data
GET /sensors
Response: { temperature, humidity, gasLevel }

// Get bin status
GET /status
Response: { isOccupied, recyclableLid, nonRecyclableLid, activeUser }

// Control compartment
POST /control
Body: { compartment: 'recyclable' | 'nonRecyclable', action: 'open' | 'close' }
```

### Configuration

Update the API base URL in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://192.168.4.1' // NodeMCU IP
```

## 📦 Build for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

The built files will be in the `dist/` folder, ready for deployment.

## 🌐 Deployment Options

### Option 1: Host on NodeMCU (SPIFFS)
1. Build the project: `npm run build`
2. Upload `dist/` files to NodeMCU SPIFFS
3. Serve files from NodeMCU

### Option 2: Separate Web Server
1. Deploy to Vercel, Netlify, or GitHub Pages
2. Update CORS settings on NodeMCU
3. Update API base URL in the frontend

### Option 3: Local Network
1. Run dev server on local machine
2. Connect to same WiFi as NodeMCU
3. Access from any device on the network

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Adding New Features

1. **New Component**: Create in `src/components/`
2. **New API Endpoint**: Add to `src/services/api.js`
3. **Styling**: Use Tailwind classes or extend in `tailwind.config.js`

## 🎯 Future Enhancements

- [ ] WebSocket for real-time updates (replace polling)
- [ ] Historical data charts
- [ ] Fill level indicators
- [ ] Email/SMS notifications
- [ ] Multiple bin support
- [ ] Admin dashboard
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Offline mode

## 🐛 Troubleshooting

### Can't connect to NodeMCU
- Check if you're connected to the NodeMCU WiFi network
- Verify the IP address in `src/services/api.js`
- Check NodeMCU serial monitor for errors

### Styling not working
- Make sure Tailwind CSS is properly configured
- Run `npm install` to install all dependencies
- Clear browser cache and restart dev server

### Build errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (18+ required)

## 📄 License

---

This project is part of the RecycLink intelligent waste management system.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

Made with ❤️ for a cleaner environment 🌍

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
