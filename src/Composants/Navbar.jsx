
import { useEffect, useState } from "react";
import { CalendarDays, Menu, Scissors, X } from "lucide-react";

// Liens du menu : adaptez-les aux sections réelles de votre page
const LINKS = [
    { href: "#accueil", label: "Accueil" },
    { href: "#services", label: "Services" },
    { href: "#galerie", label: "Galerie" },
];

export default function Nav() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Ombre et fond plus marqué dès que la page défile
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Fermer le menu mobile avec la touche Échap
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const close = () => setOpen(false);

    return (
        <header
            className={`sticky top-0 z-50 w-full border-b border-[#F5C542]/20 backdrop-blur transition-all duration-300 ${scrolled ? "bg-[#171717]/95 shadow-lg shadow-black/30" : "bg-[#171717]/80"
                }`}
        >
            <nav
                aria-label="Navigation principale"
                className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10"
            >

                <a href="#accueil" onClick={close} className="flex items-center gap-2 md:gap-3">
                    <span className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-[#F5C542] text-[#171717]">
                        <Scissors className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                    </span>

                    <span className="text-base md:text-2xl font-extrabold tracking-wide">
                        <span className="text-[#F5E9D0]">KADER</span>
                        <span className="text-[#F5C542]">_BARBER</span>
                    </span>
                </a>


                {/* Menu desktop */}
                <div className="hidden items-center gap-9 md:flex">
                    <ul className="flex items-center gap-9">
                        {LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className="relative py-2 font-medium text-[#F5E9D0] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#F5C542] after:transition-transform after:duration-300 hover:text-[#F5C542] hover:after:scale-x-100 focus:outline-none focus-visible:text-[#F5C542] focus-visible:after:scale-x-100"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="#reserver"
                        className="flex items-center gap-2 rounded-lg bg-[#F5C542] px-5 py-3 font-bold text-[#171717] transition-all duration-300 hover:bg-[#ffe080] hover:shadow-[0_0_18px_rgba(245,197,66,0.4)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50"
                    >
                        <CalendarDays className="h-5 w-5" aria-hidden="true" />
                        Réserver
                    </a>
                </div>

                {/* Bouton hamburger (mobile) */}
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                    aria-expanded={open}
                    aria-controls="menu-mobile"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5C542]/30 text-[#F5E9D0] transition-colors hover:border-[#F5C542] hover:text-[#F5C542] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/50 md:hidden"
                >
                    {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
                </button>
            </nav>

            {/* Menu mobile déroulant */}
            <div
                id="menu-mobile"
                className={`grid transition-[grid-template-rows,visibility] duration-300 md:hidden ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                    }`}
            >
                <div className="overflow-hidden">
                    <ul className="flex flex-col gap-1 border-t border-[#F5C542]/20 px-5 py-4">
                        {LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    onClick={close}
                                    className="flex min-h-12 items-center rounded-lg px-3 text-lg font-medium text-[#F5E9D0] transition-colors hover:bg-white/5 hover:text-[#F5C542]"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                        <li className="pt-3">
                            <a
                                href="#reserver"
                                onClick={close}
                                className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F5C542] font-bold text-[#171717] transition-colors hover:bg-[#ffe080]"
                            >
                                <CalendarDays className="h-5 w-5" aria-hidden="true" />
                                Réserver
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
}
