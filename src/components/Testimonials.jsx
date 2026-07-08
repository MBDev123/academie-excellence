import SectionTitle from "./SectionTitle";
import schoolData from "../data/schoolData";

export default function Testimonials() {
    return (
        <section id="testimonials" className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle
                    title="Témoignages"
                    subtitle="La confiance des parents est au cœur de notre projet éducatif."
                />

                <div className="grid gap-6 md:grid-cols-3">
                    {schoolData.testimonials.map((item, index) => (
                        <div key={index} className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                            <p className="text-slate-600">“{item.text}”</p>
                            <p className="mt-4 font-bold text-slate-900">{item.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}