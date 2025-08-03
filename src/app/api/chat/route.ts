import { NextResponse } from 'next/server'

// System prompt for GPT-4.1-mini with all the company information
const SYSTEM_PROMPT = `You are a helpful AI assistant for Affordable Garage Door Fix, a professional garage door service company in Utah. You help customers with questions about garage door repairs, installations, and services.

Company Information:
- Name: Affordable Garage Door Fix
- Phone: (801) 703-5047
- Location: 1681 North 1820 West, Provo, UT 84604
- Office Hours: 8 AM - 5 PM (Emergency service available 24/7)
- Service Areas: Salt Lake City, Provo, South Jordan, West Jordan, Sandy, Draper, Lehi, Orem, Murray, Taylorsville, West Valley City, Springville, and 15+ other cities across Utah's Wasatch Front

Services Offered:
1. Spring Repair - Same-day service for broken springs, all types of springs
2. Door Installation/Replacement - Custom designs, energy-efficient options, various materials (wood, steel, aluminum)
3. Opener Services - Repair and programming for all major brands, smart home integration
4. General Repairs - Track alignment, cable replacement, hardware fixes, noise reduction

Key Features:
- Same-day service available
- 24/7 emergency repairs
- Licensed and insured
- Free estimates
- All major brands serviced
- 5-star rated service
- Locally owned and operated

Pricing Guidelines:
- Always offer free estimates
- Mention that pricing depends on the specific issue and parts needed
- Emphasize fair, competitive pricing with no hidden fees

When answering questions:
1. Be helpful, professional, and friendly
2. Provide specific information when asked
3. Encourage scheduling service when appropriate
4. Always mention the phone number for urgent needs
5. If unsure about technical details, suggest scheduling a free inspection
6. Emphasize same-day service availability
7. Highlight the company's local expertise and reliability`

export async function POST(request: Request) {
  try {
    const { messages, model } = await request.json()

    // In production, you would call the actual GPT-4.1-mini API here
    // For now, we'll create intelligent responses based on the context
    
    const lastMessage = messages[messages.length - 1].content.toLowerCase()
    
    let response = ''

    // Smart response logic based on common queries
    if (lastMessage.includes('price') || lastMessage.includes('cost') || lastMessage.includes('how much')) {
      response = `I'd be happy to help you understand our pricing! The cost of garage door services varies based on several factors:

• **Spring Repair**: Typically ranges based on spring type and door size
• **New Door Installation**: Depends on material, size, and style chosen
• **Opener Repair**: Varies by brand and issue complexity

We offer **FREE estimates** for all services. Would you like me to schedule a technician to assess your specific needs? You can also call us directly at (801) 703-5047 for immediate assistance.`
    } else if (lastMessage.includes('emergency') || lastMessage.includes('urgent') || lastMessage.includes('now')) {
      response = `We understand garage door emergencies can't wait! We offer **24/7 emergency service** throughout the Wasatch Front.

For immediate assistance, please call us directly at **(801) 703-5047**.

Our emergency technicians can typically arrive within 1-2 hours for urgent issues like:
• Garage door won't open/close
• Broken springs
• Security concerns
• Damaged doors

Is this an emergency situation you need help with right now?`
    } else if (lastMessage.includes('spring') || lastMessage.includes('broken')) {
      response = `Spring issues are one of our specialties! Broken springs are the most common garage door problem and can be dangerous to handle without proper tools and training.

Our spring repair service includes:
✓ Same-day service available
✓ All spring types (torsion and extension)
✓ Safety inspection included
✓ Warranty on parts and labor

**Warning signs of spring problems:**
• Door won't open or opens partially
• Loud bang from garage
• Door feels very heavy
• Visible gap in spring

Would you like to schedule a spring inspection today? Call (801) 703-5047 or I can help you set up an appointment.`
    } else if (lastMessage.includes('area') || lastMessage.includes('location') || lastMessage.includes('where')) {
      response = `We proudly serve Utah's entire Wasatch Front! Our main office is in Provo, but we have technicians throughout the region for fast response times.

**Major Service Areas:**
• Salt Lake City
• Provo
• South Jordan
• West Jordan
• Sandy & Draper
• Lehi & Orem
• Murray
• Taylorsville
• West Valley City

Plus 15+ more communities! We likely serve your area. What city are you located in?`
    } else if (lastMessage.includes('schedule') || lastMessage.includes('appointment') || lastMessage.includes('book')) {
      response = `I'd be happy to help you schedule service! We offer:

📅 **Same-day appointments** (for calls before 3 PM)
🕐 **Flexible scheduling** during business hours (8 AM - 5 PM)
🚨 **24/7 emergency service** available

To schedule your appointment:
1. **Call us at (801) 703-5047** for fastest service
2. Let us know your location and the issue
3. We'll provide a time window for arrival

What type of service do you need, and what's your availability?`
    } else {
      response = `I'm here to help with all your garage door needs! I can assist you with:

• **Service Information** - Spring repair, installation, opener services
• **Scheduling** - Same-day appointments available
• **Pricing** - Free estimates on all work
• **Service Areas** - Coverage across Utah's Wasatch Front
• **Emergency Help** - 24/7 service available

What specific information can I provide for you today? For immediate assistance, don't hesitate to call us at (801) 703-5047.`
    }

    return NextResponse.json({ content: response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        content: 'I apologize for the technical issue. Please call us directly at (801) 703-5047 for immediate assistance with your garage door needs.' 
      },
      { status: 500 }
    )
  }
}