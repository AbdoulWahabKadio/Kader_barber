import { useState } from "react";
import { Pause, Play, Quote, Star } from "lucide-react";

/* ---------- Avis clients : textes d'exemple, À REMPLACER par de vrais avis ---------- */
const AVIS = [
    { name: "Abdoul Wahab", service: "Dégradé", text: "Coupe impeccable, le dégradé est net et précis. Je reviens tous les mois." },
    { name: "Amine", service: "Coupe + barbe", text: "Accueil agréable et vrai savoir-faire. Ma barbe n'a jamais été aussi bien dessinée." },
    { name: "Hamza", service: "Taille de barbe", text: "Un salon propre, une bonne ambiance et un résultat à la hauteur. Je recommande." },
    { name: "Mehdi", service: "Coupe homme", text: "On prend le temps de m'écouter avant de couper. Exactement le style que je voulais." },
    { name: "Omar", service: "Coloration", text: "Couleur naturelle et finitions soignées. Très satisfait du travail." },
    { name: "Reda", service: "Soin du visage", text: "Un vrai moment de détente. Je ressors avec une peau nette et reposée." },
    { name: "Ayoub", service: "Dégradé", text: "Rapide, professionnel et toujours à l'heure. Mon barbier attitré maintenant." },
    { name: "Karim", service: "Coupe + barbe", text: "Le meilleur rapport qualité-prix du quartier, et un résultat toujours soigné." },
];

// Deux rangées : on répartit les avis entre elles
const ROW_1 = AVIS.filter((_, i) => i % 2 === 0);
const ROW_2 = AVIS.filter((_, i) => i % 2 === 1);

function Stars() {
    return (
        <div className="flex gap-0.5" role="img" aria-label="5 étoiles sur 5">
            {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} className="fill-[#F5C542] text-[#F5C542]" aria-hidden="true" />
            ))}
        </div>
    );
}

function Card({ name, service, text }) {
    return (
        <figure className="relative flex h-full w-[280px] flex-col rounded-2xl border border-[#F5E9D0]/10 bg-[#232323] p-6 sm:w-[340px]">
            <Quote size={28} className="absolute top-5 right-5 text-[#F5C542]/25" aria-hidden="true" />
            <Stars />
            <blockquote className="mt-4 flex-1 leading-relaxed text-[#F5E9D0]/85">« {text} »</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
                <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C542] font-bold text-[#171717]"
                >
                    {name[0]}
                </span>
                <span>
                    <span className="block font-semibold">{name}</span>
                    <span className="block text-sm text-[#F5E9D0]/60">{service}</span>
                </span>
            </figcaption>
        </figure>
    );
}

// Une rangée qui défile sans fin : la liste est dupliquée pour que la boucle soit continue
function MarqueeRow({ items, reverse = false, seconds = 50 }) {
    return (
        <div
            className="avis-marquee"
            style={{
                maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            }}
        >
            <ul
                className={`avis-track flex w-max ${reverse ? "avis-reverse" : ""}`}
                style={{ animationDuration: `${seconds}s` }}
            >
                {[...items, ...items].map((a, i) => (
                    <li
                        key={`${a.name}-${i}`}
                        className="shrink-0 pr-4"
                        // La seconde copie sert seulement à la boucle visuelle
                        aria-hidden={i >= items.length ? "true" : undefined}
                    >
                        <Card {...a} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Avis() {
    const [paused, setPaused] = useState(false);

    return (
        <section
            id="avis"
            className={`scroll-mt-20 bg-[#171717] py-16 text-[#F5E9D0] md:py-24 ${paused ? "avis-paused" : ""}`}
        >
            {/* Animation : définie ici pour que le composant reste indépendant */}
            <style>{`
                @keyframes avis-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
                .avis-track { animation: avis-scroll 50s linear infinite; }
                .avis-reverse { animation-direction: reverse; }
                .avis-marquee:hover .avis-track,
                .avis-marquee:focus-within .avis-track,
                .avis-paused .avis-track { animation-play-state: paused; }
                @media (prefers-reduced-motion: reduce) {
                    .avis-track { animation: none; }
                    .avis-marquee { overflow-x: auto; }
                }
            `}</style>

            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                        Ce que disent nos <span className="text-[#F5C542]">clients</span>
                    </h2>
                    <p className="mt-4 text-lg text-[#F5E9D0]/70">
                        La confiance de nos clients est notre meilleure carte de visite.
                    </p>
                </div>
            </div>

            <div className="mt-12 space-y-4 overflow-hidden">
                <MarqueeRow items={ROW_1} seconds={50} />
                <MarqueeRow items={ROW_2} seconds={58} reverse />
            </div>

            {/* Bouton pause (accessibilité : une animation continue doit pouvoir s'arrêter) */}
            <div className="mt-8 text-center">
                <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#F5E9D0]/30 px-5 text-sm font-medium text-[#F5E9D0] transition-colors hover:border-[#F5C542] hover:text-[#F5C542] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50"
                >
                    {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                    {paused ? "Reprendre le défilement" : "Mettre en pause"}
                </button>
            </div>
        </section>
    );
}
