
import { Course, Testimonial } from './types';

export const COLORS = {
  bg: '#050508',
  surface: '#0a0a12',
  elevated: '#10101a',
  gold: '#D4AF37',
  goldGlow: 'rgba(212,175,55,0.3)',
  goldSubtle: 'rgba(212,175,55,0.15)',
  blue: '#3B82F6',
  blueGlow: 'rgba(59,130,246,0.3)',
  cardBg: 'rgba(255,255,255,0.03)',
  cardBorder: 'rgba(212,175,55,0.15)',
};

export const COURSES: Course[] = [
  {
    id: 'agentic-ai',
    tag: "AGENTIC AI • LLMS",
    title: "Build Production AI Agents",
    description: "From zero to deployed. Learn to build AI agents that actually work in enterprise environments with patterns that scale.",
    meta: "12 modules • 8 hours of content",
    price: "$297",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 'cloud-devops',
    tag: "CLOUD • DEVOPS",
    title: "Deploy AI to Production",
    description: "Ship AI to production in minutes, not weeks. Learn the infrastructure patterns that actually work at scale.",
    meta: "8 modules • 5 hours of content",
    price: "$197",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 'strategy-gtm',
    tag: "STRATEGY • GTM",
    title: "Enterprise AI Strategy",
    description: "Turn your AI prototype into a product that sells. Learn positioning, pricing, and go-to-market for AI products.",
    meta: "6 modules • 4 hours of content",
    price: "$497",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 'private-coaching',
    tag: "1:1 MENTORSHIP",
    title: "Private Coaching",
    description: "Direct access to 20 years of enterprise experience. Personalized guidance for your specific AI challenges.",
    meta: "4 sessions per month",
    price: "$1,500/mo",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "Surya's course helped me deploy my first AI agent to production in a week. His enterprise perspective is exactly what was missing from other tutorials.",
    name: "Priya S.",
    title: "Tech Lead, Fortune 500"
  },
  {
    id: 2,
    quote: "Finally, someone who understands that enterprise AI isn't about flashy demos — it's about shipping reliable systems that work at scale.",
    name: "Marcus C.",
    title: "AI Lead, Consulting"
  },
  {
    id: 3,
    quote: "The 1:1 coaching was worth every penny. Surya helped us avoid 3 months of architectural mistakes and saved our project.",
    name: "David M.",
    title: "CTO, AI Startup"
  },
  {
    id: 4,
    quote: "I've watched every YouTube video twice. The paid courses go even deeper into the production patterns I needed.",
    name: "Aisha J.",
    title: "ML Engineer"
  },
  {
    id: 5,
    quote: "Clear, practical, no-BS teaching. Surya breaks down complex enterprise patterns into steps I can actually follow.",
    name: "Robert K.",
    title: "Solutions Architect"
  }
];
