import SectionTitle from "./SectionTitle";
import schoolData from "../data/schoolData";

export default function SchoolLife() {
    return (
        <section id="school-life" className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle
                    title="Vie scolaire"
                    subtitle="Une école vivante, ouverte sur les activités pédagogiques, culturelles et éducatives."
                />

                <div className="grid gap-6 md:grid-cols-3">
                    {schoolData.schoolLife.map((item, index) => (
                        <article key={index} className="rounded-3xl bg-white p-6 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                            <p className="mt-4 text-slate-600">{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}