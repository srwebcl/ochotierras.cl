import sanitizeHtml from "sanitize-html"

// Reemplaza a isomorphic-dompurify: esa librería dependía de jsdom, y el
// parser HTML que jsdom usa por dentro (parse5) quedó roto en el runtime de
// Vercel (Turbopack resuelve mal paquetes con build dual CJS/ESM cuando los
// trata como "externos" — ver incidente de caída del 30/11/2026). sanitize-html
// es una librería puramente JS, sin dependencia de un DOM real, y no tiene
// ese problema.
const ALLOWED_TAGS = [
    "p", "br", "span", "div",
    "b", "strong", "i", "em", "u", "s", "strike",
    "h1", "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li",
    "a", "img",
    "blockquote",
    "table", "thead", "tbody", "tr", "th", "td",
]

const ALLOWED_ATTRIBUTES = {
    "*": ["style", "class"],
    a: ["href", "target", "rel"],
    img: ["src", "alt", "width", "height"],
}

export function sanitizeTastingNotes(html: string): string {
    return sanitizeHtml(html, {
        allowedTags: ALLOWED_TAGS,
        allowedAttributes: ALLOWED_ATTRIBUTES,
        allowedSchemes: ["http", "https", "mailto"],
        // Este helper corre tanto en servidor como en el navegador (lo usan
        // páginas "use client"). sanitize-html usa PostCSS para validar el
        // valor de "style", que tiene un problema conocido corriendo en el
        // navegador (ver su propio README) — lo desactivamos para que el
        // comportamiento sea igual en ambos lados; el atributo "style" sigue
        // filtrado por allowedAttributes, solo que sin validar su contenido CSS.
        parseStyleAttributes: false,
    })
}
