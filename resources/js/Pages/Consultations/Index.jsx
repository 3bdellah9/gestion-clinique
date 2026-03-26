import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import Modal from '@/Components/Modal';

export default function Index({ auth, consultations, pending_rdv }) {
    const [showModal, setShowModal] = useState(false);
    const { data, setData, post, processing, reset } = useForm({
        rendez_vous_id: '', notes_medicales: '', prix: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('consultations.store'), { onSuccess: () => { setShowModal(false); reset(); } });
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<div className="flex justify-between">
            <h2 className="font-semibold text-xl">Dossiers Médicaux & Consultations</h2>
            <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded">+ Nouvelle Consultation</button>
        </div>}>
            <Head title="Consultations" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="bg-white p-6 rounded shadow">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-3">Patient</th>
                                <th className="p-3">Médecin</th>
                                <th className="p-3">Notes Médicales</th>
                                <th className="p-3">Prix</th>
                            </tr>
                        </thead>
                        <tbody>
                            {consultations.map(c => (
                                <tr key={c.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-bold">{c.rendezvous.patient.nom}</td>
                                    <td className="p-3">{c.rendezvous.medecin.nom}</td>
                                    <td className="p-3 text-sm italic">"{c.notes_medicales.substring(0, 50)}..."</td>
                                    <td className="p-3 font-semibold text-green-600">{c.prix} DH</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-bold mb-4">Enregistrer une Consultation</h2>
                    <div className="space-y-4">
                        <select className="w-full rounded border-gray-300" value={data.rendez_vous_id} onChange={e => setData('rendez_vous_id', e.target.value)}>
                            <option value="">Sélectionner le RDV (Patient - Médecin)</option>
                            {pending_rdv.map(rdv => (
                                <option key={rdv.id} value={rdv.id}>{rdv.patient.nom} avec Dr. {rdv.medecin.nom}</option>
                            ))}
                        </select>

                        <textarea placeholder="Observations, diagnostic, symptômes..." className="w-full rounded border-gray-300 h-32" 
                                  value={data.notes_medicales} onChange={e => setData('notes_medicales', e.target.value)}></textarea>

                        <input type="number" placeholder="Prix de la consultation (DH)" className="w-full rounded border-gray-300" 
                               value={data.prix} onChange={e => setData('prix', e.target.value)} />

                        <div className="flex justify-end gap-2 mt-4">
                            <button type="button" onClick={() => setShowModal(false)} className="text-gray-500">Annuler</button>
                            <button type="submit" disabled={processing} className="bg-green-600 text-white px-6 py-2 rounded">Finaliser</button>
                        </div>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}