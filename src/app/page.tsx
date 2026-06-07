'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Leaf, Menu, X, Phone, Mail, MapPin, Clock, ChevronDown,
  TreePine, ClipboardList, Droplets, BrickWall, Sun, Lightbulb,
  Building2, Sprout, Flame, CheckCircle2, Star, ArrowRight,
  Shield, Users, Award, Heart, Facebook, Instagram, Linkedin,
  ChevronLeft, ChevronRight, Send, CalendarDays, Home,
  Building, Sparkles, ArrowUp, Quote, ExternalLink
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose
} from '@/components/ui/dialog';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose
} from '@/components/ui/sheet';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import {
  Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext
} from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';
import ChatWidget from '@/components/chat-widget';

/* ─────────── DATA ─────────── */

const SERVICES = [
  {
    id: 'landscape-design',
    title: 'Landscape Design & Build',
    shortDesc: 'Custom landscape designs that transform your vision into reality, from concept to completion.',
    image: '/images/service-design.jpg',
    icon: Leaf,
    detail: `At Buccola Landscape Services, our Landscape Design & Build service is the cornerstone of what we do. For over 25 years, we've been creating stunning outdoor spaces that seamlessly blend aesthetics with functionality across Southern California.\n\nOur certified landscape architects work closely with you to understand your lifestyle, preferences, and budget. We create detailed 3D renderings and plans that bring your vision to life before a single shovel hits the ground. From intimate residential gardens to expansive commercial campuses, our design-build approach ensures seamless communication and flawless execution.\n\nEvery project incorporates sustainable practices, native plant selections, and water-smart solutions tailored to the Southern California climate. We handle everything from initial concept drawings and permit acquisition to final installation and walkthrough.`,
    features: [
      'Custom 3D landscape design renderings',
      'Complete design-build project management',
      'Native & drought-tolerant plant selection',
      'Permit acquisition & HOA compliance',
      'Sustainable & eco-friendly practices',
      'Licensed CA contractor (B & C-27)',
      'Project timeline & budget transparency',
      'Post-installation care guidance'
    ]
  },
  {
    id: 'landscape-maintenance',
    title: 'Landscape Maintenance',
    shortDesc: 'Comprehensive maintenance programs to keep your property looking pristine year-round.',
    image: '/images/service-maintenance.jpg',
    icon: ClipboardList,
    detail: `Our Landscape Maintenance service ensures your outdoor investment stays beautiful and healthy throughout every season. We offer customizable maintenance programs designed specifically for Southern California's unique growing conditions.\n\nFrom weekly mowing and edging to seasonal pruning, fertilization, and pest management, our trained crews handle every aspect of landscape care. We use professional-grade equipment and EPA-approved products to deliver consistent, reliable results.\n\nWhether you need basic lawn care or a comprehensive property management plan, we tailor our services to fit your needs and budget. Our maintenance clients enjoy priority scheduling, discounted enhancements, and the peace of mind that comes with knowing your property is in expert hands.`,
    features: [
      'Weekly, bi-weekly, or monthly service schedules',
      'Mowing, edging & blowing',
      'Seasonal pruning & trimming',
      'Fertilization & weed control',
      'Pest & disease management',
      'Irrigation system monitoring',
      'Seasonal color rotations',
      'Detailed service reports'
    ]
  },
  {
    id: 'tree-care',
    title: 'Tree Care & Arborist',
    shortDesc: 'Expert tree care services from certified arborists who keep your trees healthy and safe.',
    image: '/images/service-tree.jpg',
    icon: TreePine,
    detail: `Our Tree Care & Arborist services are led by ISA-certified arborists who understand the unique needs of Southern California's diverse tree population. From majestic oaks to tropical palms, we provide expert care that keeps your trees healthy, safe, and beautiful.\n\nWe offer comprehensive tree services including health assessments, pest diagnosis, structural pruning, crown reduction, and safe removal when necessary. Our team specializes in preserving mature trees while ensuring they don't pose risks to your property or family.\n\nRegular tree care not only enhances your property's curb appeal but also protects your investment. A well-maintained tree canopy provides shade, reduces energy costs, and can increase property values by up to 15%.`,
    features: [
      'ISA-certified arborist consultations',
      'Tree health assessments & diagnostics',
      'Crown thinning, raising & reduction',
      'Structural & corrective pruning',
      'Pest & disease treatment',
      'Safe tree removal & stump grinding',
      'Palm tree trimming & maintenance',
      'Emergency storm damage response'
    ]
  },
  {
    id: 'irrigation',
    title: 'Irrigation & Water Management',
    shortDesc: 'Smart irrigation solutions that conserve water while keeping your landscape thriving.',
    image: '/images/service-irrigation.jpg',
    icon: Droplets,
    detail: `Water is Southern California's most precious resource, and our Irrigation & Water Management services are designed to maximize efficiency while keeping your landscape lush and healthy. We specialize in smart irrigation technology that can reduce your water usage by up to 50%.\n\nOur certified irrigation technicians design, install, and maintain systems tailored to your property's specific needs. From drip irrigation for garden beds to rotary systems for lawns, we ensure every drop counts. We also offer water audits, smart controller upgrades, and retrofitting services for older, inefficient systems.\n\nWith California's ongoing drought conditions and rising water rates, investing in an efficient irrigation system is not just environmentally responsible—it's financially smart. Our clients typically see a return on their investment within the first year through reduced water bills.`,
    features: [
      'Smart WiFi-controlled irrigation systems',
      'Water audit & efficiency consulting',
      'Drip irrigation installation & repair',
      'Sprinkler system upgrades & retrofits',
      'Rain sensor & weather-based controllers',
      'Leak detection & repair',
      'Backflow prevention testing',
      'Monthly water usage monitoring'
    ]
  },
  {
    id: 'hardscape',
    title: 'Hardscape & Outdoor Living',
    shortDesc: 'Beautiful hardscape features and outdoor living spaces that extend your home beyond walls.',
    image: '/images/service-hardscape.jpg',
    icon: BrickWall,
    detail: `Transform your backyard into an outdoor oasis with our Hardscape & Outdoor Living services. We design and build stunning outdoor spaces that seamlessly extend your living area, creating perfect spots for relaxation, entertainment, and family gatherings.\n\nOur skilled craftsmen work with premium materials including natural stone, pavers, concrete, and wood to create custom patios, walkways, retaining walls, outdoor kitchens, fire pits, and more. Every project is engineered for proper drainage, structural integrity, and lasting beauty.\n\nWhether you envision a cozy fire pit area, a fully-equipped outdoor kitchen, or an elegant paver patio with a pergola, our design team will create a space that reflects your style and enhances your lifestyle. All our hardscape work comes with a comprehensive warranty.`,
    features: [
      'Custom patio design & installation',
      'Outdoor kitchens & BBQ islands',
      'Fire pits & outdoor fireplaces',
      'Retaining walls & garden walls',
      'Pergolas, arbors & shade structures',
      'Decorative concrete & paver walkways',
      'Outdoor lighting integration',
      'Drainage solutions & grading'
    ]
  },
  {
    id: 'drought-tolerant',
    title: 'Drought-Tolerant Landscaping',
    shortDesc: 'Beautiful, water-wise landscapes designed for Southern California\u2019s dry climate.',
    image: '/images/service-drought.jpg',
    icon: Sun,
    detail: `Our Drought-Tolerant Landscaping service creates stunning outdoor spaces that thrive in Southern California's arid climate while dramatically reducing water consumption. We specialize in converting thirsty lawns into vibrant, sustainable landscapes using California native and Mediterranean-adapted plants.\n\nWe take advantage of regional water rebate programs, including the Metropolitan Water District's turf removal program, which can provide significant financial incentives for converting your lawn. Our team handles the entire process from design and rebate application to installation and ongoing care guidance.\n\nA well-designed drought-tolerant landscape isn't just about rocks and cacti. We create lush, colorful gardens featuring lavender, sage, succulents, ornamental grasses, and flowering natives that provide year-round beauty while using a fraction of the water of traditional landscapes.`,
    features: [
      'Turf removal & lawn conversion',
      'Water rebate program assistance',
      'California native plant selection',
      'Mediterranean garden design',
      'Succulent & cactus gardens',
      'Decorative rock & gravel installation',
      'Drip irrigation integration',
      'Low-maintenance landscape plans'
    ]
  },
  {
    id: 'outdoor-lighting',
    title: 'Outdoor Lighting',
    shortDesc: 'Professional landscape lighting that enhances beauty, safety, and security after dark.',
    image: '/images/service-lighting.jpg',
    icon: Lightbulb,
    detail: `Our Outdoor Lighting service transforms your property after dark, creating ambiance, enhancing safety, and highlighting your landscape's best features. Professional landscape lighting extends the usability of your outdoor spaces and adds a layer of security to your property.\n\nWe design custom lighting plans using energy-efficient LED fixtures that are built to withstand Southern California's sun and rain. From dramatic uplighting on mature trees to subtle pathway illumination, we create layered lighting effects that add depth and dimension to your nighttime landscape.\n\nAll our lighting systems use low-voltage technology for safety and energy efficiency. We offer smart lighting controls that can be operated from your smartphone, allowing you to set scenes, timers, and even sync your lights with seasonal changes.`,
    features: [
      'Custom lighting design & layout',
      'Energy-efficient LED fixtures',
      'Pathway & walkway illumination',
      'Tree & architectural uplighting',
      'Deck & patio ambient lighting',
      'Smart phone-controlled systems',
      'Timers & motion sensors',
      'Seasonal lighting adjustments'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Landscaping',
    shortDesc: 'Professional landscape solutions for HOAs, commercial properties, and multi-site portfolios.',
    image: '/images/service-commercial.jpg',
    icon: Building2,
    detail: `Our Commercial Landscaping service provides comprehensive landscape management for businesses, HOAs, retail centers, and commercial properties throughout Orange County and Southern California. We understand that your commercial landscape is a reflection of your brand and a critical component of your property value.\n\nOur dedicated commercial team offers customized maintenance programs, seasonal enhancements, and capital improvement projects tailored to your property's specific needs and budget. We serve a diverse portfolio including office parks, shopping centers, HOA communities, medical facilities, and educational institutions.\n\nWith 51-200 trained professionals on staff, we have the capacity to handle properties of any size while maintaining the attention to detail and responsiveness that has earned us a top 22% BuildZoom rating among California contractors.`,
    features: [
      'Customized maintenance contracts',
      'HOA & property management partnerships',
      'Seasonal color programs',
      'Water management & conservation',
      'Landscape renovation & enhancement',
      'Budget planning & forecasting',
      'Dedicated account management',
      '24/7 emergency response'
    ]
  },
  {
    id: 'sod-turf',
    title: 'Sod & Turf Installation',
    shortDesc: 'Instant lawn transformation with premium sod and artificial turf solutions.',
    image: '/images/service-sod.jpg',
    icon: Sprout,
    detail: `Get an instant, lush lawn with our Sod & Turf Installation service. Whether you need natural sod for a traditional look or artificial turf for a low-maintenance alternative, we deliver picture-perfect results that transform your outdoor space in just days.\n\nFor natural sod, we source premium varieties specifically selected for Southern California's climate, including Bermuda, St. Augustine, and Marathon tall fescue. Our installation process includes proper soil preparation, grading, and fertilization to ensure your new lawn establishes quickly and thrives long-term.\n\nFor clients seeking a maintenance-free alternative, we offer top-quality artificial turf products that look and feel remarkably natural. Today's synthetic turf options are pet-friendly, UV-resistant, and drain efficiently—perfect for play areas, pet runs, and areas where natural grass struggles.`,
    features: [
      'Premium natural sod varieties',
      'Artificial turf installation',
      'Soil preparation & grading',
      'Proper drainage installation',
      'Pet-friendly turf options',
      'Playground & sports turf',
      'Sod replacement & renovation',
      'Post-installation care guidance'
    ]
  },
  {
    id: 'brush-clearance',
    title: 'Brush Clearance & Fire Prevention',
    shortDesc: 'Essential fire defense services to protect your property and comply with local regulations.',
    image: '/images/service-brush.jpg',
    icon: Flame,
    detail: `In wildfire-prone Southern California, brush clearance isn't just maintenance—it's essential protection for your property and family. Our Brush Clearance & Fire Prevention service ensures your property meets local fire codes and creates defensible space that can make the difference between safety and disaster.\n\nWe specialize in creating and maintaining defensible zones around structures as required by Orange County Fire Authority and CAL FIRE regulations. Our trained crews clear brush, remove dead vegetation, limb up trees, and create fuel breaks that significantly reduce fire risk.\n\nWe also offer fire-resistant landscape consultations, helping you select plants and design landscapes that naturally resist fire spread. Our proactive approach helps you stay compliant with local regulations while creating a beautiful, fire-wise property.`,
    features: [
      'Defensible space creation (100+ ft zones)',
      'Brush & vegetation clearing',
      'Dead tree & limb removal',
      'Fire code compliance inspections',
      'Fuel break creation & maintenance',
      'Fire-resistant plant consultation',
      'Annual clearance programs',
      'Emergency vegetation removal'
    ]
  }
] as const;

const TESTIMONIALS = [
  {
    name: 'Gilberto C.',
    location: 'Anaheim, CA',
    service: 'Landscape Design & Build',
    rating: 5,
    quote: 'They did a great job for my small backyard. They were on time and efficient. Will use them again. Highly recommend this company.',
    source: 'Yelp'
  },
  {
    name: 'David M.',
    location: 'Orange, CA',
    service: 'Landscape Maintenance',
    rating: 5,
    quote: 'Customer service is impeccable with David and his team! We were impressed with the professionalism and attention to detail on every visit.',
    source: 'Yelp'
  },
  {
    name: 'Maria S.',
    location: 'Fullerton, CA',
    service: 'Hardscape & Outdoor Living',
    rating: 5,
    quote: 'I would recommend them for major projects, as they provided excellent service to me. The retaining wall and patio they built transformed our hillside yard completely.',
    source: 'Google'
  },
  {
    name: 'Robert K.',
    location: 'Yorba Linda, CA',
    service: 'Irrigation & Water Management',
    rating: 4,
    quote: 'After our water bill skyrocketed, Buccola helped us upgrade to smart irrigation. Our water usage dropped significantly. The team was knowledgeable and efficient.',
    source: 'Birdeye'
  },
  {
    name: 'Sarah L.',
    location: 'Irvine, CA',
    service: 'Drought-Tolerant Landscaping',
    rating: 4,
    quote: 'They helped us navigate the turf removal rebate process and created a beautiful drought-tolerant garden. Our neighbors can\'t believe how good it looks with so little water.',
    source: 'Google'
  },
  {
    name: 'James P.',
    location: 'Garden Grove, CA',
    service: 'Tree Care & Arborist',
    rating: 5,
    quote: 'Their arborist identified issues with our mature trees that others missed. The treatment plan saved our heritage oak. Truly expert tree care at a fair price.',
    source: 'Birdeye'
  },
  {
    name: 'Linda W.',
    location: 'Santa Ana, CA',
    service: 'Commercial Landscaping',
    rating: 4,
    quote: 'We switched our HOA community to Buccola for landscape maintenance and the improvement was immediate. Their crew is professional and the property has never looked better.',
    source: 'Google'
  },
  {
    name: 'Carlos R.',
    location: 'Anaheim, CA',
    service: 'Outdoor Lighting',
    rating: 5,
    quote: 'The outdoor lighting installation completely changed the look of our property at night. Professional work, fair pricing, and the smart controls are so convenient.',
    source: 'Birdeye'
  }
];

const SERVICE_AREAS = [
  'Anaheim', 'Orange', 'Santa Ana', 'Fullerton', 'Garden Grove',
  'Irvine', 'Yorba Linda', 'Placentia', 'Brea', 'Tustin',
  'Costa Mesa', 'Huntington Beach', 'Newport Beach', 'Villa Park',
  'Cypress', 'Buena Park', 'La Habra', 'Lake Forest',
  'Mission Viejo', 'Laguna Hills', 'Rancho Santa Margarita'
];

const GALLERY_ITEMS = [
  { src: '/images/gallery-1.jpg', title: 'Modern Garden Retreat', category: 'Residential Design' },
  { src: '/images/gallery-2.jpg', title: 'Commercial Campus Landscape', category: 'Commercial' },
  { src: '/images/gallery-3.jpg', title: 'Outdoor Living Space', category: 'Hardscape' },
  { src: '/images/service-design.jpg', title: 'Custom Landscape Design', category: 'Design' },
  { src: '/images/service-hardscape.jpg', title: 'Elegant Patio & Fire Pit', category: 'Hardscape' },
  { src: '/images/service-drought.jpg', title: 'Drought-Tolerant Transformation', category: 'Sustainable' },
  { src: '/images/service-lighting.jpg', title: 'Professional Night Lighting', category: 'Lighting' },
  { src: '/images/service-sod.jpg', title: 'Lush Sod Installation', category: 'Turf' },
  { src: '/images/service-irrigation.jpg', title: 'Smart Irrigation System', category: 'Irrigation' },
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

/* ─────────── ANIMATION VARIANTS ─────────── */

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const dramaticStaggerItem = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const shimmerKeyframes = {
  shimmer: {
    x: ['-200%', '200%'],
    transition: { duration: 2, repeat: Infinity, ease: 'linear' },
  },
};

const floatKeyframes = [
  { y: 0, rotate: 0 },
  { y: -20, rotate: 10 },
  { y: -10, rotate: -5 },
  { y: -25, rotate: 5 },
  { y: 0, rotate: 0 },
];

/* ─────────── SCROLL PROGRESS INDICATOR ─────────── */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-golden z-[60] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

/* ─────────── FLOATING LEAF PARTICLES ─────────── */

function FloatingLeaves() {
  // Use deterministic values to avoid hydration mismatch
  const leaves = [
    { id: 0, x: 12, delay: 0, duration: 10, size: 18 },
    { id: 1, x: 28, delay: 1.5, duration: 12, size: 22 },
    { id: 2, x: 45, delay: 3, duration: 9, size: 16 },
    { id: 3, x: 62, delay: 0.8, duration: 11, size: 20 },
    { id: 4, x: 78, delay: 2.2, duration: 13, size: 24 },
    { id: 5, x: 88, delay: 4, duration: 10, size: 17 },
    { id: 6, x: 35, delay: 2.8, duration: 14, size: 21 },
    { id: 7, x: 55, delay: 1.2, duration: 11, size: 19 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[5]">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{ left: `${leaf.x}%`, top: -30 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(leaf.id) * 80, Math.cos(leaf.id) * -60, Math.sin(leaf.id * 2) * 40],
            rotate: [0, 180, 360, 540, 720],
            opacity: [0, 0.6, 0.4, 0.6, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Leaf className="text-white/20" style={{ width: leaf.size, height: leaf.size }} />
        </motion.div>
      ))}
    </div>
  );
}

/* ─────────── ANIMATED STAR RATING ─────────── */

function AnimatedStars({ rating, delay = 0 }: { rating: number; delay?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: delay + i * 0.1, type: 'spring', stiffness: 200 }}
        >
          <Star
            className={`size-4 ${i < rating ? 'text-golden fill-golden' : 'text-gray-300'}`}
          />
        </motion.div>
      ))}
    </div>
  );
}

/* ─────────── SOURCE BADGE ─────────── */

function SourceBadge({ source }: { source: string }) {
  const colors: Record<string, string> = {
    Yelp: 'bg-red-500/10 text-red-600 border-red-500/20',
    Google: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    Birdeye: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  };
  return (
    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${colors[source] || 'bg-gray-100 text-gray-600'}`}>
      {source}
    </Badge>
  );
}

/* ─────────── SLOT COUNTER ─────────── */

function SlotCounter({ value, suffix = '' }: { value: number; suffix: string }) {
  const [displayVal, setDisplayVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const startTime = Date.now();
      const duration = 2000;
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayVal(Math.floor(eased * value));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-2xl sm:text-4xl font-bold text-white"
      >
        {displayVal.toLocaleString()}{suffix}
      </motion.div>
    </div>
  );
}

/* ─────────── CONFETTI COMPONENT ─────────── */

function ConfettiExplosion({ active }: { active: boolean }) {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    color: ['#D4A843', '#2D5A27', '#8B9E6B', '#E8DCC8', '#C4956A'][i % 5],
    angle: (i / 30) * 360,
  }));

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: p.color,
            left: '50%',
            top: '50%',
          }}
          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          animate={{
            x: Math.cos((p.angle * Math.PI) / 180) * (100 + Math.random() * 200),
            y: Math.sin((p.angle * Math.PI) / 180) * (100 + Math.random() * 200),
            scale: [1, 1.5, 0],
            opacity: [1, 1, 0],
            rotate: Math.random() * 720,
          }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

/* ─────────── TESTIMONIAL CAROUSEL WITH AUTO-PLAY ─────────── */

function TestimonialCarousel() {
  const [api, setApi] = useState<ReturnType<typeof Object> | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const anyApi = api as Record<string, unknown>;
    if (anyApi?.scrollNext) {
      const interval = setInterval(() => {
        (anyApi as { scrollNext: () => void }).scrollNext();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const anyApi = api as Record<string, unknown>;
    if (anyApi?.on) {
      (anyApi as { on: (ev: string, fn: () => void) => void; selectedScrollSnap: () => number }).on('select', () => {
        setCurrent((anyApi as { selectedScrollSnap: () => number }).selectedScrollSnap());
      });
    }
  }, [api]);

  return (
    <div className="relative">
      <Carousel
        setApi={setApi as never}
        opts={{ align: 'start', loop: true }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {TESTIMONIALS.map((t, i) => (
            <CarouselItem key={i} className="pl-4 sm:basis-1/2 lg:basis-1/3">
              <motion.div
                initial={{ opacity: 0.5 }}
                animate={{ opacity: current === i ? 1 : 0.7 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-md border border-border/50 h-full flex flex-col relative overflow-hidden"
              >
                {/* Animated quote mark */}
                <motion.div
                  className="absolute -top-2 -right-2 text-sage/10"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
                >
                  <Quote className="size-16" />
                </motion.div>

                {/* Stars + Source */}
                <div className="flex items-center justify-between mb-3">
                  <AnimatedStars rating={t.rating} delay={i * 0.1} />
                  <SourceBadge source={t.source} />
                </div>

                {/* Quote */}
                <div className="relative flex-1">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <Quote className="size-5 text-golden/40 absolute -top-1 -left-1" />
                    <p className="text-muted-foreground text-sm leading-relaxed pl-4">
                      {t.quote}
                    </p>
                  </motion.div>
                </div>

                {/* Author */}
                <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-forest text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.location}</div>
                  </div>
                  <Badge variant="secondary" className="text-xs">{t.service}</Badge>
                </div>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex -left-4 sm:-left-6" />
        <CarouselNext className="hidden sm:flex -right-4 sm:-right-6" />
      </Carousel>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-6">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => { if (api) (api as never as { scrollTo: (n: number) => void }).scrollTo(i); }}
            className={`h-2 rounded-full transition-all duration-300 ${
              current === i ? 'bg-golden w-6' : 'bg-gray-300 w-2'
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────── SECTION WRAPPER ─────────── */

function AnimatedSection({
  children,
  className = '',
  id,
  ...props
}: { children: React.ReactNode; className?: string; id?: string } & React.ComponentProps<typeof motion.section>) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════════════ */

export default function HomePage() {
  const { toast } = useToast();

  /* ── State ── */
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [serviceDetailOpen, setServiceDetailOpen] = useState(false);
  const [activeService, setActiveService] = useState<typeof SERVICES[number] | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  /* ── Booking form state ── */
  const [bookingForm, setBookingForm] = useState({
    service: '',
    propertyType: 'residential',
    address: '',
    city: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });

  /* ── Contact form state ── */
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');

  /* ── Scroll handler ── */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Parallax scroll ── */
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 250]);
  const ctaY = useTransform(scrollY, [0, 3000], [0, 150]);

  /* ── Smooth scroll ── */
  const scrollTo = useCallback((href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  /* ── Open booking with optional pre-selected service ── */
  const openBooking = useCallback((serviceId?: string) => {
    if (serviceId) {
      setSelectedService(serviceId);
      setBookingForm(prev => ({ ...prev, service: serviceId }));
    } else {
      setSelectedService('');
      setBookingForm(prev => ({ ...prev, service: '' }));
    }
    setBookingStep(1);
    setBookingSuccess(false);
    setBookingOpen(true);
  }, []);

  /* ── Listen for custom openBooking event from chat widget ── */
  useEffect(() => {
    const handleOpenBooking = () => openBooking();
    window.addEventListener('openBooking', handleOpenBooking);
    return () => window.removeEventListener('openBooking', handleOpenBooking);
  }, [openBooking]);

  /* ── Open service detail ── */
  const openServiceDetail = useCallback((service: typeof SERVICES[number]) => {
    setActiveService(service);
    setServiceDetailOpen(true);
  }, []);

  /* ── Submit booking ── */
  const submitBooking = useCallback(async () => {
    setBookingLoading(true);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit');
      setBookingSuccess(true);
      toast({
        title: 'Booking Submitted!',
        description: 'We will contact you within 24 hours to confirm your appointment.',
      });
    } catch {
      toast({ title: 'Error', description: 'Failed to submit booking. Please try again.', variant: 'destructive' });
    } finally {
      setBookingLoading(false);
    }
  }, [bookingForm, toast]);

  /* ── Submit contact ── */
  const submitContact = useCallback(async () => {
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast({ title: 'Missing Fields', description: 'Please fill in all required fields.', variant: 'destructive' });
      return;
    }
    setContactLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send');
      toast({ title: 'Message Sent!', description: 'We will get back to you soon.' });
      setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setContactSuccess(true);
      setConfettiActive(true);
      setTimeout(() => { setConfettiActive(false); }, 1500);
      setTimeout(() => { setContactSuccess(false); }, 5000);
    } catch {
      toast({ title: 'Error', description: 'Failed to send message. Please try again.', variant: 'destructive' });
    } finally {
      setContactLoading(false);
    }
  }, [contactForm, toast]);

  /* ── Submit newsletter ── */
  const submitNewsletter = useCallback(async () => {
    if (!newsletterEmail) return;
    setNewsletterLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast({ title: 'Subscribed!', description: data.message || 'Thank you for subscribing!' });
      setNewsletterEmail('');
    } catch {
      toast({ title: 'Error', description: 'Failed to subscribe. Please try again.', variant: 'destructive' });
    } finally {
      setNewsletterLoading(false);
    }
  }, [newsletterEmail, toast]);

  /* ── Booking step validation ── */
  const canProceedStep1 = bookingForm.service !== '';
  const canProceedStep2 = bookingForm.address !== '' && bookingForm.city !== '';
  const canProceedStep3 = bookingForm.firstName !== '' && bookingForm.lastName !== '' && bookingForm.email !== '' && bookingForm.phone !== '';

  const BOOKING_STEPS = [
    { number: 1, label: 'Service' },
    { number: 2, label: 'Property' },
    { number: 3, label: 'Details' },
    { number: 4, label: 'Schedule' },
    { number: 5, label: 'Confirm' },
  ];

  /* ══════════════════════════════════════════════
     RENDER
     ══════════════════════════════════════════════ */

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <ScrollProgress />
      <ConfettiExplosion active={confettiActive} />

      {/* ─────────────────── NAVIGATION ─────────────────── */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-border'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
              className="flex items-center gap-2 group"
              aria-label="Buccola Landscape Services - Home"
            >
              <div className={`p-1.5 rounded-lg transition-colors ${scrolled ? 'bg-forest' : 'bg-white/20 backdrop-blur-sm'}`}>
                <motion.div
                  animate={{ rotate: scrolled ? 360 : 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                >
                  <Leaf className="size-6 text-white" />
                </motion.div>
              </div>
              <span className={`text-xl sm:text-2xl font-bold tracking-wider transition-colors ${scrolled ? 'text-forest' : 'text-white'}`}>
                BUCCOLA
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 group ${
                    scrolled ? 'text-foreground hover:bg-muted' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-golden rounded-full transition-all duration-300 w-0 group-hover:w-3/4`} />
                </a>
              ))}
              <Button
                onClick={() => openBooking()}
                className="ml-3 bg-golden hover:bg-golden-light text-forest font-semibold"
                size="sm"
                aria-label="Get a free estimate"
              >
                <Phone className="size-4 mr-1" />
                Free Estimate
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className={`lg:hidden ${scrolled ? 'text-foreground' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* ─────────────────── MOBILE DRAWER ─────────────────── */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" className="w-80 bg-forest text-white">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-white">
              <Leaf className="size-6" />
              <span className="text-xl font-bold tracking-wider">BUCCOLA</span>
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-2 mt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="px-4 py-3 rounded-lg text-lg font-medium hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Separator className="my-4 bg-white/20" />
            <Button
              onClick={() => { setMobileMenuOpen(false); openBooking(); }}
              className="bg-golden hover:bg-golden-light text-forest font-semibold w-full"
              size="lg"
            >
              <Phone className="size-5 mr-2" />
              Get Free Estimate
            </Button>
            <div className="mt-6 px-4">
              <a href="tel:7146304868" className="flex items-center gap-2 text-white/80 hover:text-white text-sm">
                <Phone className="size-4" /> (714) 630-4868
              </a>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* ─────────────────── MAIN CONTENT ─────────────────── */}
      <main className="flex-1">

        {/* ═══════════════ HERO SECTION ═══════════════ */}
        <section id="home" className="relative h-screen min-h-[600px] overflow-hidden">
          {/* Background with parallax */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ y: heroY, backgroundImage: "url('/images/hero.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
          </motion.div>

          {/* Floating Leaf Particles */}
          <FloatingLeaves />

          {/* Content */}
          <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
            <div className="text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Badge className="mb-4 sm:mb-6 bg-golden/20 text-golden-light border-golden/30 text-xs sm:text-sm px-3 sm:px-4 py-1">
                  <Sparkles className="size-3 mr-1" /> Southern California&apos;s Premier Landscape Services
                </Badge>
              </motion.div>

              <motion.h1
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.1 }}
              >
                {'Transform Your Outdoor Space Into a '.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.025, ease: 'easeOut' }}
                    style={{ display: 'inline-block' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
                <motion.span
                  className="text-golden"
                  initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 1.8, ease: 'easeOut' }}
                >
                  Masterpiece
                </motion.span>
              </motion.h1>

              <motion.p
                className="mt-4 sm:mt-6 text-base sm:text-xl text-white/85 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Professional landscaping, design, and maintenance services for residential
                and commercial properties across Orange County &amp; Southern California.
              </motion.p>

              <motion.div
                className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Pulsing glow */}
                  <motion.div
                    className="absolute inset-0 bg-golden rounded-md"
                    animate={{
                      opacity: [0, 0.4, 0],
                      scale: [1, 1.05, 1.1],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <Button
                    onClick={() => openBooking()}
                    size="lg"
                    className="relative bg-golden hover:bg-golden-light text-forest font-semibold text-base px-8 py-6 w-full sm:w-auto"
                    aria-label="Get a free estimate"
                  >
                    Get Free Estimate
                    <ArrowRight className="size-5 ml-2" />
                  </Button>
                </motion.div>
                <Button
                  onClick={() => scrollTo('#services')}
                  variant="outline"
                  size="lg"
                  className="border-white/40 text-white hover:bg-white/10 text-base px-8 py-6 w-full sm:w-auto"
                  aria-label="Explore our services"
                >
                  Explore Services
                </Button>
              </motion.div>

              {/* Floating Stats */}
              <motion.div
                className="mt-10 sm:mt-16 flex flex-wrap justify-center gap-4 sm:gap-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                {[
                  { value: '25+', label: 'Years' },
                  { value: '5,000+', label: 'Projects' },
                  { value: '100%', label: 'Licensed' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-5 py-3 text-center"
                  >
                    <div className="text-xl sm:text-2xl font-bold text-golden">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-white/70">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <button
              onClick={() => scrollTo('#stats')}
              className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
              aria-label="Scroll down"
            >
              <span className="text-xs mb-1">Scroll Down</span>
              <ChevronDown className="size-5" />
            </button>
          </motion.div>
        </section>

        {/* ═══════════════ STATS / TRUST BAR ═══════════════ */}
        <section id="stats" className="relative bg-forest py-10 sm:py-14 overflow-hidden">
          {/* Animated background pattern */}
          <motion.div
            className="absolute inset-0 opacity-5"
            animate={{
              backgroundPosition: ['0px 0px', '100px 100px'],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
              {[
                { value: 25, suffix: '+', label: 'Years Experience', icon: Award },
                { value: 5000, suffix: '+', label: 'Projects Completed', icon: CheckCircle2 },
                { value: 200, suffix: '+', label: 'Team Members', icon: Users },
                { value: 100, suffix: '%', label: 'Licensed & Insured', icon: Shield },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    animate={floatKeyframes}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                  >
                    <item.icon className="size-7 sm:size-8 text-golden mb-2" />
                  </motion.div>
                  <SlotCounter value={item.value} suffix={item.suffix} />
                  <div className="text-xs sm:text-sm text-white/70 mt-1">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ ABOUT SECTION ═══════════════ */}
        <AnimatedSection id="about" className="py-16 sm:py-24 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Image */}
              <motion.div variants={fadeInUp} className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/about-team.jpg"
                    alt="Buccola Landscape Services team at work in Anaheim, CA"
                    className="w-full h-64 sm:h-80 lg:h-[500px] object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  className="absolute -bottom-4 -right-4 sm:bottom-4 sm:right-4 bg-forest text-white rounded-xl p-4 shadow-xl"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="text-2xl font-bold text-golden">25+</div>
                  <div className="text-xs text-white/80">Years of<br />Excellence</div>
                </motion.div>
              </motion.div>

              {/* Content */}
              <motion.div variants={staggerContainer} className="space-y-6">
                <motion.div variants={staggerItem}>
                  <Badge className="bg-sage/20 text-forest border-sage/30 mb-3">About Us</Badge>
                </motion.div>
                <motion.h2 variants={staggerItem} className="text-2xl sm:text-3xl lg:text-4xl font-bold text-forest">
                  Anaheim&apos;s Trusted Landscape Partner Since 1998
                </motion.h2>
                <motion.p variants={staggerItem} className="text-muted-foreground leading-relaxed">
                  For over two decades, Buccola Landscape Services has been transforming outdoor spaces
                  across Southern California. As a licensed California contractor with a BuildZoom score
                  of 95 (top 22% of CA contractors), we bring expertise, reliability, and artistry to
                  every project we undertake.
                </motion.p>
                <motion.p variants={staggerItem} className="text-muted-foreground leading-relaxed">
                  Our team of 51-200 skilled professionals is dedicated to delivering exceptional results,
                  whether it&apos;s a simple lawn maintenance program or a comprehensive landscape
                  transformation. We combine time-tested techniques with innovative solutions to create
                  outdoor spaces that are as functional as they are beautiful.
                </motion.p>

                {/* Differentiators */}
                <motion.div variants={staggerItem} className="grid grid-cols-2 gap-4 mt-6">
                  {[
                    { icon: Shield, label: 'Licensed Contractor', desc: 'CA Lic. #B & C-27' },
                    { icon: Heart, label: 'Family-Owned', desc: 'Since 1998' },
                    { icon: Leaf, label: 'Eco-Friendly', desc: 'Sustainable Practices' },
                    { icon: Award, label: 'Award-Winning', desc: 'Top 22% in CA' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg bg-white/60">
                      <div className="p-2 rounded-lg bg-forest/10 shrink-0">
                        <item.icon className="size-5 text-forest" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-forest">{item.label}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Button
                    onClick={() => openBooking()}
                    className="bg-forest hover:bg-forest-light text-white mt-4"
                    size="lg"
                  >
                    Schedule a Consultation
                    <ArrowRight className="size-4 ml-2" />
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        {/* ═══════════════ SERVICES SECTION ═══════════════ */}
        <AnimatedSection id="services" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Heading */}
            <motion.div variants={fadeInUp} className="text-center mb-12 sm:mb-16">
              <Badge className="bg-sage/20 text-forest border-sage/30 mb-3">Our Services</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-forest mt-2">
                Comprehensive Landscape Solutions
              </h2>
              <div className="w-20 h-1 bg-golden mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                From design and installation to maintenance and specialty services, we offer
                everything you need to create and maintain your perfect outdoor space.
              </p>
            </motion.div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {SERVICES.map((service) => {
                const IconComp = service.icon;
                return (
                  <motion.div
                    key={service.id}
                    variants={dramaticStaggerItem}
                    whileHover={{
                      y: -8,
                      scale: 1.03,
                      rotateX: -2,
                      rotateY: 2,
                      transition: { type: 'spring', stiffness: 300, damping: 20 },
                    }}
                    style={{ perspective: 1000 }}
                    className="group cursor-pointer"
                    onClick={() => openServiceDetail(service)}
                  >
                    <div className="relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-border/50">
                      {/* Shimmer border effect */}
                      <motion.div
                        className="absolute inset-0 z-10 pointer-events-none rounded-xl"
                        style={{ overflow: 'hidden' }}
                      >
                        <motion.div
                          className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          variants={shimmerKeyframes}
                          animate="shimmer"
                        />
                      </motion.div>
                      {/* Image */}
                      <div className="relative h-44 sm:h-48 overflow-hidden">
                        <img
                          src={service.image}
                          alt={`${service.title} - Buccola Landscape Services Anaheim`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        {/* Icon overlay */}
                        <motion.div
                          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-md"
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <IconComp className="size-5 text-forest" />
                        </motion.div>
                      </div>
                      {/* Content */}
                      <div className="p-4 sm:p-5">
                        <h3 className="font-bold text-forest text-sm sm:text-base mb-2 line-clamp-1">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2 mb-3">
                          {service.shortDesc}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-golden hover:text-golden-light p-0 h-auto font-semibold text-xs sm:text-sm"
                          aria-label={`Learn more about ${service.title}`}
                        >
                          Learn More <ArrowRight className="size-3.5 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ═══════════════ GALLERY SECTION ═══════════════ */}
        <AnimatedSection id="gallery" className="py-16 sm:py-24 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-sage/20 text-forest border-sage/30 mb-3">Portfolio</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-forest mt-2">
                Our Recent Transformations
              </h2>
              <div className="w-20 h-1 bg-golden mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Browse our portfolio of completed projects showcasing our craftsmanship
                and attention to detail.
              </p>
            </motion.div>

            {/* Masonry-style grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {GALLERY_ITEMS.map((item, i) => (
                <motion.div
                  key={item.src}
                  variants={dramaticStaggerItem}
                  whileHover={{ scale: 1.02 }}
                  className={`group cursor-pointer relative overflow-hidden rounded-xl shadow-md ${
                    i === 0 || i === 4 ? 'sm:row-span-2' : ''
                  }`}
                  onClick={() => { setActiveGalleryIndex(i); setGalleryOpen(true); }}
                >
                  {/* Ken Burns effect on image */}
                  <motion.img
                    src={item.src}
                    alt={`${item.title} - landscape project by Buccola`}
                    className={`w-full object-cover ${
                      i === 0 || i === 4 ? 'h-64 sm:h-full min-h-[280px]' : 'h-48 sm:h-56'
                    }`}
                    loading="lazy"
                    animate={{
                      scale: [1, 1.08],
                      x: [0, -2],
                      y: [0, -1],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4 sm:p-5 backdrop-blur-[2px] group-hover:backdrop-blur-0">
                    <h3 className="text-white font-bold text-sm sm:text-base translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                    <p className="text-white/70 text-xs sm:text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ═══════════════ TESTIMONIALS SECTION ═══════════════ */}
        <AnimatedSection id="testimonials" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-sage/20 text-forest border-sage/30 mb-3">Testimonials</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-forest mt-2">
                What Our Clients Say
              </h2>
              <div className="w-20 h-1 bg-golden mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
                Verified reviews from Yelp, Google, and Birdeye. BBB A+ Rated. BuildZoom Top 22% of CA Contractors.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <TestimonialCarousel />
            </motion.div>
          </div>
        </AnimatedSection>

        {/* ═══════════════ SERVICE AREAS SECTION ═══════════════ */}
        <AnimatedSection id="areas" className="py-16 sm:py-24 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-sage/20 text-forest border-sage/30 mb-3">Coverage</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-forest mt-2">
                Areas We Serve
              </h2>
              <div className="w-20 h-1 bg-golden mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Proudly serving all of Orange County &amp; Southern California with professional landscape services.
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {SERVICE_AREAS.map((area) => (
                <motion.div
                  key={area}
                  variants={staggerItem}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-lg p-3 sm:p-4 text-center shadow-sm hover:shadow-md transition-shadow border border-border/50 cursor-default"
                >
                  <MapPin className="size-4 text-forest mx-auto mb-1" />
                  <span className="text-sm font-medium text-forest">{area}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center mt-8">
              <p className="text-muted-foreground text-sm">
                Don&apos;t see your city? We likely serve your area!{' '}
                <button
                  onClick={() => scrollTo('#contact')}
                  className="text-forest font-medium hover:underline"
                >
                  Contact us to find out
                </button>
              </p>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* ═══════════════ CTA SECTION ═══════════════ */}
        <section className="relative py-20 sm:py-32 overflow-hidden">
          {/* Background with parallax */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ y: ctaY, backgroundImage: "url('/images/cta-consultation.jpg')" }}
          >
            <div className="absolute inset-0 bg-forest/80" />
          </motion.div>

          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(45,90,39,0.8) 0%, rgba(212,168,67,0.4) 50%, rgba(45,90,39,0.8) 100%)',
                'linear-gradient(45deg, rgba(212,168,67,0.4) 0%, rgba(45,90,39,0.8) 50%, rgba(212,168,67,0.4) 100%)',
                'linear-gradient(45deg, rgba(45,90,39,0.8) 0%, rgba(212,168,67,0.4) 50%, rgba(45,90,39,0.8) 100%)',
              ],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white">
                Ready to Transform Your Landscape?
              </h2>
              <p className="mt-4 text-lg sm:text-xl text-white/80">
                Get Your FREE Estimate Today
              </p>

              <a
                href="tel:7146304868"
                className="inline-flex items-center gap-2 mt-6 text-golden hover:text-golden-light text-xl sm:text-2xl font-bold transition-colors"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Phone className="size-6" />
                </motion.span>
                (714) 630-4868
              </a>

              <div className="mt-8">
                <Button
                  onClick={() => openBooking()}
                  size="lg"
                  className="bg-golden hover:bg-golden-light text-forest font-semibold text-base sm:text-lg px-8 sm:px-10 py-6"
                >
                  Get Free Estimate
                  <ArrowRight className="size-5 ml-2" />
                </Button>
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                {[
                  { icon: Shield, label: 'Licensed' },
                  { icon: CheckCircle2, label: 'Insured' },
                  { icon: Award, label: 'Bonded' },
                ].map((badge) => (
                  <div key={badge.label} className="flex items-center gap-2 text-white/70">
                    <badge.icon className="size-5" />
                    <span className="text-sm font-medium">{badge.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════ CONTACT SECTION ═══════════════ */}
        <AnimatedSection id="contact" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-sage/20 text-forest border-sage/30 mb-3">Contact Us</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-forest mt-2">
                Get In Touch
              </h2>
              <div className="w-20 h-1 bg-golden mx-auto mt-4 rounded-full" />
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Contact Form */}
              <motion.div variants={fadeInUp}>
                <div className="bg-white rounded-xl p-6 sm:p-8 shadow-md border border-border/50 relative overflow-hidden">
                  {/* Success animation overlay */}
                  <AnimatePresence>
                    {contactSuccess && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                          className="text-center"
                        >
                          <motion.div
                            initial={{ rotate: 0 }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="w-16 h-16 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-4"
                          >
                            <CheckCircle2 className="size-8 text-sage" />
                          </motion.div>
                          <h3 className="text-xl font-bold text-forest mb-2">Message Sent!</h3>
                          <p className="text-muted-foreground text-sm">We&apos;ll get back to you soon.</p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <h3 className="text-lg font-bold text-forest mb-6">Send Us a Message</h3>
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Label htmlFor="contact-name">Full Name *</Label>
                        <Input
                          id="contact-name"
                          placeholder="John Doe"
                          value={contactForm.name}
                          onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                          className="mt-1.5 focus:ring-2 focus:ring-golden/50 focus:border-golden transition-all duration-300"
                        />
                      </motion.div>
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Label htmlFor="contact-email">Email *</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="john@example.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                          className="mt-1.5 focus:ring-2 focus:ring-golden/50 focus:border-golden transition-all duration-300"
                        />
                      </motion.div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <motion.div whileFocus={{ scale: 1.01 }}>
                        <Label htmlFor="contact-phone">Phone</Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          placeholder="(714) 555-0123"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                          className="mt-1.5 focus:ring-2 focus:ring-golden/50 focus:border-golden transition-all duration-300"
                        />
                      </motion.div>
                      <div>
                        <Label htmlFor="contact-subject">Subject</Label>
                        <Select
                          value={contactForm.subject}
                          onValueChange={(v) => setContactForm(prev => ({ ...prev, subject: v }))}
                        >
                          <SelectTrigger id="contact-subject" className="mt-1.5 w-full">
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="estimate">Request an Estimate</SelectItem>
                            <SelectItem value="maintenance">Maintenance Question</SelectItem>
                            <SelectItem value="design">Design Consultation</SelectItem>
                            <SelectItem value="complaint">Service Feedback</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="contact-message">Message *</Label>
                      <Textarea
                        id="contact-message"
                        placeholder="Tell us about your project or question..."
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                        className="mt-1.5 focus:ring-2 focus:ring-golden/50 focus:border-golden transition-all duration-300"
                      />
                    </div>
                    <Button
                      onClick={submitContact}
                      disabled={contactLoading}
                      className="bg-forest hover:bg-forest-light text-white w-full sm:w-auto"
                      size="lg"
                    >
                      {contactLoading ? (
                        <>
                          <motion.div
                            className="size-4 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="size-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div variants={fadeInUp} className="space-y-6">
                <div className="bg-white rounded-xl p-6 sm:p-8 shadow-md border border-border/50">
                  <h3 className="text-lg font-bold text-forest mb-6">Contact Information</h3>
                  <div className="space-y-5">
                    <a
                      href="https://maps.google.com/?q=2885+E+La+Cresta+Ave+Anaheim+CA+92806"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group"
                    >
                      <div className="p-2 rounded-lg bg-forest/10 shrink-0">
                        <MapPin className="size-5 text-forest" />
                      </div>
                      <div>
                        <div className="font-medium text-forest group-hover:text-forest-light transition-colors text-sm">
                          2885 E La Cresta Ave
                          <ExternalLink className="size-3 inline ml-1" />
                        </div>
                        <div className="text-muted-foreground text-sm">Anaheim, CA 92806</div>
                      </div>
                    </a>

                    <a href="tel:7146304868" className="flex items-start gap-3 group">
                      <div className="p-2 rounded-lg bg-forest/10 shrink-0">
                        <Phone className="size-5 text-forest" />
                      </div>
                      <div>
                        <div className="font-medium text-forest group-hover:text-forest-light transition-colors text-sm">
                          (714) 630-4868
                        </div>
                        <div className="text-muted-foreground text-xs">Call or text for fastest response</div>
                      </div>
                    </a>

                    <a href="mailto:info@buccolalandscape.com" className="flex items-start gap-3 group">
                      <div className="p-2 rounded-lg bg-forest/10 shrink-0">
                        <Mail className="size-5 text-forest" />
                      </div>
                      <div>
                        <div className="font-medium text-forest group-hover:text-forest-light transition-colors text-sm">
                          info@buccolalandscape.com
                        </div>
                        <div className="text-muted-foreground text-xs">We respond within 24 hours</div>
                      </div>
                    </a>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-forest/10 shrink-0">
                        <Clock className="size-5 text-forest" />
                      </div>
                      <div>
                        <div className="font-medium text-forest text-sm">Business Hours</div>
                        <div className="text-muted-foreground text-xs mt-1">
                          Mon – Fri: 7:00 AM – 5:00 PM<br />
                          Sat: 8:00 AM – 2:00 PM<br />
                          Sun: Closed
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="bg-white rounded-xl overflow-hidden shadow-md border border-border/50 h-48 sm:h-56">
                  <iframe
                    title="Buccola Landscape Services Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.8!2d-117.8877!3d33.8366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDUwJzExLjgiTiAxMTfCsDUzJzE1LjciVw!5e0!3m2!1sen!2sus!4v1"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                {/* Social links */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-forest">Follow Us:</span>
                  {[
                    { icon: Facebook, label: 'Facebook' },
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Linkedin, label: 'LinkedIn' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      className="p-2.5 rounded-lg bg-forest/10 hover:bg-forest hover:text-white text-forest transition-colors"
                      aria-label={`Follow us on ${social.label}`}
                    >
                      <social.icon className="size-4" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </main>

      {/* ─────────────────── FOOTER ─────────────────── */}
      <footer className="bg-forest text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="size-6 text-golden" />
                <span className="text-xl font-bold tracking-wider">BUCCOLA</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Professional landscape services for residential and commercial properties
                throughout Orange County &amp; Southern California since 1998.
              </p>
              <div className="flex items-center gap-2">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Linkedin, label: 'LinkedIn' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label={`Follow us on ${social.label}`}
                  >
                    <social.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="font-bold text-golden mb-4">Services</h4>
              <ul className="space-y-2">
                {SERVICES.slice(0, 8).map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => openServiceDetail(s)}
                      className="text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="font-bold text-golden mb-4">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a href="tel:7146304868" className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors">
                    <Phone className="size-4 shrink-0" /> (714) 630-4868
                  </a>
                </li>
                <li>
                  <a href="mailto:info@buccolalandscape.com" className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors">
                    <Mail className="size-4 shrink-0" /> info@buccolalandscape.com
                  </a>
                </li>
                <li>
                  <span className="flex items-start gap-2 text-white/70 text-sm">
                    <MapPin className="size-4 shrink-0 mt-0.5" /> 2885 E La Cresta Ave, Anaheim, CA 92806
                  </span>
                </li>
              </ul>
            </div>

            {/* Hours & Newsletter Column */}
            <div>
              <h4 className="font-bold text-golden mb-4">Business Hours</h4>
              <ul className="space-y-1 text-sm text-white/70 mb-6">
                <li className="flex justify-between"><span>Monday – Friday</span><span>7AM – 5PM</span></li>
                <li className="flex justify-between"><span>Saturday</span><span>8AM – 2PM</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>Closed</span></li>
              </ul>

              <h4 className="font-bold text-golden mb-3">Newsletter</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm h-9"
                  onKeyDown={(e) => { if (e.key === 'Enter') submitNewsletter(); }}
                />
                <Button
                  onClick={submitNewsletter}
                  disabled={newsletterLoading}
                  size="sm"
                  className="bg-golden hover:bg-golden-light text-forest shrink-0"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-white/20" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <div>
              &copy; 2024 Buccola Landscape Services. All Rights Reserved. | CA Lic. #B &amp; C-27
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="https://www.bbb.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                BBB <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ─────────────────── BACK TO TOP ─────────────────── */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 bg-forest hover:bg-forest-light text-white rounded-full p-3 shadow-lg transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ═══════════════ SERVICE DETAIL MODAL ═══════════════ */}
      <Dialog open={serviceDetailOpen} onOpenChange={setServiceDetailOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0" showCloseButton={false}>
          {activeService && (() => {
            const SvcIcon = activeService.icon;
            return (
              <>
                {/* Hero Image */}
                <div className="relative h-48 sm:h-64 md:h-80 w-full">
                  <img
                    src={activeService.image}
                    alt={`${activeService.title} - Buccola Landscape Services`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <DialogClose className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors z-10">
                    <X className="size-5" />
                    <span className="sr-only">Close</span>
                  </DialogClose>
                  <div className="absolute bottom-4 left-6 right-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-golden rounded-lg p-2">
                        <SvcIcon className="size-5 text-forest" />
                      </div>
                      <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm text-xs">Buccola Landscape Services</Badge>
                    </div>
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{activeService.title}</h1>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  {/* Description */}
                  <div className="space-y-4">
                    {activeService.detail.split('\n\n').map((paragraph, pi) => (
                      <p key={pi} className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mt-8">
                    <h3 className="text-lg font-bold text-forest mb-4">What&apos;s Included</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {activeService.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2">
                          <CheckCircle2 className="size-5 text-sage shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={() => { setServiceDetailOpen(false); openBooking(activeService.id); }}
                      className="bg-forest hover:bg-forest-light text-white flex-1"
                      size="lg"
                    >
                      <CalendarDays className="size-4 mr-2" />
                      Book This Service
                    </Button>
                    <a href="tel:7146304868" className="flex-1">
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full border-forest text-forest hover:bg-forest hover:text-white"
                      >
                        <Phone className="size-4 mr-2" />
                        Call (714) 630-4868
                      </Button>
                    </a>
                  </div>

                  {/* Related Services */}
                  <div className="mt-10">
                    <h3 className="text-lg font-bold text-forest mb-4">Related Services</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {SERVICES.filter(s => s.id !== activeService.id).slice(0, 4).map((s) => {
                        const RIcon = s.icon;
                        return (
                          <button
                            key={s.id}
                            onClick={() => setActiveService(s)}
                            className="flex flex-col items-center gap-2 p-3 rounded-lg bg-cream hover:bg-cream-dark transition-colors text-center"
                          >
                            <RIcon className="size-5 text-forest" />
                            <span className="text-xs font-medium text-forest line-clamp-2">{s.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* ═══════════════ GALLERY LIGHTBOX ═══════════════ */}
      <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-black" showCloseButton={false}>
          <DialogClose className="absolute top-3 right-3 z-20 bg-white/10 hover:bg-white/20 rounded-full p-2 text-white transition-colors">
            <X className="size-5" />
            <span className="sr-only">Close</span>
          </DialogClose>
          {GALLERY_ITEMS[activeGalleryIndex] && (
            <div className="relative">
              <img
                src={GALLERY_ITEMS[activeGalleryIndex].src}
                alt={GALLERY_ITEMS[activeGalleryIndex].title}
                className="w-full max-h-[75vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white font-bold text-lg">{GALLERY_ITEMS[activeGalleryIndex].title}</h3>
                <p className="text-white/70 text-sm">{GALLERY_ITEMS[activeGalleryIndex].category}</p>
              </div>
              {/* Navigation arrows */}
              {activeGalleryIndex > 0 && (
                <button
                  onClick={() => setActiveGalleryIndex(prev => prev - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-2 text-white transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}
              {activeGalleryIndex < GALLERY_ITEMS.length - 1 && (
                <button
                  onClick={() => setActiveGalleryIndex(prev => prev + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-2 text-white transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ═══════════════ BOOKING MODAL ═══════════════ */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="text-forest flex items-center gap-2">
              <CalendarDays className="size-5" />
              {bookingSuccess ? 'Booking Confirmed!' : 'Get Your Free Estimate'}
            </DialogTitle>
            <DialogDescription>
              {bookingSuccess
                ? 'Thank you for choosing Buccola Landscape Services!'
                : 'Fill out the form below and we\'ll get back to you within 24 hours.'}
            </DialogDescription>
          </DialogHeader>

          {bookingSuccess ? (
            /* ── Success State ── */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                className="w-20 h-20 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 className="size-10 text-sage" />
              </motion.div>
              <h3 className="text-xl font-bold text-forest mb-2">Thank You!</h3>
              <p className="text-muted-foreground mb-6">
                Your booking request has been submitted successfully. Our team will
                contact you within 24 hours to confirm your appointment.
              </p>
              <div className="bg-cream rounded-lg p-4 text-left max-w-sm mx-auto mb-6">
                <p className="text-sm text-muted-foreground">Booking for:</p>
                <p className="font-semibold text-forest">{SERVICES.find(s => s.id === bookingForm.service)?.title || bookingForm.service}</p>
                {bookingForm.preferredDate && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Preferred date: {bookingForm.preferredDate}
                  </p>
                )}
              </div>
              <Button
                onClick={() => setBookingOpen(false)}
                className="bg-forest hover:bg-forest-light text-white"
              >
                Close
              </Button>
            </motion.div>
          ) : (
            /* ── Booking Form Steps ── */
            <>
              {/* Progress bar */}
              <div className="mb-6">
                <Progress value={(bookingStep / 5) * 100} className="h-2" />
                <div className="flex justify-between mt-2">
                  {BOOKING_STEPS.map((step) => (
                    <div
                      key={step.number}
                      className={`text-xs font-medium ${
                        bookingStep >= step.number ? 'text-forest' : 'text-muted-foreground'
                      }`}
                    >
                      <span className="hidden sm:inline">{step.label}</span>
                      <span className="sm:hidden">{step.number}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                {/* Step 1: Select Service */}
                {bookingStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-forest">Select a Service</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES.map((s) => {
                        const SIcon = s.icon;
                        const isSelected = bookingForm.service === s.id;
                        return (
                          <button
                            key={s.id}
                            onClick={() => setBookingForm(prev => ({ ...prev, service: s.id }))}
                            className={`flex items-center gap-2 p-3 rounded-lg border text-left transition-all text-xs sm:text-sm ${
                              isSelected
                                ? 'border-forest bg-forest/10 text-forest font-medium'
                                : 'border-border hover:border-forest/50 text-muted-foreground'
                            }`}
                          >
                            <SIcon className="size-4 shrink-0" />
                            <span className="line-clamp-2">{s.title}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-end">
                      <Button
                        onClick={() => setBookingStep(2)}
                        disabled={!canProceedStep1}
                        className="bg-forest hover:bg-forest-light text-white"
                      >
                        Next <ChevronRight className="size-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Property Info */}
                {bookingStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-forest">Property Information</h3>
                    <div>
                      <Label>Property Type</Label>
                      <div className="flex gap-3 mt-2">
                        {[
                          { value: 'residential', icon: Home, label: 'Residential' },
                          { value: 'commercial', icon: Building, label: 'Commercial' },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setBookingForm(prev => ({ ...prev, propertyType: opt.value }))}
                            className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all flex-1 ${
                              bookingForm.propertyType === opt.value
                                ? 'border-forest bg-forest/10 text-forest font-medium'
                                : 'border-border text-muted-foreground hover:border-forest/50'
                            }`}
                          >
                            <opt.icon className="size-5" />
                            <span className="text-sm">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="booking-address">Property Address *</Label>
                      <Input
                        id="booking-address"
                        placeholder="123 Main St"
                        value={bookingForm.address}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, address: e.target.value }))}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="booking-city">City *</Label>
                      <Input
                        id="booking-city"
                        placeholder="Anaheim"
                        value={bookingForm.city}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, city: e.target.value }))}
                        className="mt-1.5"
                      />
                    </div>
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setBookingStep(1)}>
                        <ChevronLeft className="size-4 mr-1" /> Back
                      </Button>
                      <Button
                        onClick={() => setBookingStep(3)}
                        disabled={!canProceedStep2}
                        className="bg-forest hover:bg-forest-light text-white"
                      >
                        Next <ChevronRight className="size-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Your Details */}
                {bookingStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-forest">Your Details</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="booking-firstname">First Name *</Label>
                        <Input
                          id="booking-firstname"
                          placeholder="John"
                          value={bookingForm.firstName}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, firstName: e.target.value }))}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="booking-lastname">Last Name *</Label>
                        <Input
                          id="booking-lastname"
                          placeholder="Doe"
                          value={bookingForm.lastName}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, lastName: e.target.value }))}
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="booking-email">Email *</Label>
                      <Input
                        id="booking-email"
                        type="email"
                        placeholder="john@example.com"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="booking-phone">Phone *</Label>
                      <Input
                        id="booking-phone"
                        type="tel"
                        placeholder="(714) 555-0123"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="mt-1.5"
                      />
                    </div>
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setBookingStep(2)}>
                        <ChevronLeft className="size-4 mr-1" /> Back
                      </Button>
                      <Button
                        onClick={() => setBookingStep(4)}
                        disabled={!canProceedStep3}
                        className="bg-forest hover:bg-forest-light text-white"
                      >
                        Next <ChevronRight className="size-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Schedule */}
                {bookingStep === 4 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-forest">Schedule & Notes</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="booking-date">Preferred Date</Label>
                        <Input
                          id="booking-date"
                          type="date"
                          value={bookingForm.preferredDate}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, preferredDate: e.target.value }))}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label>Preferred Time</Label>
                        <Select
                          value={bookingForm.preferredTime}
                          onValueChange={(v) => setBookingForm(prev => ({ ...prev, preferredTime: v }))}
                        >
                          <SelectTrigger className="mt-1.5 w-full">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="morning">Morning (7AM – 12PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12PM – 5PM)</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="booking-notes">Additional Notes</Label>
                      <Textarea
                        id="booking-notes"
                        placeholder="Any special requests or details about your project..."
                        rows={3}
                        value={bookingForm.message}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, message: e.target.value }))}
                        className="mt-1.5"
                      />
                    </div>
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setBookingStep(3)}>
                        <ChevronLeft className="size-4 mr-1" /> Back
                      </Button>
                      <Button
                        onClick={() => { setBookingStep(5); submitBooking(); }}
                        disabled={bookingLoading}
                        className="bg-golden hover:bg-golden-light text-forest font-semibold"
                      >
                        {bookingLoading ? (
                          <>
                            <motion.div
                              className="size-4 border-2 border-forest/30 border-t-forest rounded-full"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Request
                            <Send className="size-4 ml-1" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 5: Confirmation */}
                {bookingStep === 5 && !bookingSuccess && (
                  <div className="text-center py-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-12 h-12 border-4 border-forest/20 border-t-forest rounded-full mx-auto mb-4"
                    />
                    <p className="text-muted-foreground">Processing your request...</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ─────────────────── AI CHAT WIDGET ─────────────────── */}
      <ChatWidget />
    </div>
  );
}
