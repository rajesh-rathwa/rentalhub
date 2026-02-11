# 🚗 RentalHub

A comprehensive vehicle rental management platform built with React 18 and Vite. Experience seamless car rentals with modern UI, fleet management, and booking systems.

## ✨ Features

### 🚗 Vehicle Rental Services
- **Fleet Management**: Comprehensive vehicle inventory and management
- **Online Booking**: Easy-to-use booking system with availability checks
- **Search & Filter**: Advanced filtering by type, price, and availability
- **Pricing Plans**: Flexible rental packages and pricing options
- **Real-time Availability**: Live vehicle availability updates

### 🎨 User Experience
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Responsive Design**: Works seamlessly on all devices
- **Smooth Navigation**: React Router for seamless page transitions
- **Toast Notifications**: User-friendly feedback with React Toastify
- **Interactive Elements**: Engaging components and animations

### 📱 Business Features
- **Contact Management**: Integrated contact forms and communication
- **Team Information**: Professional team showcase
- **Blog Integration**: Content management for marketing
- **FAQ System**: Comprehensive frequently asked questions
- **Legal Pages**: Terms of service and privacy policy

### 🔧 Technical Features
- **Component Architecture**: Modular, reusable React components
- **Modern Build Tools**: Vite for fast development and building
- **Code Quality**: ESLint configuration for clean code
- **Icon Integration**: Lucide React for beautiful icons

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 5
- **Routing**: React Router DOM 7
- **Styling**: Tailwind CSS 3 with custom plugins
- **Icons**: Lucide React
- **Notifications**: React Toastify
- **Build Tools**: PostCSS, Autoprefixer
- **Code Quality**: ESLint configuration

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/rentalhub.git
   cd rentalhub
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
rentalhub/
├── public/                 # Static assets
├── src/
│   ├── Components/         # Reusable components
│   │   ├── Banner.jsx         # Hero banner component
│   │   ├── Blog.jsx           # Blog section
│   │   ├── BookingModal.jsx   # Booking form modal
│   │   ├── Contact.jsx        # Contact form
│   │   ├── Fleet.jsx          # Vehicle fleet display
│   │   ├── Footer.jsx         # Application footer
│   │   ├── FunFacts.jsx       # Fun facts section
│   │   ├── Hero.jsx           # Hero section
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Offers.jsx          # Special offers
│   │   ├── Request.jsx         # Rental request form
│   │   └── SearchFilter.jsx   # Search and filter
│   ├── Pages/              # Page components
│   │   ├── AboutPage.jsx      # About us page
│   │   ├── ContactPage.jsx    # Contact page
│   │   ├── FaqPage.jsx        # FAQ page
│   │   ├── FleetPage.jsx       # Fleet page
│   │   ├── HomePage.jsx       # Home page
│   │   ├── PricingPage.jsx    # Pricing page
│   │   ├── PrivacyPage.jsx     # Privacy policy
│   │   ├── TeamPage.jsx       # Team page
│   │   └── TermsPage.jsx       # Terms of service
│   ├── assets/             # Static assets
│   ├── images/             # Image assets
│   ├── App.css             # App-specific styles
│   ├── App.jsx             # Main app component
│   ├── styles.css          # Global styles
│   └── main.jsx            # App entry point
├── .gitignore             # Git ignore file
├── README.md              # Project documentation
├── TODO.md               # Development tasks
├── package.json           # Project dependencies
├── postcss.config.js      # PostCSS configuration
├── tailwind.config.js     # Tailwind configuration
└── vite.config.js         # Vite configuration
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=RentalHub
VITE_STRIPE_KEY=your_stripe_api_key
VITE_EMAIL_SERVICE=your_email_service_key
VITE_MAPS_API_KEY=your_maps_api_key
```

## 🎨 Customization

### Adding New Vehicles
1. Update vehicle data in `src/Components/Fleet.jsx`
2. Add new vehicle types to search filters
3. Update pricing in `src/Components/PricingPage.jsx`

### Modifying Booking System
- Customize booking flow in `src/Components/BookingModal.jsx`
- Update availability logic
- Modify confirmation emails

### UI Customization
- Modify colors in `src/styles.css`
- Update Tailwind configuration in `tailwind.config.js`
- Customize component styles in `src/App.css`

### Adding New Pages
1. Create page component in `src/Pages/`
2. Add route in `src/App.jsx`
3. Update navigation in `src/Components/Navbar.jsx`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Deploy to Netlify
1. Connect your repository to Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Environment Variables for Production
Set these in your deployment platform:
- `VITE_API_URL` - Your production API endpoint
- `VITE_STRIPE_KEY` - Your Stripe API key for payments
- `VITE_EMAIL_SERVICE` - Your email service API key
- `VITE_MAPS_API_KEY` - Your maps API key

## 🎯 Features Overview

### Vehicle Management
- **Fleet Display**: Show all available vehicles
- **Search & Filter**: Find vehicles by type, price, features
- **Availability Check**: Real-time availability status
- **Booking System**: Complete booking workflow
- **Pricing Display**: Clear pricing information

### User Experience
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Clean, professional interface
- **Smooth Navigation**: Single-page application feel
- **Toast Notifications**: Non-intrusive user feedback
- **Interactive Elements**: Engaging user interactions

### Business Operations
- **Contact Forms**: Lead generation and customer service
- **Team Showcase**: Professional team presentation
- **Content Management**: Blog and FAQ system
- **Legal Compliance**: Terms and privacy pages

## 📊 Component Architecture

### Reusable Components
- **Banner**: Hero sections and promotional content
- **BookingModal**: Interactive booking forms
- **SearchFilter**: Advanced filtering capabilities
- **Fleet**: Vehicle display and management
- **Contact**: Form handling and validation

### Page Components
- **HomePage**: Landing page with hero and features
- **FleetPage**: Vehicle inventory display
- **PricingPage**: Rental packages and pricing
- **ContactPage**: Customer service and inquiries

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Guidelines
- Follow existing code style
- Use semantic HTML5 elements
- Write clean, readable components
- Test booking functionality
- Document new features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The JavaScript library for building user interfaces
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [React Router](https://reactrouter.com/) - Declarative routing for React
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Lucide React](https://lucide.dev/) - Beautiful & consistent icon toolkit
- [React Toastify](https://fkhadra.github.io/react-toastify/) - React notification library

## 📞 Support

If you have any questions or need support, please:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

## 🌟 Show Your Support

If you like this project, please give it a ⭐ on GitHub!

---

**Built with ❤️ for the vehicle rental industry**
