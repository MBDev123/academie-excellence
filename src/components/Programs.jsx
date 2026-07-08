import { useState } from "react";
import {
    School,
    Users,
    GraduationCap,
    MessageSquareQuote,
    HeartHandshake,
    Clock3,
} from "lucide-react";

const tabs = [
    {
        id: "presentation",
        label: "Présentation",
        icon: School,
        title: "Grandir avec nous : un avenir façonné par l’éducation et l’excellence.",
        content: [
            "Au sein de notre établissement, nous croyons que chaque élève est porteur de potentialités uniques. Notre mission est de les accompagner dans leur parcours scolaire, humain et citoyen en cultivant un environnement d’apprentissage bienveillant, stimulant et ambitieux.",
            "La vie scolaire occupe une place essentielle dans l’équilibre de l’élève. Elle favorise l’organisation, la responsabilité, le respect du cadre collectif et le développement personnel à travers un accompagnement de proximité.",
            "Notre établissement repose sur des équipes dynamiques et engagées, veillant au bon fonctionnement de l’institution et au bien-être des élèves au quotidien.",
        ],
    },
    {
        id: "direction",
        label: "Équipe de direction",
        icon: Users,
        title: "Une direction engagée au service des élèves et des familles.",
        content: [
            "L’équipe de direction veille à garantir un cadre structuré, sécurisant et propice à la réussite scolaire.",
            "Elle coordonne les actions pédagogiques, le suivi éducatif et l’organisation générale de l’établissement afin d’assurer un accompagnement cohérent pour tous les élèves.",
            "Elle travaille en lien étroit avec les enseignants, les familles et l’ensemble des membres de la communauté éducative.",
        ],
    },
    {
        id: "pedagogique",
        label: "L'équipe pédagogique",
        icon: GraduationCap,
        title: "Des enseignants investis pour accompagner chaque parcours.",
        content: [
            "L’équipe pédagogique accompagne les élèves avec exigence, bienveillance et professionnalisme à chaque étape de leur scolarité.",
            "Elle met en place des méthodes d’apprentissage adaptées, favorise l’autonomie et encourage la progression individuelle et collective.",
            "La collaboration entre les enseignants permet d’assurer un suivi cohérent et une dynamique éducative constructive.",
        ],
    },
    {
        id: "delegue",
        label: "Le délégué de classe",
        icon: MessageSquareQuote,
        title: "Un rôle de représentation et de responsabilité.",
        content: [
            "Le délégué de classe représente ses camarades et contribue au dialogue entre les élèves et l’équipe éducative.",
            "Il apprend à exprimer les besoins du groupe, à développer son sens de l’écoute et à participer à la vie collective de l’établissement.",
            "Cette fonction encourage l’engagement, la responsabilité et la citoyenneté chez l’élève.",
        ],
    },
    {
        id: "parent",
        label: "Le parent délégué",
        icon: HeartHandshake,
        title: "Un relais précieux entre les familles et l’établissement.",
        content: [
            "Le parent délégué participe à la qualité du dialogue entre les familles et l’équipe éducative.",
            "Il contribue à faire remonter les observations, à relayer les informations utiles et à soutenir une communication constructive.",
            "Sa présence renforce l’esprit de communauté éducative et la coopération autour de l’élève.",
        ],
    },
    {
        id: "horaires",
        label: "Les horaires de l'établissement",
        icon: Clock3,
        title: "Une organisation claire pour un quotidien scolaire harmonieux.",
        content: [
            "Les horaires de l’établissement sont pensés pour garantir un bon équilibre entre temps d’apprentissage, moments de pause et activités éducatives.",
            "Ils permettent d’assurer une organisation fluide de la journée scolaire tout en respectant le rythme des élèves selon leur niveau.",
            "Les familles sont régulièrement informées des horaires et des éventuelles adaptations liées au fonctionnement pédagogique.",
        ],
    },
];

export default function Programs() {
    const [activeTab, setActiveTab] = useState("presentation");

    const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

    return (
        <section id="programs" className="themed-panel themed-panel-primary py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="max-w-3xl">
                    <span className="themed-chip themed-chip-primary">Vie scolaire</span>

                    <h2
                        className="mt-5 text-4xl font-bold tracking-tight md:text-5xl"
                        style={{ color: "var(--heading)" }}
                    >
                        Un accompagnement humain au cœur de la vie de l’établissement
                    </h2>

                    <p className="mt-5 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                        La vie scolaire structure le quotidien des élèves, favorise le dialogue,
                        soutient les apprentissages et contribue à un environnement serein,
                        stimulant et bienveillant.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
                    <aside className="programs-sidebar rounded-3xl p-4">
                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                const Icon = tab.icon;

                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`programs-tab ${isActive ? "is-active" : ""}`}
                                    >
                                        <span className="programs-tab-icon">
                                            <Icon size={20} />
                                        </span>

                                        <span className="text-sm font-semibold leading-6">
                                            {tab.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </aside>

                    <div className="programs-content rounded-[2rem] p-8 md:p-10">
                        <div className="flex flex-wrap items-center gap-4">
                            <span className="themed-chip themed-chip-primary">
                                {currentTab.label}
                            </span>
                        </div>

                        <h3
                            className="mt-6 max-w-4xl text-3xl font-bold leading-tight md:text-4xl"
                            style={{ color: "var(--heading)" }}
                        >
                            {currentTab.title}
                        </h3>

                        <div className="mt-8 grid gap-5">
                            {currentTab.content.map((paragraph, index) => (
                                <div key={index} className="programs-paragraph rounded-3xl p-6">
                                    <p
                                        className="text-base leading-8 md:text-lg"
                                        style={{ color: "var(--text)" }}
                                    >
                                        {paragraph}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}