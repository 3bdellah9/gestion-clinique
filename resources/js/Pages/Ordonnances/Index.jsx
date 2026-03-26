import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import Modal from '@/Components/Modal';

export default function Index({ auth, ordonnances, consultations }) {
    const [showModal, setShowModal] = useState(false);
    const { data, setData, post, processing, reset } = useForm({
        consultation_id: '', medicaments: '', instructions: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('ordonnances.store'), { onSuccess: () => { setShowModal(false); reset(); } });
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<div className="flex justify-between">
            <h2 className="font-semibold text-xl">Ordonnances</h2>
            <button onClick={() => setShowModal(true)} className="bg-purple-600 text-white px-4 py-2 rounded">+ Créer Ordonnance</button>
        </div>}>
            <Head title="Ordonnances" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
    <div className="bg-white p-6 rounded shadow grid grid-cols-1 md:grid-cols-2 gap-4">
        {ordonnances && ordonnances.length > 0 ? (
            ordonnances.map(ord => (
                <div key={ord.id} className="border p-4 rounded bg-gray-50 shadow-sm relative">
                    <h3 className="font-bold text-lg text-purple-700">
                        Patient: {ord.consultation?.rendezvous?.patient?.nom || 'Inconnu'}
                    </h3>
                    <p className="text-xs text-gray-400 mb-2">
                        Date: {new Date(ord.created_at).toLocaleDateString()}
                    </p>
                    <div className="bg-white p-2 rounded border border-dashed border-gray-300">
                        <p className="font-mono text-sm whitespace-pre-wrap">{ord.medicaments}</p>
                    </div>
                    <p className="mt-2 text-xs text-gray-500 italic">Notes: {ord.instructions}</p>
                </div>
            ))
        ) : (
            <p className="col-span-2 text-center text-gray-500 py-10">
                Aucune ordonnance trouvée. Cliquez sur "+ Créer Ordonnance".
            </p>
        )}
    </div>
</div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-bold mb-4">Nouvelle Ordonnance</h2>
                    <div className="space-y-4">
                        <select className="w-full rounded border-gray-300" value={data.consultation_id} onChange={e => setData('consultation_id', e.target.value)}>
                            <option value="">Lier à une Consultation</option>
                            {consultations.map(c => (
                                <option key={c.id} value={c.id}>Cons. #{c.id} - {c.rendezvous.patient.nom}</option>
                            ))}
                        </select>

                        <textarea placeholder="Médicaments (Nom, Dosage, Durée)..." className="w-full rounded border-gray-300 h-40 font-mono" 
                                  value={data.medicaments} onChange={e => setData('medicaments', e.target.value)}></textarea>

                        <textarea placeholder="Instructions supplémentaires (ex: Avant manger)" className="w-full rounded border-gray-300" 
                                  value={data.instructions} onChange={e => setData('instructions', e.target.value)}></textarea>

                        <div className="flex justify-end gap-2 mt-4">
                            <button type="button" onClick={() => setShowModal(false)} className="text-gray-500">Annuler</button>
                            <button type="submit" disabled={processing} className="bg-purple-600 text-white px-6 py-2 rounded shadow">Enregistrer</button>
                        </div>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}