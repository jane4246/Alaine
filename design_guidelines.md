# Educational Content Platform Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by premium educational platforms like Coursera, MasterClass, and Udemy, emphasizing trust, professionalism, and content value perception.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Brand Primary: 220 85% 25% (deep professional blue)
- Brand Secondary: 220 20% 95% (light neutral)

**Dark Mode:**
- Background: 220 15% 8% (dark blue-gray)
- Surface: 220 12% 12% (elevated surfaces)
- Text Primary: 0 0% 95% (near white)

**Accent Colors:**
- Success (payment): 142 70% 45% (trusted green)
- Warning (time limit): 25 85% 60% (amber warning)

### Typography
- **Primary Font:** Inter (via Google Fonts CDN)
- **Headings:** Font weights 600-700, sizes from text-xl to text-4xl
- **Body:** Font weight 400-500, text-base to text-lg for readability

### Layout System
**Tailwind Spacing Units:** Consistent use of 4, 6, 8, 12, 16, 24 for spacing (p-4, m-6, gap-8, etc.)

### Component Library

**Navigation:**
- Clean header with logo, topic navigation, user account/payment status
- Breadcrumb navigation for topic hierarchy
- Sticky progress indicator showing remaining viewing time

**Content Display:**
- Secure content viewer with overlay protection
- Topic cards showing price (200 shillings), preview, and purchase button
- Payment status indicators and access timers

**Security Elements:**
- Watermark overlays with user identification
- Right-click disabled messaging
- Session timeout warnings
- Screenshot detection alerts

**Forms & CTAs:**
- Prominent payment buttons with Stripe integration
- Secure login/registration forms
- Subscription management interface

### Visual Treatment
**Professional Trust-Building:**
- Clean, minimalist design emphasizing content value
- Subtle shadows and borders for depth without distraction
- Consistent card-based layouts for topics and content

**Security Visual Cues:**
- Lock icons for premium content
- Timer displays for access duration
- Secure payment badges and SSL indicators

### Images
**Hero Section:** Medium-sized hero image showing students learning/studying, positioned above fold with transparent overlay and CTA buttons with blurred backgrounds.

**Topic Thumbnails:** Consistent placeholder images for each of the 10 topics, using abstract educational icons or subject-related imagery.

**Trust Signals:** Small security badges, payment provider logos, and testimonial photos if available.

### Animations
Minimal and purposeful:
- Smooth transitions for payment modals
- Subtle loading states for content access
- Timer countdown animations

### Key Design Principles
1. **Trust & Security:** Visual emphasis on platform security and legitimate payment processing
2. **Content Value:** Design that justifies the 200 shilling price point per topic
3. **Time Awareness:** Clear indication of 1-hour viewing limits and remaining time
4. **Professional Credibility:** Clean, educational platform aesthetic that builds confidence