"use client"

import { Section } from "@/components/ui/Section"

const SECTIONS = [
    {
        title: "Venta de Alcohol",
        body: (
            <p>
                La venta de alcohol está prohibida a menores de 18 años. Al realizar una compra en nuestro sitio, usted declara ser mayor de edad según la legislación chilena.
            </p>
        ),
    },
    {
        title: "Precios y Disponibilidad",
        body: (
            <p>
                Todos los precios están en Pesos Chilenos (CLP) e incluyen IVA. Nos reservamos el derecho de modificar los precios y la disponibilidad de los productos sin previo aviso. En caso de falta de stock de un producto pagado, nos contactaremos para ofrecer una alternativa o el reembolso.
            </p>
        ),
    },
    {
        title: "Envíos y Despachos",
        body: (
            <>
                <p>
                    Realizamos despachos a domicilio en todo Chile a través de empresas de transporte externas.
                </p>
                <ul>
                    <li><strong>Costo de envío:</strong> sin costo adicional para el cliente, en todo el país.</li>
                    <li><strong>Tiempo estimado de entrega:</strong> 3 a 5 días hábiles aproximadamente, según la ubicación.</li>
                    <li>Los plazos son estimados y pueden variar por contingencias propias de la empresa de transporte.</li>
                </ul>
                <p>
                    Viña OchoTierras no se hace responsable por retrasos imputables a la empresa de transporte, aunque gestionaremos cualquier incidencia para resolverla a la brevedad.
                </p>
            </>
        ),
    },
    {
        title: "Cambios y Devoluciones",
        body: (
            <p>
                Si un producto llega dañado o no corresponde a lo comprado, debe contactarnos dentro de las 24 horas siguientes a la recepción con fotografías del producto para gestionar el cambio o reembolso.
            </p>
        ),
    },
    {
        title: "Propiedad Intelectual",
        body: (
            <p>
                Todo el contenido de este sitio web (imágenes, textos, logos) es propiedad de Viña OchoTierras y está protegido por las leyes de propiedad intelectual.
            </p>
        ),
    },
]

export default function TerminosPage() {
    return (
        <div className="pt-20">
            <Section className="bg-white text-gray-800">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">Términos y Condiciones</h1>
                    <p className="text-sm text-gray-400 mb-10">Última actualización: Diciembre 2026</p>

                    <p className="text-gray-600 mb-10 max-w-none">
                        Bienvenido al sitio web de Viña OchoTierras. Al utilizar este sitio, usted acepta los siguientes términos y condiciones.
                    </p>

                    <div className="space-y-10">
                        {SECTIONS.map((section, idx) => (
                            <section
                                key={section.title}
                                className={`flex gap-5 ${idx > 0 ? 'pt-10 border-t border-gray-100' : ''}`}
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-gold/15 text-brand-gold font-serif font-bold flex items-center justify-center">
                                    {idx + 1}
                                </div>
                                <div className="prose prose-lg text-gray-600 max-w-none">
                                    <h3 className="!mt-0 !mb-3 font-serif font-bold text-brand-dark">{section.title}</h3>
                                    {section.body}
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
            </Section>
        </div>
    )
}
