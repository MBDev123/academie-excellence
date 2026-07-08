import { Palette, Sparkles, PartyPopper, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const studentWorks = [
    {
        title: "Créations artistiques",
        text: "Dessins, collages, peintures et productions visuelles réalisées par nos élèves au fil de l’année.",
        image: "/mat1.png",
    },
    {
        title: "Travaux manuels",
        text: "Des activités qui valorisent la créativité, la patience et l’expression personnelle.",
        image: "/image-2.png",
    },
    {
        title: "Projets pédagogiques",
        text: "Des réalisations concrètes qui montrent l’implication des élèves dans les apprentissages.",
        image: "/prim1.png",
    },
    {
        title: "Exposition des classes",
        text: "Un aperçu vivant des projets présentés au sein de l’établissement.",
        image: "/mat1.png",
    },
];

const occasions = [
    {
        title: "Visite au zoo",
        text: "Une sortie éducative pour découvrir les animaux, observer leur environnement et apprendre autrement.",
        image: "/image-2.png",
    },
    {
        title: "Atelier créatif",
        text: "Des moments de création collective pour développer l’imagination, la coopération et la motricité.",
        image: "/mat1.png",
    },
    {
        title: "Journée découverte",
        text: "Une immersion dans des activités ludiques et pédagogiques adaptées à chaque âge.",
        image: "/prim1.png",
    },
];

const celebrations = [
    {
        title: "Fête de fin d’année",
        text: "Un moment fort pour célébrer les réussites, partager avec les familles et clôturer l’année en beauté.",
        image: "/prim1.png",
    },
    {
        title: "Journées thématiques",
        text: "Des événements festifs autour de la culture, des saisons et des temps forts du calendrier scolaire.",
        image: "/mat1.png",
    },
    {
        title: "Célébrations à l’école",
        text: "Des instants joyeux qui renforcent l’esprit de communauté et la participation des élèves.",
        image: "/image-2.png",
    },
    {
        title: "Moments de partage",
        text: "Des fêtes conviviales mêlant animations, décorations, chants et activités collectives.",
        image: "/mat1.png",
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

function SectionHeader({ badge, title, text, icon: Icon, tone = "primary" }) {
    return (
        <div className="mb-10 flex max-w-3xl flex-col">
            <div className="section-header-chip inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
                <span
                    className={`themed-icon-box ${getToneClass(
                        tone
                    )} inline-flex h-8 w-8 items-center justify-center rounded-full`}
                >
                    <Icon size={16} />
                </span>
                <span style={{ color: "var(--heading)" }}>{badge}</span>
            </div>

            <h2
                className="mt-5 text-3xl font-bold leading-tight md:text-5xl"
                style={{ color: "var(--heading)" }}
            >
                {title}
            </h2>

            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                {text}
            </p>
        </div>
    );
}

export default function NewsPage() {
    return (
        <main style={{ backgroundColor: "var(--bg)" }}>
            <section className="gallery-hero relative overflow-hidden px-6 py-20 md:py-28">
                <div className="gallery-hero-glow absolute inset-0" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                        <div className="max-w-3xl">
                            <span className="themed-chip themed-chip-primary">
                                Vie scolaire & événements
                            </span>

                            <h1
                                className="mt-6 text-4xl font-bold leading-tight md:text-6xl"
                                style={{ color: "var(--heading)" }}
                            >
                                Les actualités de notre établissement
                            </h1>

                            <p
                                className="mt-6 text-lg leading-8 md:text-xl"
                                style={{ color: "var(--text-soft)" }}
                            >
                                Découvrez les travaux de nos élèves, les sorties pédagogiques,
                                les ateliers, les fêtes et les moments forts qui rythment la vie
                                de l’école tout au long de l’année.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link to="/galerie" className="site-btn site-btn-primary">
                                    Voir la galerie
                                    <ArrowRight size={16} />
                                </Link>

                                <Link to="/contact" className="site-btn site-btn-secondary">
                                    Nous contacter
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="news-hero-media overflow-hidden rounded-[2rem]">
                                <img
                                    src="/mat1.png"
                                    alt="Travaux d’élèves"
                                    className="h-64 w-full object-cover md:h-80"
                                    loading="lazy"
                                    width="900"
                                    height="700"
                                />
                            </div>

                            <div className="news-hero-media mt-8 overflow-hidden rounded-[2rem]">
                                <img
                                    src="/prim1.png"
                                    alt="Activités scolaires"
                                    className="h-64 w-full object-cover md:h-80"
                                    loading="lazy"
                                    width="900"
                                    height="700"
                                />
                            </div>

                            <div className="news-hero-media col-span-2 overflow-hidden rounded-[2rem]">
                                <img
                                    src="/image-2.png"
                                    alt="Événements de l’établissement"
                                    className="h-64 w-full object-cover md:h-72"
                                    loading="lazy"
                                    width="1200"
                                    height="700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20" style={{ backgroundColor: "var(--surface)" }}>
                <div className="mx-auto max-w-[1440px]">
                    <SectionHeader
                        badge="Travaux de nos élèves"
                        title="Des réalisations qui valorisent la créativité et l’apprentissage"
                        text="Les productions des élèves témoignent de leur imagination, de leur implication et du plaisir d’apprendre à travers des projets variés."
                        icon={Palette}
                        tone="accent-soft"
                    />

                    <div className="grid gap-6 lg:grid-cols-12">
                        <article className="news-card group lg:col-span-6">
                            <div className="overflow-hidden">
                                <img
                                    src={studentWorks[0].image}
                                    alt={studentWorks[0].title}
                                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                                    loading="lazy"
                                    width="1200"
                                    height="900"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                    {studentWorks[0].title}
                                </h3>
                                <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                    {studentWorks[0].text}
                                </p>
                            </div>
                        </article>

                        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
                            {studentWorks.slice(1).map((item, index) => (
                                <article key={index} className="news-card group">
                                    <div className="overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                                            loading="lazy"
                                            width="900"
                                            height="700"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold" style={{ color: "var(--heading)" }}>
                                            {item.title}
                                        </h3>
                                        <p className="mt-3 leading-7" style={{ color: "var(--text-soft)" }}>
                                            {item.text}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="themed-panel themed-panel-warm px-6 py-20">
                <div className="mx-auto max-w-[1440px]">
                    <SectionHeader
                        badge="À l’occasion de..."
                        title="Sorties, ateliers et découvertes qui enrichissent la vie scolaire"
                        text="Tout au long de l’année, les élèves participent à des activités pédagogiques et ludiques qui prolongent les apprentissages en dehors de la salle de classe."
                        icon={Sparkles}
                        tone="warm"
                    />

                    <div className="grid gap-6 lg:grid-cols-3">
                        {occasions.map((item, index) => (
                            <article key={index} className="news-card group news-card-surface">
                                <div className="overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                                        loading="lazy"
                                        width="1000"
                                        height="800"
                                    />
                                </div>

                                <div className="p-7">
                                    <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                        {item.title}
                                    </h3>
                                    <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                                        {item.text}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20" style={{ backgroundColor: "var(--surface)" }}>
                <div className="mx-auto max-w-[1440px]">
                    <SectionHeader
                        badge="Fêtes & célébrations"
                        title="Des moments joyeux pour partager, célébrer et créer des souvenirs"
                        text="Les fêtes scolaires sont des occasions privilégiées pour réunir les élèves, les équipes éducatives et les familles dans une ambiance conviviale."
                        icon={PartyPopper}
                        tone="primary"
                    />

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {celebrations.map((item, index) => (
                            <article key={index} className="news-card group">
                                <div className="overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                                        loading="lazy"
                                        width="900"
                                        height="700"
                                    />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold" style={{ color: "var(--heading)" }}>
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 leading-7" style={{ color: "var(--text-soft)" }}>
                                        {item.text}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}