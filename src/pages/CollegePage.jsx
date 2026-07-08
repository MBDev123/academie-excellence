import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Lightbulb,
    Languages,
    MonitorSmartphone,
    CheckCircle2,
} from "lucide-react";

const collegeGallery = [
    {
        src: "/prim1.png",
        alt: "Salle de classe de l’établissement",
    },
    {
        src: "/mat1.png",
        alt: "Espace pédagogique",
    },
    {
        src: "/image-2.png",
        alt: "Vue de l’établissement scolaire",
    },
];

const collegeStrengths = [
    {
        icon: Lightbulb,
        title: "Créativité et expression",
        text: "Les élèves développent leur sens artistique, leur confiance et leur capacité à s’exprimer à travers plusieurs disciplines.",
        tone: "accent",
    },
    {
        icon: Languages,
        title: "Environnement multilingue",
        text: "Le collège consolide la maîtrise du français et de l’anglais tout en ouvrant les élèves à d’autres langues vivantes.",
        tone: "primary",
    },
    {
        icon: MonitorSmartphone,
        title: "Compétences d’avenir",
        text: "Programmation STEM, logique, technologie et initiation à l’intelligence artificielle enrichissent le parcours scolaire.",
        tone: "success",
    },
];

const collegeProgram = [
    "Développer leur créativité et leur expression artistique (arts plastiques et théâtre).",
    "S’exprimer dans un environnement multilingue et consolider leur maîtrise des langues (anglais et français), à l’oral et à l’écrit.",
    "S’ouvrir à l’international avec les cours d’espagnol – langue vivante internationale.",
    "Maintenir un mode de vie sain grâce aux activités, sorties et cours d’éducation physique et sportive.",
    "Préparer les métiers de demain avec la programmation STEM et l’initiation à l’intelligence artificielle.",
    "Résoudre des problèmes complexes dans différents domaines scientifiques et technologiques.",
    "Développer leurs capacités de raisonnement et d’abstraction.",
    "Développer leur sens de l’organisation et des priorités.",
    "Expérimenter de nouvelles méthodes de travail et mener à terme des projets.",
    "Acquérir une expérience pratique et se préparer à l’avenir professionnel grâce aux stages en entreprise.",
    "Poursuivre leur formation avec des programmes canadiens pour les matières de langue (français et anglais).",
];

const dayMoments = [
    {
        time: "08:00",
        title: "Accueil et organisation",
        description: "Installation, point sur les objectifs de la journée et mise en route du travail.",
        tone: "primary",
    },
    {
        time: "08:30",
        title: "Langues et communication",
        description: "Français, anglais ou espagnol avec un accent mis sur l’expression orale et écrite.",
        tone: "accent",
    },
    {
        time: "09:30",
        title: "Mathématiques et logique",
        description: "Raisonnement, abstraction, résolution de problèmes et développement des méthodes.",
        tone: "warm",
    },
    {
        time: "10:15",
        title: "Pause",
        description: "Temps de respiration et de recentrage avant la suite de la matinée.",
        tone: "success",
    },
    {
        time: "10:30",
        title: "Sciences et technologie",
        description: "Manipulation, exploration, expérimentation et ouverture aux outils de demain.",
        tone: "accent-soft",
    },
    {
        time: "11:15",
        title: "Projet / activité transversale",
        description: "Travail collaboratif, expression artistique, projet STEM ou activité encadrée.",
        tone: "warm",
    },
    {
        time: "11:50",
        title: "Synthèse et autonomie",
        description: "Bilan, organisation personnelle, priorités et préparation de la suite du travail.",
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

export default function CollegePage() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % collegeGallery.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <main style={{ backgroundColor: "var(--surface)" }}>
            <section className="relative min-h-[72vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/col1.png')" }}
                />
                <div className="lycee-hero-overlay absolute inset-0" />

                <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-center px-6 py-20">
                    <div className="max-w-3xl">
                        <span className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-semibold">
                            Cycle collège
                        </span>

                        <h1 className="hero-title mt-6 text-4xl font-bold leading-tight md:text-6xl">
                            Collège
                        </h1>

                        <p className="hero-subtitle mt-6 text-lg leading-8 md:text-2xl">
                            Le collège accompagne les élèves dans le développement de leurs
                            compétences, de leur autonomie et de leur ouverture sur le monde.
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
                                {collegeGallery.map((image, index) => (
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
                                {collegeGallery.map((_, index) => (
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
                                    Le programme collégial à Académie Excellence est conçu pour
                                    permettre aux élèves de développer les compétences clés dont ils
                                    ont besoin pour réussir dans la vie, notamment des compétences en
                                    résolution de problèmes, en communication et en collaboration.
                                </p>

                                <p>
                                    Le programme collégial est basé sur l’acquisition de compétences
                                    plutôt que sur la simple mémorisation de connaissances. Nous
                                    encourageons les élèves à apprendre en manipulant, en explorant
                                    et en expérimentant, afin qu’ils puissent développer leur curiosité
                                    naturelle et leur capacité à apprendre de manière autonome.
                                </p>

                                <p>
                                    Soucieux des élèves dans leur globalité, le programme est agrémenté
                                    de plusieurs cours, sorties et projets afin de faire de leur passage
                                    au collège une expérience enrichissante et mémorable.
                                </p>

                                <p>
                                    Nous vous invitons à découvrir notre programme et à rejoindre notre
                                    communauté d’apprentissage passionnée et engagée.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {collegeStrengths.map((item, index) => {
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

                    <section className="themed-panel themed-panel-primary mt-16 rounded-[2rem] p-8 md:p-10">
                        <div className="max-w-3xl">
                            <span className="themed-chip themed-chip-primary">Programme collège</span>

                            <h3
                                className="mt-4 text-3xl font-bold md:text-4xl"
                                style={{ color: "var(--heading)" }}
                            >
                                Un parcours riche, structuré et tourné vers l’avenir
                            </h3>

                            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                Durant leur collège, les élèves développent des compétences
                                académiques solides, une plus grande autonomie et une ouverture
                                concrète vers les enjeux du monde contemporain.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-4 md:grid-cols-2">
                            {collegeProgram.map((item, index) => (
                                <article key={index} className="site-card p-5">
                                    <div className="flex items-start gap-3">
                                        <div className="themed-check-icon tone-primary mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                                            <CheckCircle2 size={18} />
                                        </div>
                                        <p className="leading-7" style={{ color: "var(--text)" }}>
                                            {item}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="themed-panel themed-panel-warm mt-16 overflow-hidden rounded-[2rem] p-8 md:p-10">
                        <div className="max-w-3xl">
                            <span className="themed-chip themed-chip-primary">Journée type</span>

                            <h3
                                className="mt-4 text-3xl font-bold md:text-4xl"
                                style={{ color: "var(--heading)" }}
                            >
                                À quoi ressemble une matinée au collège ?
                            </h3>

                            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                Une matinée plus structurée, stimulante et progressive, conçue
                                pour développer méthode, autonomie et réflexion.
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