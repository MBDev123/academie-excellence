import { useMemo, useState } from "react";
import { Image as ImageIcon } from "lucide-react";

const filters = ["Tous", "Excursions", "Fêtes", "L’école", "Les classes"];

const galleryItems = [
    {
        title: "Sortie pédagogique",
        category: "Excursions",
        image: "/mat1.png",
    },
    {
        title: "Atelier découverte",
        category: "Excursions",
        image: "/image-2.png",
    },
    {
        title: "Activité extérieure",
        category: "Excursions",
        image: "/prim1.png",
    },
    {
        title: "Visite éducative",
        category: "Excursions",
        image: "/mat1.png",
    },
    {
        title: "Fête de l’école",
        category: "Fêtes",
        image: "/prim1.png",
    },
    {
        title: "Journée spéciale",
        category: "Fêtes",
        image: "/image-2.png",
    },
    {
        title: "Vie scolaire",
        category: "L’école",
        image: "/image-2.png",
    },
    {
        title: "Nos espaces",
        category: "L’école",
        image: "/prim1.png",
    },
    {
        title: "Activités de classe",
        category: "Les classes",
        image: "/mat1.png",
    },
    {
        title: "Travaux des élèves",
        category: "Les classes",
        image: "/prim1.png",
    },
    {
        title: "Moments de partage",
        category: "Fêtes",
        image: "/mat1.png",
    },
    {
        title: "Sortie de groupe",
        category: "Excursions",
        image: "/image-2.png",
    },
];

export default function GalleryPage() {
    const [activeFilter, setActiveFilter] = useState("Tous");

    const filteredItems = useMemo(() => {
        if (activeFilter === "Tous") return galleryItems;
        return galleryItems.filter((item) => item.category === activeFilter);
    }, [activeFilter]);

    return (
        <main className="min-h-screen bg-[#f9f9f7]">
            <section className="relative overflow-hidden border-b border-slate-200 bg-white/80 px-6 py-16 backdrop-blur">
                <div className="absolute inset-0 opacity-40">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.15),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(196,181,253,0.14),_transparent_24%),radial-gradient(circle_at_center,_rgba(253,224,71,0.08),_transparent_20%)]" />
                </div>

                <div className="relative mx-auto max-w-[1500px]">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-100">
                            <ImageIcon size={16} />
                            Galerie & médiathèque
                        </span>

                        <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
                            Découvrez la vie de notre établissement
                        </h1>

                        <p className="mt-5 text-lg leading-8 text-slate-600 md:text-xl">
                            Explorez les moments forts de l’année scolaire à travers les sorties,
                            les fêtes, les espaces de l’école et les activités réalisées dans les classes.
                        </p>
                    </div>
                </div>
            </section>

            <section
                className="px-6 py-14"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(15,23,42,0.04) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                }}
            >
                <div className="mx-auto max-w-[1500px]">
                    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                        {filters.map((filter) => {
                            const isActive = activeFilter === filter;

                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    onClick={() => setActiveFilter(filter)}
                                    className={
                                        isActive
                                            ? "rounded-sm bg-indigo-800 px-8 py-3 text-base font-semibold text-white shadow-sm"
                                            : "rounded-sm bg-slate-300 px-8 py-3 text-base font-semibold text-white transition hover:bg-slate-400"
                                    }
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                        {filteredItems.map((item, index) => (
                            <article
                                key={`${item.title}-${index}`}
                                className="group overflow-hidden rounded-[1.6rem] border border-[#dfe7cf] bg-[#eef3df] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="overflow-hidden rounded-[1.2rem] border border-white/70 bg-white">
                                    <div className="relative">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
                                            loading="lazy"
                                            width="900"
                                            height="900"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />

                                        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                                            {item.category}
                                        </div>
                                    </div>
                                </div>

                                <div className="px-2 pb-2 pt-4">
                                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        Une belle immersion dans la vie de l’établissement à travers
                                        des activités, des découvertes et des moments de partage.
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