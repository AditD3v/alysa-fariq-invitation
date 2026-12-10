import {
    MailOpen,
    Heart,
    CalendarDays,
    MapPin,
    Gift,
    MessageCircle,
    type LucideIcon,
} from "lucide-react";

import type {
    NavigationIcon,
    NavigationItem,
} from "../config";

type BottomNavigationProps = {
    items: NavigationItem[];

    active: string;

    onNavigate: (id: string) => void;
};

const icons: Record<
    NavigationIcon,
    LucideIcon
> = {
    home: MailOpen,

    couple: Heart,

    event: CalendarDays,

    location: MapPin,

    gift: Gift,

    rsvp: MessageCircle,
};

export default function BottomNavigation({
    items,
    active,
    onNavigate,
}: BottomNavigationProps) {
    if (items.length === 0) {
        return null;
    }

    return (
        <nav
            className="bottom-navigation"
            aria-label="Navigasi undangan"
        >
            {items.map((item) => {
                const Icon =
                    icons[item.icon];

                const isActive =
                    active === item.id;

                return (
                    <button
                        key={item.id}
                        type="button"
                        className={
                            `nav-item ${isActive
                                ? "active"
                                : ""
                            }`
                        }
                        aria-current={
                            isActive
                                ? "location"
                                : undefined
                        }
                        onClick={() => {
                            onNavigate(item.id);
                        }}
                    >
                        <span className="nav-icon">
                            <Icon
                                size={17}
                                strokeWidth={1.5}
                            />
                        </span>

                        <span className="nav-label">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}