"use client"

import { useEffect, useRef, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { CompactProductCard } from "@/components/CompactProductCard"

interface Wine {
    id: number;
    name: string;
    nameEn?: string;
    subtitle?: string;
    type?: string;
    category_name?: string;
    price: number;
    image?: string;
    slug?: string;
    stock?: number;
    badgeText?: string;
    badgeBgColor?: string;
    badgeTextColor?: string;
    badgeSize?: 'small' | 'medium' | 'large';
}

export function RelatedProducts({ excludeSlug }: { excludeSlug?: string }) {
    const t = useTranslations("RelatedProducts")
    const locale = useLocale()
    const [products, setProducts] = useState<Wine[]>([])
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://api.ochotierras.cl'}/api/products`)
            .then(res => res.json())
            .then((data: Wine[]) => {
                const filtered = (excludeSlug ? data.filter(p => p.slug !== excludeSlug) : data)
                    .sort(() => Math.random() - 0.5)
                setProducts(filtered.slice(0, 8))
            })
            .catch(err => console.error("Failed to fetch related products:", err))
    }, [excludeSlug])

    const scroll = (direction: number) => {
        scrollRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" })
    }

    if (products.length === 0) return null

    return (
        <section className="bg-gray-50 py-16 border-t border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4 flex-1">
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark whitespace-nowrap">
                            {t("title")}
                        </h2>
                        <div className="h-px bg-gray-200 flex-1 hidden md:block"></div>
                    </div>
                    <div className="hidden md:flex gap-2 flex-shrink-0">
                        <button
                            onClick={() => scroll(-1)}
                            aria-label="Previous"
                            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white hover:border-brand-gold transition-colors"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => scroll(1)}
                            aria-label="Next"
                            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white hover:border-brand-gold transition-colors"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                <div ref={scrollRef} className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
                    {products.map((product, idx) => (
                        <div key={product.id} className="flex-shrink-0 w-[240px] md:w-[270px] snap-start">
                            <CompactProductCard product={product} locale={locale} priority={idx < 2} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
