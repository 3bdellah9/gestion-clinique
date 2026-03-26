import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm, router } from "@inertiajs/react";
import { useState } from "react";
import Modal from "@/Components/Modal";

export default function Index({ auth, factures, consultations }) {
    const [showModal, setShowModal] = useState(false);
    const { data, setData, post } = useForm({ consultation_id: "" });

    const submit = (e) => {
        e.preventDefault();
        post(route("factures.store"), { onSuccess: () => setShowModal(false) });
    };

    const markAsPaid = (id) => {
        router.patch(route("factures.update", id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between">
                    <h2 className="font-semibold text-xl">
                        Facturation & Paiements
                    </h2>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Générer Facture
                    </button>
                </div>
            }
        >
            <Head title="Facturation" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="bg-white p-6 rounded shadow overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b bg-gray-50">
                            <tr>
                                <th className="p-3">N° Facture</th>
                                <th className="p-3">Patient</th>
                                <th className="p-3">Montant</th>
                                <th className="p-3">Statut</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {factures.map((f) => (
                                <tr key={f.id} className="border-b">
                                    <td className="p-3 font-mono font-bold">
                                        {f.numero_facture}
                                    </td>
                                    <td className="p-3">
                                        {
                                            f.consultation?.rendezvous?.patient
                                                ?.nom
                                        }
                                    </td>
                                    <td className="p-3 font-bold text-blue-600">
                                        {f.montant_total} DH
                                    </td>
                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs ${f.statut_paiement === "payé" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                                        >
                                            {f.statut_paiement}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        {f.statut_paiement === "en attente" && (
                                            <button
                                                onClick={() => markAsPaid(f.id)}
                                                className="text-sm bg-blue-500 text-white px-3 py-1 rounded"
                                            >
                                                Confirmer Paiement
                                            </button>
                                        )}
                                        <button className="border border-gray-300 px-2 py-1 rounded text-xs hover:bg-gray-100 flex items-center gap-1">
                                             PDF
                                        </button>
                                        <button className="border border-green-300 text-green-700 px-2 py-1 rounded text-xs hover:bg-green-50 flex items-center gap-1">
                                             Excel
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-bold mb-4">Nouvelle Facture</h2>
                    <select
                        className="w-full rounded border-gray-300"
                        value={data.consultation_id}
                        onChange={(e) =>
                            setData("consultation_id", e.target.value)
                        }
                    >
                        <option value="">
                            Sélectionner Consultation non facturée
                        </option>
                        {consultations.map((c) => (
                            <option key={c.id} value={c.id}>
                                Cons. #{c.id} - Patient:{" "}
                                {c.rendezvous?.patient?.nom} ({c.prix} DH)
                            </option>
                        ))}
                    </select>
                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            onClick={() => setShowModal(false)}
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                            Créer
                        </button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
