# Setup Instructions for Garage Door Website

## Environment Variables

Create a `.env.local` file in the root directory with the following content:

```
# Google Maps API Key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyAykQNc_nLDCiaKWyslPHAn5u9iJwWhZSM
```

## Video Setup

1. Create your 4 service videos (15-30 seconds each):
   - Spring Repair showcase
   - Door Installation process
   - Opener Services demonstration
   - General Repairs montage

2. Save them in `/public/videos/` with these exact names:
   - `spring-repair.mp4`
   - `door-installation.mp4`
   - `opener-services.mp4`
   - `general-repairs.mp4`

3. The carousel will automatically use your videos once added.

## Running the Project

```bash
# Install dependencies (if not already done)
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Features Implemented

- ✅ Modern, minimal design with bold typography
- ✅ Video carousel (like hi-ron.com) replacing service cards
- ✅ AI Chatbot with GPT-4.1-mini integration
- ✅ Interactive Google Maps
- ✅ Fully responsive design
- ✅ SEO-optimized content (reworded from original)
- ✅ 27+ location pages for local SEO
- ✅ Contact form with validation
- ✅ Smooth animations and transitions

## Customization

- **Colors**: Edit in `tailwind.config.js`
- **Content**: All text is in respective component files
- **Chatbot Responses**: Modify system prompt in `/src/app/api/chat/route.ts`

## Deployment

This site is optimized for deployment on Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

The site will automatically build and deploy with each push to main branch.