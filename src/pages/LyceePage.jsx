import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    GraduationCap,
    Languages,
    BriefcaseBusiness,
    MonitorSmartphone,
    Dumbbell,
    Library,
    CheckCircle2,
} from "lucide-react";

const lyceeGallery = [
    {
        src: "/prim1.png",
        alt: "Salle de classe du lycée",
    },
    {
        src: "/image-2.png",
        alt: "Vue de l’établissement",
    },
    {
        src: "/mat1.png",
        alt: "Espace pédagogique de l’établissement",
    },
];

const lyceeStrengths = [
    {
        icon: GraduationCap,
        title: "Préparation aux études supérieures",
        text: "Le lycée développe la réflexion, la méthode et la production intellectuelle afin de préparer l’élève aux études supérieures.",
        tone: "primary",
    },
    {
        icon: Languages,
        title: "Excellence linguistique",
        text: "Les lycéens perfectionnent leur maîtrise des langues étrangères et renforcent leurs capacités de communication.",
        tone: "accent",
    },
    {
        icon: BriefcaseBusiness,
        title: "Orientation et avenir professionnel",
        text: "Le parcours aide chaque élève à préciser son orientation, construire son projet et mieux comprendre le monde professionnel.",
        tone: "success",
    },
];

const activities = [
    "Spécialisation dans la pratique des arts selon le choix de l’élève.",
    "Sorties culturelles et voyages organisés pour enrichir la culture générale.",
    "Compétitions sportives en natation, sports d’équipe, gymnastique et athlétisme.",
    "Ateliers de technologie et de robotique pour développer les compétences techniques.",
    "Initiation à la vie associative et développement du sens du collectif.",
    "Éveil spirituel et développement personnel dans un cadre de valeurs et de responsabilité.",
];

const pedagogyPoints = [
    "Pédagogie alternative basée sur le programme du ministère de l’éducation Algérien.",
    "Perfectionnement de l’apprentissage des langues étrangères.",
    "Initiation à l’économie dès la seconde.",
    "Mises en condition régulières pour les examens et devoirs.",
    "Cours de communication et accompagnement des projets personnels.",
    "Séances de coaching pour mieux préparer les examens et surmonter les difficultés.",
    "Ouverture au monde de l’entreprise et préparation aux concours d’entrée des écoles supérieures.",
];

const equipmentItems = [
    "Gymnase couvert",
    "Laboratoires de sciences et technologie",
    "Salle d’informatique",
    "Salle de conférence",
    "Salle d’arts",
    "Bibliothèque et centre de documentation",
    "Amphithéâtre en plein air",
    "Salle de théâtre",
    "Piscine couverte chauffée",
    "Terrain omnisports",
    "Aire de détente",
    "Réfectoire équipé",
    "Tableaux interactifs",
    "Équipement de vidéo surveillance",
];

const dayMoments = [
    {
        time: "08:00",
        title: "Accueil et planification",
        description: "Organisation de la journée, mise en route et cadrage des objectifs de travail.",
        tone: "primary",
    },
    {
        time: "08:30",
        title: "Cours fondamentaux",
        description: "Langues, sciences, mathématiques ou matières de spécialité selon le niveau.",
        tone: "accent",
    },
    {
        time: "09:30",
        title: "Analyse et production",
        description: "Travaux dirigés, expression écrite, raisonnement et approfondissement des notions.",
        tone: "warm",
    },
    {
        time: "10:15",
        title: "Pause",
        description: "Moment de respiration pour mieux reprendre avec concentration et régularité.",
        tone: "success",
    },
    {
        time: "10:30",
        title: "Spécialisation / projet",
        description: "Travail de spécialité, atelier, pratique artistique, technologie ou préparation d’examen.",
        tone: "accent-soft",
    },
    {
        time: "11:20",
        title: "Orientation et ouverture",
        description: "Coaching, projet d’avenir, méthodologie, communication ou activité transversale.",
        tone: "warm",
    },
    {
        time: "12:00",
        title: "Synthèse",
        description: "Bilan de la séance, organisation du travail personnel et préparation de la suite.",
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

export default function LyceePage() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % lyceeGallery.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <main style={{ backgroundColor: "var(--surface)" }}>
            <section className="relative min-h-[72vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/lyc1.png')" }}
                />
                <div className="lycee-hero-overlay absolute inset-0" />

                <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-center px-6 py-20">
                    <div className="max-w-4xl">
                        <span className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-semibold">
                            Cycle lycée
                        </span>

                        <h1 className="hero-title mt-6 text-4xl font-bold leading-tight md:text-6xl">
                            Lycée
                        </h1>

                        <p className="hero-subtitle mt-6 text-lg leading-8 md:text-2xl">
                            Le lycée prépare l’élève à l’orientation, au Baccalauréat, aux études
                            supérieures et à une vie de citoyen éclairé et responsable.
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
                                {lyceeGallery.map((image, index) => (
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
                                {lyceeGallery.map((_, index) => (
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
                                Une formation tournée vers l’avenir
                            </h2>

                            <div
                                className="mt-6 space-y-5 text-lg leading-8"
                                style={{ color: "var(--text-soft)" }}
                            >
                                <p>
                                    Le lycée correspond aux trois dernières années de l’enseignement
                                    secondaire. La première année du lycée, ou tronc commun, est une
                                    classe de détermination où l’élève affine progressivement son
                                    orientation.
                                </p>

                                <p>
                                    Encadré par des conseillers d’orientation, il choisira sa section
                                    en classe de première, puis terminera son parcours par l’examen du
                                    Baccalauréat, diplôme qui lui permettra de poursuivre des études
                                    supérieures.
                                </p>

                                <p>
                                    Les lycéens perfectionnent leur apprentissage des langues
                                    étrangères, enrichissent leur culture générale à travers des
                                    activités artistiques et des voyages organisés, et développent leur
                                    sens des responsabilités et de l’engagement.
                                </p>

                                <p>
                                    L’objectif du cycle du lycée est d’encourager la réflexion, la
                                    production intellectuelle, l’autonomie et la préparation à la vie
                                    active comme aux études supérieures.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {lyceeStrengths.map((item, index) => {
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
                            <span className="themed-chip themed-chip-primary">Objectif</span>

                            <h3
                                className="mt-4 text-3xl font-bold md:text-4xl"
                                style={{ color: "var(--heading)" }}
                            >
                                Préparer l’élève à l’excellence académique et à la vie active
                            </h3>

                            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                Le cycle du lycée encourage la réflexion, la production intellectuelle,
                                la maîtrise des langues, l’ouverture culturelle et la construction d’un
                                véritable projet d’avenir.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-4 md:grid-cols-2">
                            {[
                                "Parfaire l’excellence linguistique et perfectionner la maîtrise des langues étrangères.",
                                "Enrichir la culture générale nécessaire à la poursuite d’études supérieures.",
                                "Se spécialiser dans la discipline artistique de son choix.",
                                "Optimiser les connaissances liées à l’outil numérique.",
                                "Préparer un cursus de formation et d’orientation professionnelle.",
                            ].map((item, index) => (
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

                    <section className="mt-16 grid gap-8 lg:grid-cols-2">
                        <article className="themed-panel themed-panel-warm rounded-[2rem] p-8 md:p-10">
                            <div className="max-w-2xl">
                                <span className="themed-chip themed-chip-warm">Activités</span>

                                <h3 className="mt-4 text-3xl font-bold" style={{ color: "var(--heading)" }}>
                                    Un parcours riche en découvertes
                                </h3>
                            </div>

                            <div className="mt-8 space-y-4">
                                {activities.map((item, index) => (
                                    <div key={index} className="site-card p-5">
                                        <div className="flex items-start gap-3">
                                            <div className="themed-check-icon tone-warm mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                                                <Dumbbell size={18} />
                                            </div>
                                            <p className="leading-7" style={{ color: "var(--text)" }}>
                                                {item}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </article>

                        <article className="themed-panel themed-panel-success rounded-[2rem] p-8 md:p-10">
                            <div className="max-w-2xl">
                                <span className="themed-chip themed-chip-success">Pédagogie</span>

                                <h3 className="mt-4 text-3xl font-bold" style={{ color: "var(--heading)" }}>
                                    Une approche exigeante et personnalisée
                                </h3>
                            </div>

                            <div className="mt-8 space-y-4">
                                {pedagogyPoints.map((item, index) => (
                                    <div key={index} className="site-card p-5">
                                        <div className="flex items-start gap-3">
                                            <div className="themed-check-icon tone-success mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                                                <MonitorSmartphone size={18} />
                                            </div>
                                            <p className="leading-7" style={{ color: "var(--text)" }}>
                                                {item}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </article>
                    </section>

                    <section className="themed-panel themed-panel-neutral mt-16 rounded-[2rem] p-8 md:p-10">
                        <div className="max-w-3xl">
                            <span className="themed-chip themed-chip-neutral">Équipements</span>

                            <h3
                                className="mt-4 text-3xl font-bold md:text-4xl"
                                style={{ color: "var(--heading)" }}
                            >
                                Des espaces pensés pour apprendre, créer et évoluer
                            </h3>

                            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                Le lycée met à disposition des élèves des équipements de qualité et
                                de sécurité pour accompagner leur enseignement, leurs activités et
                                leur bien-être au quotidien.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {equipmentItems.map((item, index) => (
                                <article key={index} className="site-card p-5">
                                    <div className="flex items-start gap-3">
                                        <div className="themed-check-icon tone-neutral mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                                            <Library size={18} />
                                        </div>
                                        <p className="leading-7" style={{ color: "var(--text)" }}>
                                            {item}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="themed-panel themed-panel-primary mt-16 overflow-hidden rounded-[2rem] p-8 md:p-10">
                        <div className="max-w-3xl">
                            <span className="themed-chip themed-chip-primary">Journée type</span>

                            <h3
                                className="mt-4 text-3xl font-bold md:text-4xl"
                                style={{ color: "var(--heading)" }}
                            >
                                À quoi ressemble une matinée au lycée ?
                            </h3>

                            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                Une organisation progressive qui combine exigence académique,
                                spécialisation, réflexion personnelle et préparation de l’avenir.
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