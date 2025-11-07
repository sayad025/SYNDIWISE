import { Service, Property, Testimonial, Language } from './types';
import SyndicIcon from './components/icons/SyndicIcon';
import RentalIcon from './components/icons/RentalIcon';
import CleaningIcon from './components/icons/CleaningIcon';
import SalesIcon from './components/icons/SalesIcon';
import ConsultingIcon from './components/icons/ConsultingIcon';

export const SERVICES: Service[] = [
  { id: 'syndic', icon: SyndicIcon },
  { id: 'rental', icon: RentalIcon },
  { id: 'cleaning', icon: CleaningIcon },
  { id: 'sales', icon: SalesIcon },
  { id: 'consulting', icon: ConsultingIcon },
];

export const PROPERTIES: Property[] = [
  {
    id: 1,
    title: {
      [Language.EN]: "Modern Apartment with Sea View",
      [Language.FR]: "Appartement Moderne Vue Mer",
      [Language.AR]: "شقة عصرية بإطلالة على البحر",
    },
    type: 'Apartment',
    mode: 'Daily',
    price: 120,
    location: 'Tétouan Center',
    surface: 85,
    rooms: 3,
    amenities: {
      [Language.EN]: ["WiFi", "Air Conditioning", "Parking", "Elevator"],
      [Language.FR]: ["WiFi", "Climatisation", "Parking", "Ascenseur"],
      [Language.AR]: ["واي فاي", "تكييف الهواء", "موقف سيارات", "مصعد"],
    },
    images: ["https://picsum.photos/seed/prop1/800/600", "https://picsum.photos/seed/prop1a/800/600", "https://picsum.photos/seed/prop1b/800/600"],
    lat: 35.5780,
    lng: -5.3680,
  },
  {
    id: 2,
    title: {
      [Language.EN]: "Cozy Studio in the Old Medina",
      [Language.FR]: "Studio Cosy dans l'Ancienne Médina",
      [Language.AR]: "استوديو دافئ في المدينة القديمة",
    },
    type: 'Studio',
    mode: 'Monthly',
    price: 450,
    location: 'Old Medina',
    surface: 40,
    rooms: 1,
    amenities: {
      [Language.EN]: ["Kitchenette", "Rooftop Access", "Traditional Decor"],
      [Language.FR]: ["Kitchenette", "Accès au toit", "Décor traditionnel"],
      [Language.AR]: ["مطبخ صغير", "ولوج للسطح", "ديكور تقليدي"],
    },
    images: ["https://picsum.photos/seed/prop2/800/600", "https://picsum.photos/seed/prop2a/800/600", "https://picsum.photos/seed/prop2b/800/600"],
    lat: 35.5715,
    lng: -5.3635,
  },
  {
    id: 3,
    title: {
        [Language.EN]: "Spacious Duplex for Families",
        [Language.FR]: "Duplex Spacieux pour Familles",
        [Language.AR]: "دوبلكس واسع للعائلات",
    },
    type: 'Duplex',
    mode: 'Monthly',
    price: 900,
    location: 'Wilaya',
    surface: 150,
    rooms: 5,
    amenities: {
      [Language.EN]: ["2 Floors", "Large Terrace", "Garage", "Security"],
      [Language.FR]: ["2 Étages", "Grande Terrasse", "Garage", "Sécurité"],
      [Language.AR]: ["طابقين", "شرفة كبيرة", "مرآب", "أمن"],
    },
    images: ["https://picsum.photos/seed/prop3/800/600", "https://picsum.photos/seed/prop3a/800/600", "https://picsum.photos/seed/prop3b/800/600"],
    lat: 35.5685,
    lng: -5.3655,
  },
  {
    id: 4,
    title: {
        [Language.EN]: "Chic Apartment Near Martil Beach",
        [Language.FR]: "Appartement Chic Près de la Plage Martil",
        [Language.AR]: "شقة أنيقة بالقرب من شاطئ مرتيل",
    },
    type: 'Apartment',
    mode: 'Daily',
    price: 95,
    location: 'Martil',
    surface: 70,
    rooms: 2,
    amenities: {
      [Language.EN]: ["Pool Access", "Balcony", "Sea View"],
      [Language.FR]: ["Accès Piscine", "Balcon", "Vue sur Mer"],
      [Language.AR]: ["ولوج للمسبح", "شرفة", "إطلالة على البحر"],
    },
    images: ["https://picsum.photos/seed/prop4/800/600", "https://picsum.photos/seed/prop4a/800/600", "https://picsum.photos/seed/prop4b/800/600"],
    lat: 35.6175,
    lng: -5.2755,
  },
];


export const TESTIMONIALS: Testimonial[] = [
    {
      id: 1,
      name: "Fatima Alami",
      location: "Tétouan",
      quote: {
        [Language.EN]: "SYNDIWISE manages our building with incredible professionalism. Problems are solved quickly and communication is always clear. Highly recommended!",
        [Language.FR]: "SYNDIWISE gère notre immeuble avec un professionnalisme incroyable. Les problèmes sont résolus rapidement et la communication est toujours claire. Je recommande vivement !",
        [Language.AR]: "تدير سينديوايز عمارتنا باحترافية لا تصدق. يتم حل المشاكل بسرعة والتواصل دائمًا واضح. أوصي بهم بشدة!",
      },
      image: "https://picsum.photos/seed/person1/100/100",
    },
    {
      id: 2,
      name: "Youssef Cherkaoui",
      location: "M'diq",
      quote: {
        [Language.EN]: "I entrusted them with my apartment for rental management, and my income has significantly increased. A trustworthy and very efficient team.",
        [Language.FR]: "Je leur ai confié mon appartement pour la gestion locative, et mes revenus ont considérablement augmenté. Une équipe de confiance et très efficace.",
        [Language.AR]: "عهدت إليهم بشقتي لإدارة الإيجار، وقد زاد دخلي بشكل ملحوظ. فريق جدير بالثقة وفعال للغاية.",
      },
      image: "https://picsum.photos/seed/person2/100/100",
    },
    {
        id: 3,
        name: "Jean-Pierre Dubois",
        location: "Paris (Owner in Tétouan)",
        quote: {
          [Language.EN]: "Living abroad, I needed a reliable partner in Tétouan. SYNDIWISE exceeded my expectations. My property is in excellent hands.",
          [Language.FR]: "Vivant à l'étranger, j'avais besoin d'un partenaire de confiance à Tétouan. SYNDIWISE a dépassé mes attentes. Ma propriété est entre d'excellentes mains.",
          [Language.AR]: "بما أنني أعيش في الخارج، كنت بحاجة إلى شريك موثوق به في تطوان. لقد فاقت سينديوايز توقعاتي. ممتلكاتي في أيد أمينة.",
        },
        image: "https://picsum.photos/seed/person3/100/100",
      },
];