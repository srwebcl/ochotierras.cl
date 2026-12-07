"use client"

import { Truck, Clock } from "lucide-react"
import { useTranslations } from "next-intl"

export function ShippingPromoBanner({ variant = "card" }: { variant?: "bar" | "card" | "dark" }) {
    const t = useTranslations("ShippingPromo")

    if (variant === "bar") {
        return (
            <div className="w-full bg-brand-dark border-b border-brand-gold/30 py-2.5 px-4">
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

    // Variante para secciones de fondo oscuro (ej. hero de producto): un
    // relleno dorado plano sobre bg-brand-gold/10 queda casi invisible ahí,
    // por eso usa cristal translúcido + texto claro en vez del look de la
    // tarjeta clara.
    if (variant === "dark") {
        return (
            <div className="flex flex-col gap-2 rounded-xl border border-brand-gold/50 bg-white/10 backdrop-blur px-5 py-4 text-center md:text-left shadow-lg">
                <span className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold text-brand-gold uppercase tracking-wide">
                    <Truck size={16} className="flex-shrink-0" /> {t("free_shipping")}
                </span>
                <span className="flex items-center justify-center md:justify-start gap-2 text-xs text-gray-200">
                    <Clock size={14} className="flex-shrink-0" /> {t("delivery_time")}
                </span>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-2 rounded-xl bg-brand-gold px-5 py-4 text-center md:text-left shadow-lg">
            <span className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold text-white uppercase tracking-wide">
                <Truck size={16} className="flex-shrink-0" /> {t("free_shipping")}
            </span>
            <span className="flex items-center justify-center md:justify-start gap-2 text-xs text-white/90">
                <Clock size={14} className="flex-shrink-0" /> {t("delivery_time")}
            </span>
        </div>
    )
}
