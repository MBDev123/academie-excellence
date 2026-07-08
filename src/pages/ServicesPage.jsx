import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    UtensilsCrossed,
    Clock3,
    Bus,
    HeartPulse,
    BookMarked,
    Brain,
    CheckCircle2,
} from "lucide-react";

const services = [
    {
        title: "Restauration scolaire",
        subtitle: "Des repas équilibrés et adaptés au rythme des élèves.",
        description:
            "Le service de restauration scolaire propose des repas variés, équilibrés et préparés dans le respect des exigences d’hygiène et de qualité. Il permet aux élèves de bénéficier d’un moment de pause convivial dans un cadre rassurant et bien organisé.",
        image: "/image-2.png",
        link: "/contact",
        icon: UtensilsCrossed,
        tone: "warm",
        points: [
            "Menus variés et équilibrés.",
            "Encadrement attentif pendant le temps du repas.",
            "Cadre propre, serein et adapté aux élèves.",
        ],
        sectionId: "restauration-scolaire",
    },
    {
        title: "Garde et permanence",
        subtitle: "Une prise en charge fiable avant et après les cours.",
        description:
            "Le service de garde et de permanence accompagne les familles en proposant un accueil structuré pour les élèves en dehors des horaires stricts de classe. Les enfants évoluent dans un environnement sécurisé, encadré et propice au calme comme aux activités adaptées.",
        image: "/mat1.png",
        link: "/contact",
        icon: Clock3,
        tone: "primary",
        points: [
            "Accueil encadré sur des plages horaires élargies.",
            "Surveillance et accompagnement bienveillant.",
            "Temps calmes, activités et organisation adaptée.",
        ],
        sectionId: "garde-permanence",
    },
    {
        title: "Transport scolaire",
        subtitle: "Un service pratique pour faciliter le quotidien des familles.",
        description:
            "Le transport scolaire permet d’assurer les trajets des élèves dans des conditions de sécurité, de ponctualité et de confort. Il contribue à simplifier l’organisation des parents tout en garantissant un accompagnement fiable entre le domicile et l’établissement.",
        image: "/prim1.png",
        link: "/contact",
        icon: Bus,
        tone: "success",
        points: [
            "Trajets organisés avec régularité.",
            "Sécurité et encadrement des élèves.",
            "Solution pratique pour les familles.",
        ],
        sectionId: "transport-scolaire",
    },
    {
        title: "Infirmerie",
        subtitle: "Un accompagnement attentif pour la santé et le bien-être.",
        description:
            "L’infirmerie scolaire veille au bien-être physique des élèves et intervient en cas de besoin au cours de la journée. Elle participe à la prévention, à l’écoute et à la prise en charge des situations nécessitant une attention particulière.",
        image: "/image-2.png",
        link: "/contact",
        icon: HeartPulse,
        tone: "accent-soft",
        points: [
            "Prise en charge des petits incidents du quotidien.",
            "Suivi attentif du bien-être des élèves.",
            "Espace rassurant au sein de l’établissement.",
        ],
        sectionId: "infirmerie",
    },
    {
        title: "Coaching et soutien",
        subtitle: "Un appui pédagogique pour renforcer confiance et progression.",
        description:
            "Le service de coaching et de soutien aide les élèves à consolider leurs acquis, à mieux s’organiser et à reprendre confiance dans leur travail. Il s’inscrit dans une démarche d’accompagnement personnalisé pour favoriser la réussite scolaire.",
        image: "/mat1.png",
        link: "/contact",
        icon: BookMarked,
        tone: "accent",
        points: [
            "Aide méthodologique et organisationnelle.",
            "Renforcement des acquis scolaires.",
            "Accompagnement individualisé selon les besoins.",
        ],
        sectionId: "coaching-soutien",
    },
    {
        title: "Accompagnement psychologique",
        subtitle: "Une écoute professionnelle au service de l’équilibre de l’élève.",
        description:
            "L’accompagnement psychologique permet d’apporter une écoute adaptée aux besoins de l’élève et de soutenir son développement personnel. Ce service contribue à prévenir certaines difficultés et à favoriser un climat scolaire apaisé et bienveillant.",
        image: "/prim1.png",
        link: "/contact",
        icon: Brain,
        tone: "accent-soft",
        points: [
            "Écoute et accompagnement adaptés.",
            "Soutien du bien-être émotionnel.",
            "Contribution à un cadre scolaire serein.",
        ],
        sectionId: "accompagnement-psychologique",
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

export default function Services() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;

        const id = location.hash.replace("#", "");
        const element = document.getElementById(id);

        if (element) {
            setTimeout(() => {
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 100);
        }
    }, [location]);

    return (
        <section className="themed-panel themed-panel-primary py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="max-w-3xl">
                    <span className="themed-chip themed-chip-primary">Services</span>

                    <h2
                        className="mt-5 text-4xl font-bold tracking-tight md:text-5xl"
                        style={{ color: "var(--heading)" }}
                    >
                        Des services pensés pour accompagner les élèves et les familles
                    </h2>

                    <p className="mt-5 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                        Au-delà des apprentissages, notre établissement propose des services
                        complémentaires pour répondre aux besoins du quotidien, renforcer le
                        bien-être des élèves et offrir un cadre de scolarité serein.
                    </p>
                </div>

                <div className="mt-16 space-y-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const isReverse = index % 2 !== 0;

                        return (
                            <article
                                id={service.sectionId}
                                key={service.title}
                                className="service-detail-card scroll-mt-28 overflow-hidden rounded-[2rem]"
                            >
                                <div
                                    className={`grid items-center gap-0 lg:grid-cols-2 ${isReverse
                                            ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
                                            : ""
                                        }`}
                                >
                                    <div className="relative h-full min-h-[320px] overflow-hidden">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="h-full w-full object-cover"
                                            loading="lazy"
                                            width="1200"
                                            height="900"
                                        />
                                        <div className="levels-card-overlay absolute inset-0" />
                                    </div>

                                    <div className="p-8 md:p-10 lg:p-12">
                                        <div
                                            className={`themed-icon-box inline-flex h-14 w-14 items-center justify-center rounded-2xl ${getToneClass(
                                                service.tone
                                            )}`}
                                        >
                                            <Icon size={26} strokeWidth={2.2} />
                                        </div>

                                        <p
                                            className="mt-6 text-sm font-semibold uppercase tracking-[0.2em]"
                                            style={{ color: "var(--primary)" }}
                                        >
                                            {service.subtitle}
                                        </p>

                                        <h3
                                            className="mt-3 text-3xl font-bold leading-tight md:text-4xl"
                                            style={{ color: "var(--heading)" }}
                                        >
                                            {service.title}
                                        </h3>

                                        <p
                                            className="mt-5 text-lg leading-8"
                                            style={{ color: "var(--text-soft)" }}
                                        >
                                            {service.description}
                                        </p>

                                        <div className="mt-8 grid gap-4">
                                            {service.points.map((point, pointIndex) => (
                                                <div key={pointIndex} className="service-point-card">
                                                    <span
                                                        className={`themed-check-icon ${getToneClass(
                                                            service.tone
                                                        )} mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full`}
                                                    >
                                                        <CheckCircle2 size={18} />
                                                    </span>
                                                    <p style={{ color: "var(--text)" }}>{point}</p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-8">
                                            <Link to={service.link} className="site-btn site-btn-primary">
                                                Nous contacter
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}