"use client"

import { Truck, Clock } from "lucide-react"
import { useTranslations } from "next-intl"

export function ShippingPromoBanner() {
    const t = useTranslations("ShippingPromo")

    return (
        <div className="sticky top-20 z-40 w-full bg-brand-dark border-b border-brand-gold/30">
            {/* Mobile: subtle moving marquee */}
            <div className="sm:hidden overflow-hidden py-1.5">
                <div className="flex w-max animate-marquee">
                    {[0, 1].map((i) => (
                        <span key={i} className="flex items-center flex-shrink-0 whitespace-nowrap pr-8">
                            <span className="flex items-center gap-1.5 text-[11px] font-bold text-brand-gold uppercase tracking-wide">
                                <Truck size={12} className="flex-shrink-0" /> {t("free_shipping")}
                            </span>
                            <span className="text-brand-gold/30 mx-4">•</span>
                            <span className="flex items-center gap-1.5 text-[11px] text-gray-300">
                                <Clock size={11} className="flex-shrink-0" /> {t("delivery_time")}
                            </span>
                        </span>
                    ))}
                </div>
            </div>

            {/* Desktop: static centered row */}
            <div className="hidden sm:flex container mx-auto items-center justify-center gap-6 text-center py-2.5 px-4">
                <span className="flex items-center gap-2 text-sm font-bold text-brand-gold uppercase tracking-wide">
                    <Truck size={16} className="flex-shrink-0" /> {t("free_shipping")}
                </span>
                <span className="flex items-center gap-2 text-xs text-gray-300">
                    <Clock size={14} className="flex-shrink-0" /> {t("delivery_time")}
                </span>
            </div>
        </div>
    )
}
