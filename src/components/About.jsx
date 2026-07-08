import SectionTitle from "./SectionTitle";
import schoolData from "../data/schoolData";

export default function About() {
    return (
        <section id="about" className="bg-slate-50 py-20">
            <div className="mx-auto max-w-5xl px-6">
                <SectionTitle
                    title={schoolData.about.title}
                    subtitle="Une structure professionnelle, rassurante et adaptée aux attentes des parents."
                />
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <p className="text-lg leading-8 text-slate-700">
                        {schoolData.about.text}
                    </p>
                </div>
            </div>
        </section>
    );
}