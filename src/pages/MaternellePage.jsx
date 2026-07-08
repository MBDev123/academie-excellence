import { Link } from "react-router-dom";
import {
    Sparkles,
    Palette,
    Clock3,
    CheckCircle2,
} from "lucide-react";

const teachingItems = [
    "Éveil au langage et enrichissement du vocabulaire",
    "Première découverte des chiffres, formes et couleurs",
    "Activités de motricité fine et globale",
    "Développement de l’autonomie et de la socialisation",
    "Initiation douce au français et à l’expression orale",
];

const craftItems = [
    "Peinture, collage et découpage",
    "Pâte à modeler et manipulation sensorielle",
    "Travaux créatifs selon les saisons et fêtes",
    "Dessins libres et ateliers de couleurs",
    "Petites créations individuelles et collectives",
];

const dayMoments = [
    {
        time: "08:00",
        title: "Accueil",
        description: "Accueil chaleureux, jeux calmes et installation progressive des enfants.",
        tone: "warm",
    },
    {
        time: "08:30",
        title: "Rituels du matin",
        description: "Chansons, date du jour, météo et petit temps d’échange collectif.",
        tone: "primary",
    },
    {
        time: "09:00",
        title: "Ateliers pédagogiques",
        description: "Langage, repérage, couleurs, formes, logique et découverte guidée.",
        tone: "accent",
    },
    {
        time: "10:00",
        title: "Pause / collation",
        description: "Moment de pause, hydratation et reprise en douceur.",
        tone: "success",
    },
    {
        time: "10:30",
        title: "Activités manuelles",
        description: "Peinture, collage, découpage, dessin ou atelier créatif.",
        tone: "accent-soft",
    },
    {
        time: "11:15",
        title: "Jeux / motricité",
        description: "Jeux libres, parcours moteurs et activités d’expression corporelle.",
        tone: "warm",
    },
    {
        time: "11:45",
        title: "Retour au calme",
        description: "Petite histoire, rangement, bilan de la matinée et préparation au départ.",
        tone: "primary",
    },
];

const featureCards = [
    {
        title: "Apprendre en douceur",
        text: "Un environnement bienveillant qui aide l’enfant à découvrir, explorer et gagner en confiance.",
        image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/396a87f478b222a4170f8f6bca9a9ccd5a019713.jpg",
        icon: Sparkles,
        tone: "warm",
    },
    {
        title: "Créer avec ses mains",
        text: "Des activités créatives pour développer l’imagination, la motricité fine et l’expression personnelle.",
        image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/db60f9021a65fc99c86cb0db71749c177ef8ef35.jpg",
        icon: Palette,
        tone: "accent-soft",
    },
    {
        title: "Vivre une journée équilibrée",
        text: "Un rythme rassurant alternant apprentissage, jeux, repos, activités et moments collectifs.",
        image: "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/638d0a55d7dff56901f15b27914f513676aacb2b.jpg",
        icon: Clock3,
        tone: "primary",
    },
];

function getToneClass(tone) {
    const map = {
        primary: "tone-primary",
        accent: "tone-accent",
        success: "tone-success",
        warm: "tone-warm",
        "accent-soft": "tone-accent-soft",
        neutral: "tone-neutral",
    };

    return map[tone] || "tone-primary";
}

export default function MaternellePage() {
    return (
        <main style={{ backgroundColor: "var(--surface)" }}>
            <section className="relative min-h-[72vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/mat1.png')" }}
                />
                <div className="lycee-hero-overlay absolute inset-0" />

                <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-center px-6 py-20">
                    <div className="max-w-3xl">
                        <span className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-semibold">
                            Cycle maternelle
                        </span>

                        <h1 className="hero-title mt-6 text-4xl font-bold leading-tight md:text-6xl">
                            Maternelle
                        </h1>

                        <p className="hero-subtitle mt-6 text-lg leading-8 md:text-2xl">
                            Les classes de maternelle sont destinées à développer la personnalité
                            de l’enfant et le préparer à sa future scolarité.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link to="/pre-inscription" className="site-btn site-btn-primary">
                                Pré-inscription
                            </Link>

                            <Link to="/contact" className="hero-btn-outline rounded-full px-6 py-3 font-semibold transition">
                                Nous contacter
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="-mt-12 relative z-10 pb-8">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid gap-6 md:grid-cols-3">
                        {featureCards.map((card, index) => {
                            const Icon = card.icon;

                            return (
                                <article key={index} className="levels-card group">
                                    <div className="relative h-56 overflow-hidden">
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            loading="lazy"
                                            width="1000"
                                            height="646"
                                        />
                                        <div className="levels-card-overlay absolute inset-0" />

                                        <div
                                            className={`absolute left-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl themed-icon-box ${getToneClass(
                                                card.tone
                                            )}`}
                                        >
                                            <Icon size={22} strokeWidth={2.2} />
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h2 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            {card.title}
                                        </h2>
                                        <p className="mt-4 leading-7" style={{ color: "var(--text-soft)" }}>
                                            {card.text}
                                        </p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-12 max-w-3xl">
                        <span className="section-title-eyebrow">Parcours en maternelle</span>
                        <h2
                            className="mt-3 text-3xl font-bold md:text-4xl"
                            style={{ color: "var(--heading)" }}
                        >
                            Une approche complète pour apprendre, créer et grandir
                        </h2>
                        <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                            La maternelle combine apprentissages fondamentaux, activités créatives
                            et organisation de journée adaptée au rythme de l’enfant.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <article className="site-card overflow-hidden">
                            <div className="grid items-stretch lg:grid-cols-[0.95fr_1.25fr]">
                                <div className="relative min-h-[280px]">
                                    <img
                                        src="https://pplx-res.cloudinary.com/image/upload/pplx_search_images/0d61818d3c08957f63ea1e3d284914698ce5ea18.jpg"
                                        alt="Enfants en situation d’apprentissage en maternelle"
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                        width="1200"
                                        height="630"
                                    />
                                </div>

                                <div className="p-8 md:p-10">
                                    <div className="flex items-center gap-3">
                                        <div className="themed-icon-box tone-primary inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                            <Sparkles size={22} />
                                        </div>
                                        <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            Enseignements suivis
                                        </h3>
                                    </div>

                                    <p className="mt-4 leading-7" style={{ color: "var(--text-soft)" }}>
                                        Les apprentissages en maternelle sont pensés pour développer les bases
                                        essentielles de l’enfant dans un cadre bienveillant, stimulant et
                                        progressif.
                                    </p>

                                    <ul className="mt-6 space-y-4">
                                        {teachingItems.map((item, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <CheckCircle2
                                                    size={20}
                                                    className="mt-1 shrink-0"
                                                    style={{ color: "var(--primary)" }}
                                                />
                                                <span className="leading-7" style={{ color: "var(--text)" }}>
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </article>

                        <article className="site-card overflow-hidden">
                            <div className="grid items-stretch lg:grid-cols-[0.95fr_1.25fr]">
                                <div className="relative min-h-[280px]">
                                    <img
                                        src="https://pplx-res.cloudinary.com/image/upload/pplx_search_images/db60f9021a65fc99c86cb0db71749c177ef8ef35.jpg"
                                        alt="Activités manuelles et créatives en maternelle"
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                        width="800"
                                        height="533"
                                    />
                                </div>

                                <div className="p-8 md:p-10">
                                    <div className="flex items-center gap-3">
                                        <div className="themed-icon-box tone-accent-soft inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                            <Palette size={22} />
                                        </div>
                                        <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            Activités manuelles proposées
                                        </h3>
                                    </div>

                                    <p className="mt-4 leading-7" style={{ color: "var(--text-soft)" }}>
                                        Les activités créatives permettent à l’enfant d’exprimer son imagination,
                                        de développer sa motricité fine et de découvrir le plaisir de créer.
                                    </p>

                                    <ul className="mt-6 space-y-4">
                                        {craftItems.map((item, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <CheckCircle2
                                                    size={20}
                                                    className="mt-1 shrink-0"
                                                    style={{ color: "var(--accent)" }}
                                                />
                                                <span className="leading-7" style={{ color: "var(--text)" }}>
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </article>

                        <section className="themed-panel themed-panel-primary mt-16 overflow-hidden rounded-[2rem] p-8 md:p-10">
                            <div className="max-w-3xl">
                                <span className="themed-chip themed-chip-primary">Journée type</span>

                                <h3
                                    className="mt-4 text-3xl font-bold md:text-4xl"
                                    style={{ color: "var(--heading)" }}
                                >
                                    À quoi ressemble une matinée en maternelle ?
                                </h3>

                                <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                    Une organisation rassurante, joyeuse et équilibrée pour alterner
                                    apprentissage, créativité, mouvement et temps calmes.
                                </p>
                            </div>

                            <div className="mt-10 overflow-x-auto pb-4">
                                <div className="flex min-w-max items-start gap-4">
                                    {dayMoments.map((moment, index) => (
                                        <div key={index} className="flex items-center gap-4">
                                            <article
                                                className={`timeline-card ${getToneClass(moment.tone)} w-[260px] shrink-0 rounded-3xl p-5`}
                                            >
                                                <div className="timeline-time inline-flex rounded-full px-4 py-2 text-sm font-bold">
                                                    {moment.time}
                                                </div>

                                                <h4 className="mt-4 text-xl font-bold" style={{ color: "var(--heading)" }}>
                                                    {moment.title}
                                                </h4>

                                                <p className="mt-3 leading-7" style={{ color: "var(--text-soft)" }}>
                                                    {moment.description}
                                                </p>
                                            </article>

                                            {index !== dayMoments.length - 1 && (
                                                <div className="timeline-connector hidden h-1 w-10 rounded-full md:block" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </section>
        </main>
    );
}