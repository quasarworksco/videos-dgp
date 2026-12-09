import {
  AirVent, ArrowLeftRight, ArrowRight, BadgeCheck, BookOpen, Briefcase, CalendarCheck, Camera, Check, ClipboardList, Clock,
  Columns3, Droplets, FileText, Gauge, Globe, GraduationCap, Hammer, Images, Languages, LayoutGrid,
  LoaderCircle, MapPin, MessageCircle, Package, Phone, Refrigerator, Search, ShieldCheck,
  ShoppingCart, Smartphone, Sparkles, Star, Store, TriangleAlert, UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

const ICONOS: Record<string, LucideIcon> = {
  AirVent, ArrowLeftRight, ArrowRight, BadgeCheck, BookOpen, Briefcase, CalendarCheck, Camera, Check, ClipboardList, Clock,
  Columns3, Droplets, FileText, Gauge, Globe, GraduationCap, Hammer, Images, Languages, LayoutGrid,
  LoaderCircle, MapPin, MessageCircle, Package, Phone, Refrigerator, Search, ShieldCheck,
  ShoppingCart, Smartphone, Sparkles, Star, Store, TriangleAlert, UtensilsCrossed,
};

export const Icono: React.FC<{ nombre: string; size: number; color: string; grosor?: number }> = ({
  nombre, size, color, grosor = 1.6,
}) => {
  const C = ICONOS[nombre];
  if (!C) throw new Error(`Icono no registrado: ${nombre}`);
  return <C size={size} color={color} strokeWidth={grosor} absoluteStrokeWidth={false} />;
};
