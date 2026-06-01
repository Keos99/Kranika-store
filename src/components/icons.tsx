import type { SVGProps } from "react";
import type { CategoryIconKey } from "@/types";

/** Базовая обёртка: единый размер и stroke через currentColor. */
function Svg({ size = 22, children, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export const ChevronDown = (p: IconProps) => (
  <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>
);
export const ChevronRight = (p: IconProps) => (
  <Svg {...p}><path d="M9 6l6 6-6 6" /></Svg>
);
export const ArrowRight = (p: IconProps) => (
  <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);
export const MenuIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 6h18M3 12h18M3 18h18" /></Svg>
);
export const CloseIcon = (p: IconProps) => (
  <Svg {...p}><path d="M18 6L6 18M6 6l12 12" /></Svg>
);
export const SearchIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></Svg>
);
export const UserIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></Svg>
);
export const CartIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 4h2l2.4 12.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
    <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" />
  </Svg>
);
export const HeartIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 20s-7-4.5-9.5-9A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9.5 5c-2.5 4.5-9.5 9-9.5 9z" /></Svg>
);
export const CheckIcon = (p: IconProps) => (
  <Svg {...p}><path d="M20 6L9 17l-5-5" /></Svg>
);
export const PlusIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
);
export const MinusIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 12h14" /></Svg>
);
export const TrashIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></Svg>
);
export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" /></Svg>
);
export const MailIcon = (p: IconProps) => (
  <Svg {...p}><rect x="2.5" y="4.5" width="19" height="15" rx="2" /><path d="M3 6l9 6 9-6" /></Svg>
);
export const MapPinIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>
);
export const ClockIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
);
export const ShieldIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></Svg>
);
export const TruckIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></Svg>
);
export const GemIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18M9 3l-3 6 6 12 6-12-3-6" /></Svg>
);
export const HeadsetIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect x="2.5" y="13" width="4" height="6" rx="1.5" /><rect x="17.5" y="13" width="4" height="6" rx="1.5" /><path d="M20 19a4 4 0 0 1-4 3h-2" /></Svg>
);
export const PackageIcon = (p: IconProps) => (
  <Svg {...p}><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" /></Svg>
);
export const EditIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></Svg>
);
export const LogoutIcon = (p: IconProps) => (
  <Svg {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></Svg>
);
export const FilterIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 5h18M6 12h12M10 19h4" /></Svg>
);
export const StarIcon = (p: IconProps) => (
  <Svg {...p} fill="currentColor" stroke="none"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21l1.4-7L2 9.3l7-.8z" /></Svg>
);
export const TelegramIcon = (p: IconProps) => (
  <Svg {...p}><path d="M21 4L3 11l5 2 2 6 3-4 5 4z" /></Svg>
);
export const WhatsappIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 21l1.8-5A8 8 0 1 1 8 19.2z" /><path d="M8.5 9c0 4 2.5 6.5 6.5 6.5" /></Svg>
);
export const SparkleIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" /></Svg>
);

/* ── Иконки категорий каталога ── */
const FaucetIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 14h6M7 14v-3a3 3 0 0 1 3-3h4V5h4v6h-4a3 3 0 0 0-3 3" /><path d="M5 14v3a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2v-3" /></Svg>
);
const SinkIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 11h18l-1.5 7a2 2 0 0 1-2 1.5H6.5a2 2 0 0 1-2-1.5z" /><path d="M12 11V7a3 3 0 0 1 3-3h2" /><path d="M12 14v3" /></Svg>
);
const ShowerIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 12V7a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3M10 12h11l-1 1.5M8 12h4" /><path d="M11 17v1M14 16v1M17 17v1M12.5 20v1M15.5 19v1" /></Svg>
);
const BathIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" /><path d="M5 12V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2" /><path d="M6 19l-1 2M18 19l1 2" /></Svg>
);
const ToiletIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 3h2v6H6zM5 9h6l-1 6a4 4 0 0 1-4 0z" /><path d="M6 16v3h6M16 6h4v5h-4z" /></Svg>
);
const KitchenIcon = (p: IconProps) => (
  <Svg {...p}><rect x="3" y="10" width="18" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0M12 14v2" /></Svg>
);
const AccessoryIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 7h14M6 7v2a6 6 0 0 0 12 0V7" /><circle cx="12" cy="17" r="2" /><path d="M3 7h2M19 7h2" /></Svg>
);
const ComponentIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="3.2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></Svg>
);

const categoryIcons: Record<CategoryIconKey, (p: IconProps) => JSX.Element> = {
  faucet: FaucetIcon,
  sink: SinkIcon,
  shower: ShowerIcon,
  bath: BathIcon,
  toilet: ToiletIcon,
  kitchen: KitchenIcon,
  accessory: AccessoryIcon,
  component: ComponentIcon,
};

export function CategoryIcon({ name, ...props }: IconProps & { name: CategoryIconKey }) {
  const Cmp = categoryIcons[name] ?? ComponentIcon;
  return <Cmp {...props} />;
}
