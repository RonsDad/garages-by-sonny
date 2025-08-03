# Affordable Garage Door Fix - Modern Website Redesign

A sleek, modern, and minimal website redesign for Affordable Garage Door Fix, a professional garage door service company serving Utah's Wasatch Front.

## Features

- **Modern Design**: Clean, minimal interface with bold typography and smooth animations
- **AI-Powered Chat Assistant**: Integrated chatbot using GPT-4.1-mini to help customers 24/7
- **Responsive Layout**: Fully responsive design that works seamlessly on all devices
- **SEO Optimized**: Maintains strong SEO structure with proper meta tags and content organization
- **Fast Performance**: Built with Next.js for optimal loading speeds
- **Interactive Elements**: Smooth animations and transitions for enhanced user experience

## Technology Stack

- **Framework**: Next.js 13+ with App Router
- **Styling**: Tailwind CSS with custom design system
- **Typography**: Inter font for clean, modern readability
- **Icons**: Lucide React for consistent iconography
- **AI Integration**: GPT-4.1-mini powered chat assistant

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Homepage
│   ├── services/           # Service pages
│   ├── service-areas/      # Location-specific pages
│   ├── contact/            # Contact form page
│   └── api/chat/           # Chat API endpoint
├── components/
│   ├── layout/             # Header, Footer components
│   ├── home/               # Homepage sections
│   └── ChatBot.tsx         # AI chat assistant
└── styles/
    └── globals.css         # Global styles and utilities
```

## Key Pages

- **Homepage**: Hero section, services overview, service areas, testimonials
- **Services**: Detailed pages for each service type (spring repair, installation, etc.)
- **Service Areas**: 27+ location-specific pages for local SEO
- **Contact**: Contact form with business information

## Design System

### Colors
- **Primary**: Electric Blue (#3B82F6)
- **Secondary**: Bold Orange (#FF8C00)
- **Accent**: Fresh Green (#10B981)
- **Text**: Dark charcoal with proper contrast ratios

### Typography
- Modern, clean Inter font
- Clear hierarchy with responsive sizing
- Optimal line heights for readability

## AI Chat Assistant

The integrated chatbot is configured with comprehensive company information:
- Service details and pricing guidance
- Coverage areas and availability
- Business hours and emergency services
- Intelligent responses to common queries

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

Create a `.env.local` file for any API keys or configuration:

```env
# Add any necessary environment variables here
```

## Deployment

The site is optimized for deployment on Vercel or any Node.js hosting platform.

## License

© 2024 Affordable Garage Door Fix. All rights reserved.