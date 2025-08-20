# 🌤️ Weather App

A beautiful, modern weather application built with vanilla JavaScript, featuring real-time weather data, temperature unit conversion, and a stunning glassmorphism UI design.

![Weather App Demo](https://img.shields.io/badge/Status-Live-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-ISC-yellow)

## ✨ Features

### 🌍 **Weather Data**

- **Real-time weather information** for any city worldwide
- **7-day forecast** with daily temperature and conditions
- **Comprehensive weather details** including humidity, precipitation, wind speed, and "feels like" temperature
- **Dynamic weather icons** that match current conditions

### 🎨 **Modern UI/UX**

- **Glassmorphism design** with blur effects and transparency
- **Responsive layout** that works on desktop, tablet, and mobile
- **Smooth animations** and hover effects
- **Beautiful gradient backgrounds** with sky-themed colors
- **Loading states** with centered modal dialogs

### 🔧 **Smart Features**

- **Temperature unit toggle** - Switch between Fahrenheit and Celsius
- **Input validation** - Prevents invalid searches with smart error handling
- **Enter key support** - Search by pressing Enter
- **Auto-clear search** - Input clears after successful searches
- **Error handling** - User-friendly error messages

## 🚀 Live Demo

**[View Live Demo](https://saifali17x.github.io/Weather-App/)**

## 📱 Screenshots

_Add screenshots here showcasing the app's beautiful design and features_

## 🛠️ Tech Stack

- **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3
- **Build Tool:** Webpack 5
- **API:** Visual Crossing Weather API
- **Styling:** CSS Grid, Flexbox, Glassmorphism
- **Date Handling:** date-fns library
- **Development:** ESLint, Prettier, Hot Reload

## ⚡ Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/saifali17x/Weather-App.git
   cd Weather-App
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:8080
   ```

## 📦 Build & Deploy

### Development

```bash
npm start          # Start dev server with hot reload
npm run lint       # Run ESLint
npm run lint:fix   # Fix ESLint issues
npm run format     # Format code with Prettier
```

### Production

```bash
npm run build      # Build for production
npm run deploy     # Deploy to GitHub Pages
```

## 🏗️ Project Structure

```
Weather-App/
├── src/
│   ├── index.js          # Main application entry point
│   ├── api.js            # Weather API integration
│   ├── dom.js            # DOM element selectors
│   ├── styles.css        # Main stylesheet
│   └── template.html     # HTML template
├── assets/
│   ├── fetch-loading-pulse.svg
│   └── weather-showers-favicon.svg
├── dist/                 # Production build output
├── webpack.dev.js        # Development webpack config
├── webpack.prod.js       # Production webpack config
├── webpack.common.js     # Shared webpack config
├── package.json
└── README.md
```

## 🎯 Key Components

### **API Integration** (`api.js`)

- Fetches weather data from Visual Crossing API
- Input validation and error handling
- Data transformation and formatting

### **DOM Management** (`dom.js`)

- Centralized DOM element selectors
- Clean separation of concerns

### **User Interface** (`index.js`)

- Event handling and user interactions
- Temperature unit conversion
- Dynamic content updates

### **Styling** (`styles.css`)

- Glassmorphism design system
- Responsive breakpoints
- Animation keyframes

## 🌡️ API Integration

This app uses the **Visual Crossing Weather API** to fetch real-time weather data. The API provides:

- Current weather conditions
- 7-day forecast
- Historical weather data
- Global coverage

**API Features Used:**

- Location-based weather search
- Comprehensive weather metrics
- Weather condition icons
- Multi-day forecasts

## 🎨 Design System

### **Color Palette**

- Primary: Sky Blue Gradient (`#74b9ff` to `#0984e3`)
- Secondary: Green (`#00b894`)
- Accent: Orange/Red (`#e17055` to `#d63031`)
- Surface: Glass White (`rgba(255, 255, 255, 0.95)`)

### **Typography**

- Font Family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Modern, clean, and highly readable

### **Effects**

- Glassmorphism with `backdrop-filter: blur(10px)`
- Smooth transitions and hover states
- Floating animations
- Card-based layout

## 🔒 Input Validation

The app includes smart input validation:

- **Pattern matching** for valid city names
- **API response validation** to ensure data accuracy
- **User-friendly error messages** with suggestions
- **Prevention of nonsensical searches**

## 📱 Responsive Design

- **Mobile-first approach** with progressive enhancement
- **Flexible grid system** that adapts to screen sizes
- **Touch-friendly interfaces** for mobile devices
- **Optimized performance** across devices

## 🚀 Performance Features

- **Webpack optimization** for minimal bundle size
- **Code splitting** and lazy loading
- **Efficient API calls** with proper error handling
- **CSS optimizations** for smooth animations

## 🧪 Development

### Code Quality

- **ESLint** for code linting
- **Prettier** for code formatting
- **Consistent code style** across the project

### Development Workflow

1. Hot reload development server
2. Automated code formatting
3. Git-based deployment to GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Visual Crossing** for the excellent weather API
- **Webpack** team for the amazing build tools
- **CSS Glassmorphism** community for design inspiration

## 📧 Contact

**GitHub:** [@saifali17x](https://github.com/saifali17x)  
**Project Link:** [https://github.com/saifali17x/Weather-App](https://github.com/saifali17x/Weather-App)

---

⭐ **Star this repo if you found it helpful!** ⭐
