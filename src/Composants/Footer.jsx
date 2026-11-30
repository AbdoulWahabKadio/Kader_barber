
import { ArrowUp, Clock, MapPin, MessageCircle, Scissors } from "lucide-react";

/*Icônes de réseaux sociaux */
function InstagramIcon({ size = 21 }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
    );
}

function TikTokIcon({ size = 21 }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.11V2h-3.44v13.67a2.89 2.89 0 0 1-2.89 2.75 2.89 2.89 0 0 1 0-5.78c.3 0 .6.05.88.14V9.27a6.4 6.4 0 0 0-.88-.06 6.33 6.33 0 1 0 6.33 6.33V8.56a8.16 8.16 0 0 0 4.77 1.53V6.65c-.34.04-.67.05-1-.01Z" />
        </svg>
    );
}

const HOURS = [
    { days: "Lundi – Samedi", time: "10h00 – 21h30" },
    { days: "Dimanche", time: "15h00 – 22h00" },
];

const ADDRESS = "Av. Hassan II, Rabat";
const MAPS_URL =
    "https://maps.app.goo.gl/shi4Zbo6aTSSV8aa6?g_st=aw"

// Remplacez les liens par vos vrais comptes
const SOCIALS = [
    { label: "Instagram", href: "https://www.instagram.com/kader_baber?hvrq=MW9lNWtvenQ2dm5lMw==", Icon: InstagramIcon },
    { label: "TikTok", href: "https://vm.tiktok.com/ZS9PoQ3aC4D3R-XOcWv/", Icon: TikTokIcon },
    { label: "WhatsApp", href: "https://wa.me/+212712297181", Icon: MessageCircle },
];

const linkClass =
    "text-[#F5E9D0]/70 transition-colors duration-300 hover:text-[#F5C542] focus:outline-none focus-visible:text-[#F5C542] focus-visible:underline";

export default function Footer() {
    return (
        <footer className="border-t border-[#F5C542]/20 bg-[#171717] text-[#F5E9D0]">
            <div className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
                    {/* Présentation */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <p className="mb-4 flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C542] text-[#171717]">
                                <Scissors size={20} aria-hidden="true" />
                            </span>
                            <span className="text-2xl font-extrabold tracking-wide">
                                KADER<span className="text-[#F5C542]">_BARBER</span>
                            </span>
                        </p>
                        <p className="max-w-sm text-xl ml-6 leading-relaxed text-[#F5E9D0]/70">
                            Beauté.Cosmetique.Soins
                        </p>
                    </div>

                    {/* Adresse et horaires */}
                    <div>
                        <h3 className="mb-5 text-lg md:text-2xl font-bold">Localisation</h3>

                        <a
                            href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-start gap-3 ${linkClass}`}
                        >
                            <MapPin size={20} className="mt-0.5 shrink-0 text-[#F5C542]" aria-hidden="true" />
                            <span>
                                {ADDRESS}
                                <span className="block text-sm underline underline-offset-4">
                                    Voir sur la carte
                                </span>
                            </span>
                        </a>

                        <div className="mt-5 flex items-start gap-3 text-[#F5E9D0]/70">
                            <Clock size={20} className="mt-0.5 shrink-0 text-[#F5C542]" aria-hidden="true" />
                            <dl className="space-y-1 text-sm">
                                {HOURS.map(({ days, time }) => (
                                    <div key={days}>
                                        <dt className="inline">{days} : </dt>
                                        <dd className="inline font-medium text-[#F5E9D0]">{time}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>

                    {/* Réseaux sociaux */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold">Suivez-nous</h3>
                        <ul className="flex items-center gap-3">
                            {SOCIALS.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5E9D0]/20 transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#171717] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50"
                                    >
                                        <Icon size={21} aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-sm text-[#F5E9D0]/60">
                            Restez connectés avec nous.
                        </p>
                    </div>
                </div>

                {/* Bas de page */}
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#F5E9D0]/10 pt-6 text-sm text-[#F5E9D0]/60 sm:flex-row">
                    <p>© {new Date().getFullYear()} Kader_barber. Tous droits réservés.</p>
                    <a href="https://wa.me/+22645674166" className={`flex items-center gap-2 ${linkClass}`}>

                        Fait par Odiak AI Labs
                    </a>
                </div>
            </div>
        </footer>
    );
}
