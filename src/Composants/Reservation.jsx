import { useMemo, useState } from "react";
import { CheckCircle2, ClipboardList, Clock, MessageCircle } from "lucide-react";


const WHATSAPP_NUMBER = "212712297181";
const SALON_NAME = "Kader Barber";

// Les noms doivent correspondre à ceux de la section Services
const SERVICES = [
    "Coupe homme",
    "Dégradé",
    "Taille de barbe",
    "Coupe + barbe",
    "Coloration",
    "Soin du visage",
    "Je ne sais pas encore",
];

// Horaires en minutes depuis minuit : [ouverture, fermeture]
const HOURS = {
    week: [10 * 60, 21 * 60 + 30], // lundi – samedi : 10h00 – 21h30
    sunday: [15 * 60, 22 * 60], // dimanche : 15h00 – 22h00
};
const SLOT_STEP = 30; // un créneau toutes les 30 minutes

/* ---------- Fonctions utiles ---------- */
const pad = (n) => String(n).padStart(2, "0");

const todayString = () => {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const formatTime = (minutes) => `${pad(Math.floor(minutes / 60))}h${pad(minutes % 60)}`;

// Créneaux disponibles pour une date donnée (YYYY-MM-DD)
function slotsFor(dateStr) {
    if (!dateStr) return [];
    const day = new Date(dateStr + "T00:00").getDay(); // 0 = dimanche
    const [open, close] = day === 0 ? HOURS.sunday : HOURS.week;

    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const isToday = dateStr === todayString();

    const slots = [];
    for (let t = open; t <= close - SLOT_STEP; t += SLOT_STEP) {
        if (!isToday || t > nowMinutes) slots.push(formatTime(t));
    }
    return slots;
}

function buildMessage({ name, service, date, time, note }) {
    const dateLabel = new Date(date + "T00:00").toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
    return [
        `Bonjour ${SALON_NAME}, je souhaite réserver :`,
        "",
        `• Nom : ${name.trim()}`,
        `• Service : ${service}`,
        `• Date : ${dateLabel}`,
        `• Heure : ${time}`,
        note.trim() ? `• Précisions : ${note.trim()}` : null,
        "",
        "Merci de me confirmer la disponibilité.",
    ]
        .filter((line) => line !== null)
        .join("\n");
}

const inputClass =
    "min-h-12 w-full rounded-lg border bg-white px-4 text-base text-[#171717] placeholder:text-[#171717]/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/60 disabled:bg-stone-100 disabled:text-[#171717]/50";

function Field({ id, label, error, hint, children }) {
    return (
        <div>
            <label htmlFor={id} className="mb-2 block font-semibold">
                {label}
            </label>
            {children}
            {hint && !error && <p className="mt-1.5 text-sm text-[#171717]/60">{hint}</p>}
            {error && (
                <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#B42318]">
                    {error}
                </p>
            )}
        </div>
    );
}

export default function Reservation() {
    const [form, setForm] = useState({ name: "", service: "", date: "", time: "", note: "" });
    const [submitted, setSubmitted] = useState(false);
    const [waUrl, setWaUrl] = useState("");

    const slots = useMemo(() => slotsFor(form.date), [form.date]);

    const errors = {};
    if (!form.name.trim()) errors.name = "Indiquez votre nom.";
    if (!form.service) errors.service = "Choisissez un service.";
    if (!form.date) errors.date = "Choisissez une date.";
    else if (form.date < todayString()) errors.date = "Cette date est passée.";
    if (form.date && !errors.date && !form.time) {
        errors.time = slots.length ? "Choisissez une heure." : "Plus de créneau ce jour-là, choisissez une autre date.";
    }
    if (!form.date) errors.time = "Choisissez d'abord une date.";

    const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

    // Si on change de date, l'heure choisie n'est peut-être plus valable
    const setDate = (e) => setForm((f) => ({ ...f, date: e.target.value, time: "" }));

    const err = (field) => (submitted ? errors[field] : undefined);
    const aria = (field) => ({
        "aria-invalid": err(field) ? true : undefined,
        "aria-describedby": err(field) ? `${field}-error` : undefined,
    });
    const border = (field) => (err(field) ? "border-[#B42318]" : "border-[#171717]/20");

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        if (Object.keys(errors).length > 0) return;

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(form))}`;
        setWaUrl(url);

        // Ouvre WhatsApp ; si le navigateur bloque la fenêtre, on y va dans l'onglet actuel
        const win = window.open(url, "_blank", "noopener,noreferrer");
        if (!win) window.location.href = url;
    };

    return (
        <section
            id="reserver"
            className="scroll-mt-20 bg-[#F5E9D0] px-5 py-16 text-[#171717] md:px-10 md:py-24"
        >
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5 lg:gap-16">
                {/* Texte explicatif */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                        Réservez votre place
                    </h2>
                    <ul className="mt-8 space-y-5">
                        <li className="flex gap-4">
                            <ClipboardList className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                            <span>Choisissez votre service, la date et l'heure.</span>
                        </li>
                        <li className="flex gap-4">
                            <MessageCircle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                            <span>WhatsApp s'ouvre avec votre message déjà rédigé : il ne reste qu'à l'envoyer.</span>
                        </li>
                        <li className="flex gap-4">
                            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                            <span>Nous vous répondons pour confirmer votre rendez-vous.</span>
                        </li>
                    </ul>

                    <div className="mt-8 flex items-start gap-4 border-t border-[#171717]/15 pt-6 text-sm text-[#171717]/75">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <p>
                            Lundi – Samedi : 10h00 – 21h30
                            <br />
                            Dimanche : 15h00 – 22h00
                        </p>
                    </div>
                </div>

                {/* Formulaire */}
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 rounded-2xl border border-[#171717]/10 bg-white/60 p-6 shadow-xl shadow-black/5 md:p-9 lg:col-span-3"
                >
                    <Field id="name" label="Votre nom" error={err("name")}>
                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            maxLength={60}
                            placeholder="Ex. Youssef"
                            value={form.name}
                            onChange={set("name")}
                            className={`${inputClass} ${border("name")}`}
                            {...aria("name")}
                        />
                    </Field>

                    <Field id="service" label="Service souhaité" error={err("service")}>
                        <select
                            id="service"
                            value={form.service}
                            onChange={set("service")}
                            className={`${inputClass} ${border("service")}`}
                            {...aria("service")}
                        >
                            <option value="">Choisir un service</option>
                            {SERVICES.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field id="date" label="Date" error={err("date")}>
                            <input
                                id="date"
                                type="date"
                                min={todayString()}
                                value={form.date}
                                onChange={setDate}
                                className={`${inputClass} ${border("date")}`}
                                {...aria("date")}
                            />
                        </Field>

                        <Field id="time" label="Heure" error={err("time")}>
                            <select
                                id="time"
                                value={form.time}
                                onChange={set("time")}
                                disabled={!form.date || slots.length === 0}
                                className={`${inputClass} ${border("time")}`}
                                {...aria("time")}
                            >
                                <option value="">
                                    {!form.date ? "Choisissez une date" : slots.length ? "Choisir une heure" : "Aucun créneau"}
                                </option>
                                {slots.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </Field>
                    </div>

                    <Field id="note" label="Précisions (facultatif)" hint="Ex. style souhaité, longueur, allergie…">
                        <textarea
                            id="note"
                            rows={3}
                            maxLength={300}
                            value={form.note}
                            onChange={set("note")}
                            className={`${inputClass} ${border("note")} py-3`}
                        />
                    </Field>

                    <button
                        type="submit"
                        className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#171717] px-6 text-lg font-bold text-[#F5C542] transition-colors duration-300 hover:bg-black focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C542]/60"
                    >
                        <MessageCircle size={22} aria-hidden="true" />
                        Réserver sur WhatsApp
                    </button>

                    {/* Confirmation après envoi */}
                    {waUrl && (
                        <p role="status" className="rounded-lg bg-[#171717]/5 p-4 text-sm">
                            Votre message est prêt. Si WhatsApp ne s'est pas ouvert,{" "}
                            <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold underline underline-offset-4"
                            >
                                cliquez ici
                            </a>
                            .
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
