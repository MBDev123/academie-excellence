import schoolData from "../data/schoolData";
import SectionTitle from "./SectionTitle";

export default function PracticalInfo() {
    return (
        <section id="practical-info" className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle
                    title="Informations pratiques"
                    subtitle="Toutes les informations utiles pour les parents."
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">Horaires</h3>
                        <p className="mt-3 text-slate-600">{schoolData.schedule}</p>
                    </div>

                    <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">Téléphone</h3>
                        <p className="mt-3 text-slate-600">{schoolData.phone}</p>
                    </div>

                    <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">Adresse</h3>
                        <p className="mt-3 text-slate-600">{schoolData.address}</p>
                    </div>

                    <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">Admission</h3>
                        <p className="mt-3 text-slate-600">
                            Pré-inscription, étude du dossier, entretien ou test selon le niveau.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}