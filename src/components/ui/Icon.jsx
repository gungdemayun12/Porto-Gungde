import {
  ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Blocks,
  Brain, BriefcaseBusiness, Check, CheckCheck, ChevronDown, ChevronLeft,
  ChevronRight, CircleCheck, ClipboardCheck, Clock, CodeXml, Copy, Crosshair,
  Database, ExternalLink, FileDown, FileText, Folder, Footprints, Gamepad2,
  Globe, GraduationCap, Hand, Images, Info, KeyRound, Keyboard, Layers,
  ListChecks, LockKeyhole, Mail, MailOpen, MapPin, Megaphone, MessageCircle,
  Moon, PanelsTopLeft, Play, Quote, RotateCcw, RotateCw, Search, Send,
  ShieldCheck, Shuffle, Smartphone, Star, Sun, TrendingUp, Trophy, User, Video,
  Weight, Workflow, Wrench, X, Zap, House,
} from 'lucide-react';
import {
  FaAndroid, FaGithub, FaGoogle, FaInstagram, FaJs, FaLaravel, FaLinkedin,
  FaPhp, FaReact, FaWhatsapp, FaWordpress,
} from 'react-icons/fa6';
import { SiTailwindcss } from 'react-icons/si';

// Keep existing presentation classes while replacing font glyphs with SVGs.
const icons = {
  'paper-plane': Send, 'xmark': X, 'arrow-up-right': ArrowUpRight,
  'arrow-up-right-from-square': ExternalLink, 'arrow-up': ArrowUp,
  'arrow-left': ArrowLeft, 'arrow-right': ArrowRight, 'arrow-right-long': ArrowRight,
  'chevron-down': ChevronDown, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  'briefcase': BriefcaseBusiness, 'mobile-screen-button': Smartphone,
  'database': Database, 'magnifying-glass': Search, 'code': CodeXml,
  'bullhorn': Megaphone, 'layer-group': Layers, 'circle-check': CircleCheck,
  'location-dot': MapPin, 'graduation-cap': GraduationCap, 'download': ArrowDownToLine,
  'file-arrow-down': FileDown, 'weight-hanging': Weight, 'screwdriver-wrench': Wrench,
  'circle-info': Info, 'lock': LockKeyhole, 'globe': Globe,
  'table-columns': PanelsTopLeft, 'clipboard-check': ClipboardCheck,
  'envelope': Mail, 'envelope-open-text': MailOpen, 'comment-dots': MessageCircle,
  'user': User,
  'check': Check, 'copy': Copy, 'clock': Clock, 'images': Images,
  'list-check': ListChecks, 'folder': Folder, 'hand-pointer': Hand,
  'diagram-project': Workflow, 'quote-left': Quote, 'star': Star,
  'location-crosshairs': Crosshair, 'trophy': Trophy, 'rotate-right': RotateCw,
  'arrow-rotate-right': RotateCw, 'rotate-left': RotateCcw, 'shuffle': Shuffle,
  'shoe-prints': Footprints, 'check-double': CheckCheck, 'gamepad': Gamepad2,
  'key': KeyRound, 'keyboard': Keyboard, 'brain': Brain, 'cubes-stacked': Blocks,
  'file-lines': FileText, 'play': Play, 'video': Video, 'shield-halved': ShieldCheck,
  'bolt': Zap, 'sun': Sun, 'moon': Moon, 'house': House,
  'chart-line': TrendingUp,
};
const brands = {
  android: FaAndroid, github: FaGithub, google: FaGoogle, instagram: FaInstagram,
  js: FaJs, laravel: FaLaravel, linkedin: FaLinkedin, php: FaPhp, react: FaReact,
  whatsapp: FaWhatsapp, wordpress: FaWordpress, 'css3-alt': SiTailwindcss,
};

export default function Icon({ className = '', ...props }) {
  const tokens = className.split(/\s+/);
  const name = tokens.find((token) => token.startsWith('fa-') && (icons[token.slice(3)] || brands[token.slice(3)]))?.slice(3);
  const Glyph = brands[name] || icons[name];
  if (!Glyph) return null;
  const classes = tokens.filter((token) => !token.startsWith('fa-')).join(' ');
  return (
    <Glyph
      {...props}
      className={`ui-icon ${classes}`}
      size={18}
      {...(!brands[name] ? { strokeWidth: 1.5 } : {})}
      aria-hidden="true"
      focusable="false"
    />
  );
}
