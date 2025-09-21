# MindWell - AI-Powered Mental Wellness Platform for Indian Youth

## Overview

MindWell is a comprehensive mental wellness solution designed specifically for Indian youth, addressing the mental health stigma and providing accessible, confidential support through AI-powered conversations and curated resources.

## Features

### 🏠 **Homepage**
- Stunning animated purple and black gradient background
- Floating particles and dynamic orb animations
- Responsive hero section with compelling call-to-action
- Feature highlights with statistics about mental health in India
- Mobile-responsive navigation with hamburger menu

### 💬 **AI Chat Interface**
- Confidential AI companion trained for mental health support
- Cultural sensitivity for Indian youth contexts
- Mood tracking integration
- Real-time typing indicators
- Secure and private conversations
- Mobile-optimized chat experience

### 📚 **Resources Section**
- Curated mental health articles and guides
- Interactive tools (breathing exercises, mood tracker, etc.)
- Emergency helpline contacts (KIRAN, Vandrevala Foundation)
- Video resources and educational content
- Categorized filtering system
- Quick wellness tools dashboard

### 🎨 **Design Features**
- Purple and black theme throughout
- Smooth animations using Framer Motion
- Responsive design for all devices
- Accessible UI/UX with proper contrast
- Interactive hover effects and micro-animations

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Turbopack

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd youth-mental-wellness
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
├── components/
│   ├── Layout.tsx           # Main layout with navigation
│   ├── HomePage.tsx         # Homepage content
│   ├── ChatInterface.tsx    # AI chat component
│   └── ResourcesSection.tsx # Resources and tools
```

## Key Components

### Layout Component
- Navigation system with smooth transitions
- Mobile hamburger menu
- Floating chat action button
- Animated background elements

### HomePage Component
- Hero section with animated elements
- Feature showcase
- Statistics section
- Call-to-action areas

### ChatInterface Component
- Real-time chat simulation
- Mood tracking integration
- Contextual AI responses
- Privacy indicators

### ResourcesSection Component
- Resource categorization
- Interactive modals
- Emergency contact section
- Quick tools dashboard

## Mental Health Resources Included

### Emergency Helplines
- **KIRAN**: 1800-599-0019 (24/7 Government helpline)
- **Vandrevala Foundation**: 9999-666-555 (Free counseling)

### Educational Content
- Academic anxiety management
- Family pressure coping strategies
- Stigma awareness articles
- Cultural sensitivity guides

### Interactive Tools
- 4-7-8 Breathing technique
- Daily mood tracker
- 5-minute meditation
- Gratitude journaling

## Responsive Design

The website is fully responsive with breakpoints for:
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+
- Large screens: 1440px+

## Accessibility Features

- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- Color contrast compliance
- Screen reader compatibility

## Deployment Options

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

### Self-hosted
1. Build: `npm run build`
2. Start: `npm run start`
3. Configure reverse proxy (nginx/Apache)

## Environment Configuration

Create a `.env.local` file for environment variables:
```env
# Add any API keys or configuration here
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- CSS optimization with Tailwind CSS
- Bundle optimization with Turbopack

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Cultural Sensitivity

This platform is designed with Indian cultural contexts in mind:
- Understanding of family pressures
- Academic stress recognition
- Social stigma awareness
- Culturally appropriate language and examples

## Privacy & Security

- No personal data storage
- Client-side conversation handling
- Secure HTTPS connections
- Privacy-first design principles

## Support

For technical support or questions:
- Check the documentation
- Review the code comments
- Test in different browsers
- Verify responsive behavior

## License

This project is created for the Gen AI Hackathon focusing on mental wellness for Indian youth.

---

**Remember**: This is a demonstration platform. For real mental health concerns, please consult qualified professionals or use the provided helpline numbers.