import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    BookOpen,
    Languages,
    Calculator,
} from "lucide-react";

const primaryStrengths = [
    {
        icon: BookOpen,
        title: "Matières fondamentales",
        text: "Les élèves consolident les bases essentielles en langues, mathématiques, sciences, histoire-géographie et arts.",
        tone: "primary",
    },
    {
        icon: Languages,
        title: "Ouverture au plurilinguisme",
        text: "L’exposition progressive à plusieurs langues aide l’enfant à développer aisance, écoute et confiance.",
        tone: "success",
    },
    {
        icon: Calculator,
        title: "Méthode et rigueur",
        text: "Le primaire est le moment idéal pour installer des habitudes de travail solides et une vraie autonomie.",
        tone: "warm",
    },
];

const dayMoments = [
    {
        time: "08:00",
        title: "Accueil en classe",
        description: "Installation, appel, organisation de la journée et démarrage progressif du travail.",
        tone: "primary",
    },
    {
        time: "08:30",
        title: "Français / Langues",
        description: "Lecture, expression écrite, compréhension et consolidation du vocabulaire.",
        tone: "accent",
    },
    {
        time: "09:30",
        title: "Mathématiques",
        description: "Numération, raisonnement, calcul et résolution de petits problèmes.",
        tone: "warm",
    },
    {
        time: "10:15",
        title: "Pause",
        description: "Moment de détente, respiration et reprise avec plus d’attention.",
        tone: "success",
    },
    {
        time: "10:30",
        title: "Sciences / Découverte",
        description: "Observation, expérimentation, questionnement et curiosité intellectuelle.",
        tone: "accent-soft",
    },
    {
        time: "11:15",
        title: "Arts / Activités dirigées",
        description: "Créativité, expression, travaux pratiques ou activité collective selon le programme.",
        tone: "warm",
    },
    {
        time: "11:45",
        title: "Synthèse de la matinée",
        description: "Rangement, rappel des notions vues et préparation à la suite de la journée.",
        tone: "primary",
    },
];

const primaryGallery = [
    {
        src: "/prim1.png",
        alt: "Classe de primaire",
    },
    {
        src: "/mat1.png",
        alt: "Espace pédagogique maternelle",
    },
    {
        src: "/image-2.png",
        alt: "Vue de l’établissement scolaire",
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

export default function PrimairePage() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % primaryGallery.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <main style={{ backgroundColor: "var(--surface)" }}>
            <section className="relative min-h-[72vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/prim1.png')" }}
                />
                <div className="lycee-hero-overlay absolute inset-0" />

                <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-center px-6 py-20">
                    <div className="max-w-3xl">
                        <span className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-semibold">
                            Cycle primaire
                        </span>

                        <h1 className="hero-title mt-6 text-4xl font-bold leading-tight md:text-6xl">
                            Primaire
                        </h1>

                        <p className="hero-subtitle mt-6 text-lg leading-8 md:text-2xl">
                            Les classes du primaire sont destinées à développer et à consolider
                            l’ensemble des matières fondamentales.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link to="/pre-inscription" className="site-btn site-btn-primary">
                                Pré-inscription
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
                        <div className="relative">
                            <div className="lycee-gallery-frame relative h-[420px] overflow-hidden rounded-[2rem] md:h-[520px]">
                                {primaryGallery.map((image, index) => (
                                    <img
                                        key={image.src}
                                        src={image.src}
                                        alt={image.alt}
                                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out ${currentImage === index ? "opacity-100" : "opacity-0"
                                            }`}
                                        loading={index === 0 ? "eager" : "lazy"}
                                        width="1200"
                                        height="900"
                                    />
                                ))}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
                            </div>

                            <div className="mt-5 flex items-center gap-2">
                                {primaryGallery.map((_, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setCurrentImage(index)}
                                        className={`transition ${currentImage === index
                                                ? "lycee-gallery-dot-active h-3 w-8 rounded-full"
                                                : "lycee-gallery-dot h-3 w-3 rounded-full"
                                            }`}
                                        aria-label={`Afficher l’image ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div>
                            <span className="section-title-eyebrow">Académie Excellence</span>

                            <h2
                                className="mt-3 text-3xl font-bold leading-tight md:text-5xl"
                                style={{ color: "var(--heading)" }}
                            >
                                Une école pour la vie
                            </h2>

                            <div
                                className="mt-6 space-y-5 text-lg leading-8"
                                style={{ color: "var(--text-soft)" }}
                            >
                                <p>
                                    Les classes du primaire sont destinées à développer et à consolider
                                    l’ensemble des matières fondamentales; soit les langues, les
                                    mathématiques, les sciences et technologies, la géographie,
                                    l’histoire, les arts, etc.
                                </p>

                                <p>
                                    Il est essentiel que ces notions soient bien maitrisées puisqu’elles
                                    sont le fondement de toutes connaissances académiques futures.
                                </p>

                                <p>
                                    Académie Excellence propose un cadre d’enseignement dynamique et rigoureux
                                    où la motivation est la clé du succès.
                                </p>

                                <p>
                                    Le primaire est un moment propice pour exposer les élèves au
                                    plurilinguisme. En effet, la maitrise d’une langue seconde, et
                                    tertiaire, est facilitée plus l’exposition est tôt dans le cursus
                                    scolaire.
                                </p>

                                <p>
                                    À l’école Académie Excellence, l’exposition aux langues commence dès les
                                    premières années de scolarité.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {primaryStrengths.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <article key={index} className="site-card p-6">
                                    <div
                                        className={`themed-icon-box inline-flex h-12 w-12 items-center justify-center rounded-2xl ${getToneClass(
                                            item.tone
                                        )}`}
                                    >
                                        <Icon size={22} />
                                    </div>

                                    <h3
                                        className="mt-5 text-xl font-bold"
                                        style={{ color: "var(--heading)" }}
                                    >
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 leading-7" style={{ color: "var(--text-soft)" }}>
                                        {item.text}
                                    </p>
                                </article>
                            );
                        })}
                    </div>

                    <section className="themed-panel themed-panel-warm mt-16 overflow-hidden rounded-[2rem] p-8 md:p-10">
                        <div className="max-w-3xl">
                            <span className="themed-chip themed-chip-primary">Journée type</span>

                            <h3
                                className="mt-4 text-3xl font-bold md:text-4xl"
                                style={{ color: "var(--heading)" }}
                            >
                                À quoi ressemble une matinée en primaire ?
                            </h3>

                            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                Une organisation claire et stimulante pour favoriser concentration,
                                autonomie, apprentissage et progression régulière.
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
            </section>
        </main>
    );
}