
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, MapPin, Scissors } from "lucide-react";
import img from "../assets/image.png";
import { Brush, Droplets, ShoppingBag, Sparkles, Wind } from "lucide-react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

// Informations pratiques

const INFOS = [
    {
        Icon: Clock,
        lines: ["Lundi – Samedi : 10h00 – 21h30", "Dimanche : 15h00 – 22h00"],
    },
    { Icon: MapPin, lines: ["Av. Hassan II, Rabat"] },
];

/* ---------- Effet "machine à écrire" en boucle ---------- */
// Les trois textes s'écrivent l'un après l'autre, restent affichés,
// s'effacent (dans l'ordre inverse), puis tout recommence.
const EYEBROW = "Bienvenue chez Kader_barber";
const LINE_1 = "Votre style,";
const LINE_2 = "notre passion.";
const PARTS = [EYEBROW, LINE_1, LINE_2];
const TOTAL = PARTS.reduce((sum, p) => sum + p.length, 0);

// Réglages (en millisecondes) : augmentez pour ralentir
const TYPE_MS = 110; // délai entre deux lettres à l'écriture
const ERASE_MS = 60; // délai entre deux lettres à l'effacement
const START_MS = 500; // attente avant la première écriture
const HOLD_MS = 3500; // temps pendant lequel le texte complet reste affiché
const PAUSE_MS = 800; // pause quand tout est effacé

function useTypewriterLoop() {
    const [count, setCount] = useState(0);
    const [animate, setAnimate] = useState(true);

    useEffect(() => {
        // Respecte la préférence "réduire les animations" : texte fixe
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setAnimate(false);
            setCount(TOTAL);
            return;
        }

        let n = 0;
        let dir = 1; // 1 = écrire, -1 = effacer
        let timer;

        const tick = () => {
            n += dir;
            setCount(n);

            let wait = dir === 1 ? TYPE_MS : ERASE_MS;
            if (dir === 1 && n >= TOTAL) {
                dir = -1;
                wait = HOLD_MS;
            } else if (dir === -1 && n <= 0) {
                dir = 1;
                wait = PAUSE_MS;
            }
            timer = setTimeout(tick, wait);
        };

        timer = setTimeout(tick, START_MS);
        return () => clearTimeout(timer);
    }, []);

    // Découpe le compteur global entre les trois textes
    let rest = count;
    const counts = PARTS.map((p) => {
        const c = Math.max(0, Math.min(rest, p.length));
        rest -= p.length;
        return c;
    });

    // Le curseur se place sur le texte en cours d'écriture
    let end = 0;
    let active = PARTS.findIndex((p) => {
        end += p.length;
        return count <= end;
    });
    if (active === -1) active = PARTS.length - 1;

    return { counts, active, animate };
}

// Affiche les `count` premières lettres. Le texte complet reste réservé
// (invisible) pour que la mise en page ne bouge pas, et il est lu en entier
// par les lecteurs d'écran.
function Typed({ text, count, caret, className = "" }) {
    return (
        <span className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {text.slice(0, count)}
                {caret && (
                    <span className="-mr-[3px] inline-block h-[0.85em] w-[3px] animate-pulse bg-[#F5C542] align-middle" />
                )}
                <span className="invisible">{text.slice(count)}</span>
            </span>
        </span>
    );
}
const COIFFURES = [
    { name: "Coupe homme", desc: "Coupe classique aux ciseaux ou à la tondeuse", price: "40 DH" },
    { name: "Dégradé", desc: "Fade net et précis, finitions au rasoir", price: "40 DH" },
    { name: "Taille de barbe", desc: "Contours, mise en forme et soin de la barbe", price: "30 DH" },
    { name: "Coupe + barbe", desc: "La formule complète pour un style soigné", price: "50 DH" },
    { name: "Coloration", desc: "Teinture cheveux ou barbe, rendu naturel", price: "80 DH" },
    { name: "Soin du visage", desc: "Nettoyage et soin relaxant", price: "70 DH" },
];

const PRODUITS = [
    { name: "Huile à barbe", tag: "Barbe", price: "70 DH", Icon: Droplets },
    { name: "Brosse à cheveux", tag: "cheveux", price: "45 DH", Icon: Brush },
    { name: "Peigne", tag: "Cheveux", price: "55 DH", Icon: Wind },
    { name: "Shampoing", tag: "Cheveux", price: "50 DH", Icon: Droplets },
];
const PHOTOS = [
    { src: "/galerie/photo-1.jpg", alt: "Dégradé réalisé au salon Kader Barber" },
    { src: "/galerie/photo-2.jpg", alt: "Taille de barbe soignée" },
    { src: "/galerie/photo-3.jpg", alt: "Coupe homme classique" },
    { src: "/galerie/photo-4.jpg", alt: "Finitions au rasoir" },
    { src: "/galerie/photo-5.jpg", alt: "Intérieur du salon" },
    { src: "/galerie/photo-6.jpg", alt: "Coupe et barbe" },
];

const INSTAGRAM_URL = "https://www.instagram.com/kader_baber?hvrq=MW9lNWtvenQ2dm5lMw"



export default function Home() {
    const { counts, active, animate } = useTypewriterLoop();
    const [selected, setSelected] = useState(null); // index de la photo ouverte
    const closeRef = useRef(null);
    const isOpen = selected !== null;

    const close = () => setSelected(null);
    const prev = () => setSelected((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
    const next = () => setSelected((i) => (i + 1) % PHOTOS.length);

    // Clavier (Échap, flèches), blocage du défilement et focus sur la croix
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [isOpen]);


    return (
        <>
            <section
                id="accueil"
                className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-20 items-center overflow-hidden bg-gradient-to-b from-[#232323] to-[#1b1b1b] px-5 py-12 md:min-h-[calc(100svh-5rem)] md:px-10 md:py-20"
            >
                {/* Halo doré discret en arrière-plan */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-[#F5C542]/10 blur-3xl"
                />

                <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
                    {/* Texte : en premier sur mobile, à droite sur desktop */}
                    <div className="order-1 text-[#F5E9D0] md:order-2">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5C542]/15 text-[#F5C542]">
                                <Scissors size={18} aria-hidden="true" />
                            </span>
                            <Typed
                                text={EYEBROW}
                                count={counts[0]}
                                caret={animate && active === 0}
                                className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F5C542]"
                            />
                        </div>

                        <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
                            <Typed
                                text={LINE_1}
                                count={counts[1]}
                                caret={animate && active === 1}
                                className="block"
                            />
                            <Typed
                                text={LINE_2}
                                count={counts[2]}
                                caret={animate && active === 2}
                                className="block text-[#F5C542]"
                            />
                        </h1>

                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#F5E9D0]/75">
                            Kader_barber est votre espace dédié à la coiffure et au soin
                            masculin. Un cadre élégant et un savoir-faire professionnel
                            pour révéler votre style.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                            <a
                                href="#reserver"
                                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#F5C542] px-7 py-4 font-bold text-[#171717] transition-all duration-300 hover:bg-[#ffe080] hover:shadow-[0_0_20px_rgba(245,197,66,0.4)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50 sm:w-auto"
                            >
                                Réserver maintenant
                                <ArrowRight
                                    size={20}
                                    aria-hidden="true"
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="#services"
                                className="inline-flex w-full items-center justify-center rounded-lg border border-[#F5E9D0]/30 px-7 py-4 font-semibold text-[#F5E9D0] transition-all duration-300 hover:border-[#F5C542] hover:text-[#F5C542] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50 sm:w-auto"
                            >
                                Nos services
                            </a>
                        </div>

                        {/* Infos pratiques */}
                        <ul className="mt-10 flex flex-col gap-4 border-t border-[#F5E9D0]/10 pt-6 text-sm text-[#F5E9D0]/75">
                            {INFOS.map(({ Icon, lines }) => (
                                <li key={lines[0]} className="flex items-start gap-3">
                                    <Icon
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[#F5C542]"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        {lines.map((line) => (
                                            <span key={line} className="block">
                                                {line}
                                            </span>
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Image : en second sur mobile, à gauche sur desktop */}
                    <div className="relative order-2 md:order-1">
                        {/* Cadre décalé */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[#F5C542]/40 md:translate-x-4 md:translate-y-4"
                        />
                        <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
                            <img
                                src={img}
                                alt="Intérieur du salon Kader Barber"
                                fetchpriority="high"
                                className="aspect-[4/3] w-full object-cover md:aspect-auto md:h-[520px]"
                            />
                            {/* Dégradé pour fondre le bas de l'image */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#171717]/50 via-transparent to-transparent"
                            />
                        </div>
                    </div>
                </div>
            </section>
            <section
                id="services"
                className="scroll-mt-20 bg-[#F5E9D0] px-5 py-16 text-[#171717] md:px-10 md:py-24"
            >
                <div className="mx-auto max-w-7xl">
                    {/* Titre */}
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                            Découvrez nos services
                        </h2>
                        <p className="mt-4 text-lg text-[#171717]/70">
                            Coiffure, barbe et soins : des prestations de qualité, et les
                            produits pour entretenir votre style chez vous.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
                        {/* ===== Groupe 1 : les coiffures ===== */}
                        <div className="rounded-2xl bg-[#171717] p-6 text-[#F5E9D0] shadow-xl shadow-black/10 md:p-9">
                            <div className="flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5C542] text-[#171717]">
                                    <Scissors size={24} aria-hidden="true" />
                                </span>
                                <h3 className="text-2xl font-bold">Coiffures et barbe</h3>
                            </div>

                            <ul className="mt-8 space-y-6">
                                {COIFFURES.map(({ name, desc, price }) => (
                                    <li key={name}>
                                        <div className="flex items-baseline gap-3">
                                            <h4 className="text-lg font-semibold">{name}</h4>
                                            <span
                                                aria-hidden="true"
                                                className="flex-1 border-b border-dotted border-[#F5E9D0]/30"
                                            />
                                            <span className="text-lg font-bold text-[#F5C542]">{price}</span>
                                        </div>
                                        <p className="mt-1 text-sm text-[#F5E9D0]/65">{desc}</p>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#reserver"
                                className="group mt-9 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#F5C542] px-6 py-4 font-bold text-[#171717] transition-all duration-300 hover:bg-[#ffe080] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50 sm:w-auto"
                            >
                                Réserver une prestation
                                <ArrowRight
                                    size={20}
                                    aria-hidden="true"
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </a>
                        </div>

                        {/* ===== Groupe 2 : vente de produits ===== */}
                        <div className="rounded-2xl border border-[#171717]/10 bg-white/60 p-6 md:p-9">
                            <div className="flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171717] text-[#F5C542]">
                                    <ShoppingBag size={24} aria-hidden="true" />
                                </span>
                                <h3 className="text-2xl font-bold">Produits barbe et cheveux</h3>
                            </div>

                            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                                {PRODUITS.map(({ name, tag, price, Icon }) => (
                                    <li
                                        key={name}
                                        className="flex items-center gap-4 rounded-xl border border-[#171717]/10 bg-white p-4 transition-shadow duration-300 hover:shadow-lg"
                                    >
                                        {/* Remplacez l'icône par la photo du produit : <img ... /> */}
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#171717] text-[#F5C542]">
                                            <Icon size={26} aria-hidden="true" />
                                        </span>
                                        <div className="min-w-0">
                                            <h4 className="font-semibold">{name}</h4>
                                            <span className="mt-1 inline-block rounded-full bg-[#171717]/8 px-2.5 py-0.5 text-xs font-medium text-[#171717]/70">
                                                {tag}
                                            </span>
                                            <p className="mt-1 font-bold">{price}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <p className="mt-6 text-sm text-[#171717]/70">
                                Produits disponibles directement au salon. Demandez conseil à
                                votre barbier pour choisir celui qui vous convient.
                            </p>
                        </div>
                    </div>
                </div>
            </section >
            <section
                id="galerie"
                className="scroll-mt-20 bg-[#232323] px-5 py-16 text-[#F5E9D0] md:px-10 md:py-24"
            >
                <div className="mx-auto max-w-7xl">
                    {/* Titre */}
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                            Notre <span className="text-[#F5C542]">galerie</span>
                        </h2>
                        <p className="mt-4 text-lg text-[#F5E9D0]/70">
                            Un aperçu de notre travail et de l'ambiance du salon.
                        </p>
                    </div>

                    {/* Grille de photos */}
                    <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                        {PHOTOS.map((photo, i) => (
                            <li
                                key={photo.src}
                                className={i === 0 ? "col-span-2 md:row-span-2" : ""}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelected(i)}
                                    aria-label={`Agrandir la photo : ${photo.alt}`}
                                    className={`group relative block w-full overflow-hidden rounded-xl bg-[#2e2e2e] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/60 ${i === 0 ? "aspect-[16/10] md:aspect-auto md:h-full" : "aspect-square"
                                        }`}
                                >
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute inset-0 flex items-center justify-center bg-[#171717]/0 transition-colors duration-300 group-hover:bg-[#171717]/50 group-focus-visible:bg-[#171717]/50">
                                        <ZoomIn
                                            size={32}
                                            aria-hidden="true"
                                            className="text-[#F5C542] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                                        />
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Lien vers Instagram */}
                    <div className="mt-10 text-center">
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-lg border border-[#F5E9D0]/30 px-7 py-4 font-semibold text-[#F5E9D0] transition-all duration-300 hover:border-[#F5C542] hover:text-[#F5C542] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50"
                        >
                            Voir plus sur Instagram
                        </a>
                    </div>
                </div>

                {/* Photo en grand (lightbox) */}
                {isOpen && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Photo agrandie"
                        onClick={close}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
                    >
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={close}
                            aria-label="Fermer"
                            className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#F5E9D0] transition-colors hover:bg-[#F5C542] hover:text-[#171717] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/60"
                        >
                            <X size={26} aria-hidden="true" />
                        </button>

                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                prev();
                            }}
                            aria-label="Photo précédente"
                            className="absolute left-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#F5E9D0] transition-colors hover:bg-[#F5C542] hover:text-[#171717] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/60 md:left-6"
                        >
                            <ChevronLeft size={28} aria-hidden="true" />
                        </button>

                        <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
                            <img
                                src={PHOTOS[selected].src}
                                alt={PHOTOS[selected].alt}
                                className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
                            />
                            <figcaption className="mt-3 text-center text-sm text-[#F5E9D0]/75">
                                {PHOTOS[selected].alt} · {selected + 1} / {PHOTOS.length}
                            </figcaption>
                        </figure>

                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                next();
                            }}
                            aria-label="Photo suivante"
                            className="absolute right-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#F5E9D0] transition-colors hover:bg-[#F5C542] hover:text-[#171717] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/60 md:right-6"
                        >
                            <ChevronRight size={28} aria-hidden="true" />
                        </button>
                    </div>
                )}
            </section>
        </>
    );

}
