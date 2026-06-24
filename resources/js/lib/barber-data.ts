// ============================================================
// Domain types — structured as if a Supabase/API backend exists.
// All data is mock for the MVP, organised per entity.
// ============================================================

export type ServiceCategory = "Hair" | "Beard" | "Premium" | "Special Requests";

export interface Service {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number; // EUR
  durationMin: number;
  icon: string; // lucide icon name
  badge?: string;
}

export interface Location {
  id: string;
  name: string;
  street: string;
  city: string;
  mapsUrl: string;
}

export interface Barber {
  id: string;
  name: string;
  tagline: string;
  bio: string;
}

export interface AvailabilitySlot {
  time: string; // "18:30"
  available: boolean;
  locationId: string;
}

export type ReminderChannel = "WhatsApp" | "Telegram" | "SMS" | "Email";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "no-show"
  | "cancelled";

export interface Appointment {
  id: string;
  serviceId: string;
  serviceTitle: string;
  date: string; // ISO date
  time: string;
  customerName: string;
  phone?: string;
  note?: string;
  reminderChannel: ReminderChannel;
  locationId: string;
  status: AppointmentStatus;
  price: number;
  reminderSent?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  visits: number;
  loyaltyPoints: number;
  streak: number;
  birthday: string;
  consentMarketing: boolean;
  consentReminders: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  service: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Fade" | "Bart" | "Klassisch" | "Vorher/Nachher" | "Hochzeit/Event";
  image: string;
  beforeAfter?: { before: string; after: string };
}

export interface MessageLog {
  id: string;
  channel: ReminderChannel;
  type: string;
  body: string;
  time: string;
}

// ============================================================
// Mock records
// ============================================================

import heroBefore from "@/assets/hero-before.jpg";
import heroAfter from "@/assets/hero-after.jpg";
import lookFade from "@/assets/look-fade.jpg";
import lookBeard from "@/assets/look-beard.jpg";
import lookClassic from "@/assets/look-classic.jpg";
import lookWedding from "@/assets/look-wedding.jpg";
import barberPortrait from "@/assets/barber-portrait.jpg";

export const images = {
  heroBefore,
  heroAfter,
  lookFade,
  lookBeard,
  lookClassic,
  lookWedding,
  barberPortrait,
};

export const barber: Barber = {
  id: "b1",
  name: "Amin Rahimi",
  tagline: "Persönlicher Barbier. Präzise Schnitte. Wiedererkennbare Looks.",
  bio: "Personal Barber Experience.",
};

export const locations: Location[] = [
  {
    id: "l1",
    name: "Barber House Mitte",
    street: "Beispielstraße 12",
    city: "Berlin",
    mapsUrl: "https://maps.google.com/?q=Beispielstraße+12+Berlin",
  },
  {
    id: "l2",
    name: "Studio Prenzlauer Berg",
    street: "Musterallee 4",
    city: "Berlin",
    mapsUrl: "https://maps.google.com/?q=Musterallee+4+Berlin",
  },
];

export const services: Service[] = [
  {
    id: "s1",
    title: "Haarschnitt",
    description: "Individueller Schnitt, abgestimmt auf Gesicht, Stil und Alltag.",
    category: "Hair",
    price: 38,
    durationMin: 45,
    icon: "Scissors",
  },
  {
    id: "s2",
    title: "Skin Fade",
    description: "Sauberer Übergang bis auf die Haut – maximale Schärfe.",
    category: "Hair",
    price: 42,
    durationMin: 50,
    icon: "Sparkles",
    badge: "Beliebt",
  },
  {
    id: "s3",
    title: "Bart trimmen",
    description: "Konturierter Bart mit präziser Linienführung.",
    category: "Beard",
    price: 22,
    durationMin: 25,
    icon: "Wind",
  },
  {
    id: "s4",
    title: "Haarschnitt + Bart",
    description: "Das komplette Paket für einen aufeinander abgestimmten Look.",
    category: "Premium",
    price: 55,
    durationMin: 70,
    icon: "Crown",
    badge: "Bestseller",
  },
  {
    id: "s5",
    title: "Stilauffrischung",
    description: "Schnelle Auffrischung zwischen den Terminen.",
    category: "Hair",
    price: 25,
    durationMin: 30,
    icon: "RefreshCw",
  },
  {
    id: "s6",
    title: "Hochzeitsstyling",
    description: "Dein perfekter Look für den wichtigsten Tag.",
    category: "Premium",
    price: 120,
    durationMin: 90,
    icon: "Gem",
  },
  {
    id: "s7",
    title: "Hausbesuch-Anfrage",
    description: "Premium-Service bei dir zu Hause – auf Anfrage.",
    category: "Special Requests",
    price: 90,
    durationMin: 75,
    icon: "Home",
  },
  {
    id: "s8",
    title: "Kurzfristiger Notfalltermin",
    description: "Du brauchst schnell einen frischen Look? Express-Slot.",
    category: "Special Requests",
    price: 60,
    durationMin: 40,
    icon: "Zap",
    badge: "Express",
  },
];

export const serviceCategories: ServiceCategory[] = [
  "Hair",
  "Beard",
  "Premium",
  "Special Requests",
];

export const reminderChannels: ReminderChannel[] = [
  "WhatsApp",
  "Telegram",
  "SMS",
  "Email",
];

// Availability is keyed by weekday index -> the barber's assigned location
export const weeklyLocationPlan: Record<number, string> = {
  0: "l1", // Sonntag
  1: "l1",
  2: "l1",
  3: "l2",
  4: "l2",
  5: "l1",
  6: "l2",
};

const baseTimes = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "18:30", "19:30"];

export function getAvailabilityForDate(date: Date): AvailabilitySlot[] {
  const locationId = weeklyLocationPlan[date.getDay()] ?? "l1";
  // deterministic pseudo availability based on date
  return baseTimes.map((time, i) => ({
    time,
    available: (date.getDate() + i) % 3 !== 0,
    locationId,
  }));
}

export function getLocationForDate(date: Date): Location {
  const id = weeklyLocationPlan[date.getDay()] ?? "l1";
  return locations.find((l) => l.id === id) ?? locations[0];
}

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Daniel K.",
    rating: 5,
    text: "Bester Fade meines Lebens. Amin nimmt sich Zeit und versteht genau, was passt.",
    service: "Skin Fade",
  },
  {
    id: "r2",
    author: "Marco S.",
    rating: 5,
    text: "Echtes Handwerk. Mein Bart war noch nie so sauber konturiert.",
    service: "Haarschnitt + Bart",
  },
  {
    id: "r3",
    author: "Jonas P.",
    rating: 5,
    text: "Premium-Erlebnis von Anfang bis Ende. Komme nie wieder woanders hin.",
    service: "Haarschnitt",
  },
  {
    id: "r4",
    author: "Elias B.",
    rating: 5,
    text: "Pünktlich, professionell, und der Look hält wochenlang frisch.",
    service: "Stilauffrischung",
  },
];

export const portfolio: PortfolioItem[] = [
  { id: "p1", title: "Mid Skin Fade", category: "Fade", image: lookFade },
  { id: "p2", title: "Full Beard Sculpt", category: "Bart", image: lookBeard },
  { id: "p3", title: "Classic Slick Back", category: "Klassisch", image: lookClassic },
  { id: "p4", title: "Wedding Look", category: "Hochzeit/Event", image: lookWedding },
  {
    id: "p5",
    title: "Die Verwandlung",
    category: "Vorher/Nachher",
    image: heroAfter,
    beforeAfter: { before: heroBefore, after: heroAfter },
  },
  { id: "p6", title: "Sharp Fade", category: "Fade", image: lookFade },
  { id: "p7", title: "Beard Detail", category: "Bart", image: lookBeard },
  { id: "p8", title: "Event Styling", category: "Hochzeit/Event", image: lookWedding },
];

export const portfolioCategories = [
  "Alle",
  "Fade",
  "Bart",
  "Klassisch",
  "Vorher/Nachher",
  "Hochzeit/Event",
] as const;

export const customer: Customer = {
  id: "c1",
  name: "Lukas Weber",
  phone: "+49 151 23456789",
  email: "lukas@example.com",
  visits: 14,
  loyaltyPoints: 320,
  streak: 6,
  birthday: "1994-07-22",
  consentMarketing: true,
  consentReminders: true,
};

export const customerHistory: Appointment[] = [
  {
    id: "a-h1",
    serviceId: "s2",
    serviceTitle: "Skin Fade",
    date: "2026-05-20",
    time: "18:30",
    customerName: "Lukas Weber",
    reminderChannel: "WhatsApp",
    locationId: "l1",
    status: "completed",
    price: 42,
  },
  {
    id: "a-h2",
    serviceId: "s4",
    serviceTitle: "Haarschnitt + Bart",
    date: "2026-04-22",
    time: "17:30",
    customerName: "Lukas Weber",
    reminderChannel: "WhatsApp",
    locationId: "l2",
    status: "completed",
    price: 55,
  },
  {
    id: "a-h3",
    serviceId: "s1",
    serviceTitle: "Haarschnitt",
    date: "2026-03-25",
    time: "16:00",
    customerName: "Lukas Weber",
    reminderChannel: "Telegram",
    locationId: "l1",
    status: "completed",
    price: 38,
  },
];

export const upcomingAppointment: Appointment = {
  id: "a-up1",
  serviceId: "s2",
  serviceTitle: "Skin Fade",
  date: "2026-06-18",
  time: "18:30",
  customerName: "Lukas Weber",
  reminderChannel: "WhatsApp",
  locationId: "l1",
  status: "confirmed",
  price: 42,
  reminderSent: true,
};

// Admin mock appointments
export const adminAppointments: Appointment[] = [
  {
    id: "ad1",
    serviceId: "s2",
    serviceTitle: "Skin Fade",
    date: "2026-06-16",
    time: "10:00",
    customerName: "Daniel K.",
    phone: "+49 151 1111111",
    reminderChannel: "WhatsApp",
    locationId: "l1",
    status: "confirmed",
    price: 42,
  },
  {
    id: "ad2",
    serviceId: "s4",
    serviceTitle: "Haarschnitt + Bart",
    date: "2026-06-16",
    time: "11:30",
    customerName: "Marco S.",
    phone: "+49 151 2222222",
    reminderChannel: "Telegram",
    locationId: "l1",
    status: "pending",
    price: 55,
  },
  {
    id: "ad3",
    serviceId: "s1",
    serviceTitle: "Haarschnitt",
    date: "2026-06-16",
    time: "14:30",
    customerName: "Jonas P.",
    phone: "+49 151 3333333",
    reminderChannel: "SMS",
    locationId: "l1",
    status: "confirmed",
    price: 38,
  },
  {
    id: "ad4",
    serviceId: "s6",
    serviceTitle: "Hochzeitsstyling",
    date: "2026-06-17",
    time: "09:00",
    customerName: "Elias B.",
    phone: "+49 151 4444444",
    reminderChannel: "WhatsApp",
    locationId: "l2",
    status: "pending",
    price: 120,
  },
];

export const topCustomers = [
  { name: "Daniel K.", visits: 22, spent: 920 },
  { name: "Marco S.", visits: 18, spent: 880 },
  { name: "Lukas Weber", visits: 14, spent: 610 },
  { name: "Jonas P.", visits: 11, spent: 470 },
];

export const revenueByMonth = [
  { month: "Jan", revenue: 2400 },
  { month: "Feb", revenue: 2800 },
  { month: "Mär", revenue: 3100 },
  { month: "Apr", revenue: 2950 },
  { month: "Mai", revenue: 3600 },
  { month: "Jun", revenue: 3950 },
];

export const topServices = [
  { name: "Skin Fade", count: 86 },
  { name: "Haarschnitt + Bart", count: 64 },
  { name: "Haarschnitt", count: 52 },
  { name: "Bart trimmen", count: 38 },
];

export function formatPrice(n: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  }).format(n);
}

export function formatDateDE(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}