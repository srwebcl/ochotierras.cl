"use client"

import { Truck, Clock } from "lucide-react"
import { useTranslations } from "next-intl"

export function ShippingPromoBanner() {
    const t = useTranslations("ShippingPromo")

    return (
        <div className="sticky top-20 z-40 w-full bg-brand-dark border-b border-brand-gold/30 py-2.5 px-4">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center">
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
