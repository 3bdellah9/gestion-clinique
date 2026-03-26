import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import Modal from '@/Components/Modal';
import { router } from '@inertiajs/react';

export default function Index({ auth, appointments, patients, medecins }) {
    const userRole = auth.user.role;
    const canCreate = userRole === 'admin' || userRole === 'accueil';
    const [showModal, setShowModal] = useState(false);
    
    const { data, setData, post, processing, reset, errors } = useForm({
        patient_id: '', 
        medecin_id: '', 
        date_rdv: '', 
        motif: '', 
        statut: 'en attente'
    });

    const handleStatusUpdate = (id, newStatus) => {
        router.post(route('rendezvous.updateStatus', id), {
            statut: newStatus 
        }, {
            preserveScroll: true,
            onSuccess: () => {
                console.log(`Statut changé en: ${newStatus}`);
            },
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('rendezvous.store'), { 
            onSuccess: () => { setShowModal(false); reset(); } 
        });
    };

    return (
        <AuthenticatedLayout user={auth.user} header={
            <div className="flex justify-between items-center">
                <h2 className="font-semibold text-xl text-gray-800 tracking-tight"> Gestion des Rendez-vous</h2>
                {canCreate && (
                    <button onClick={() => setShowModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg transition-all font-bold text-sm">
                        + Nouveau RDV
                    </button>
                )}
            </div>
        }>
            <Head title="Rendez-vous" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-widest font-black border-b border-gray-100">
                                    <th className="p-5">Patient</th>
                                    <th className="p-5">Médecin</th>
                                    <th className="p-5">Date & Heure</th>
                                    <th className="p-5 text-center">Statut</th>
                                    {canCreate && (<th className="p-5 text-right">Actions</th>)}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 text-sm">
                                {appointments.map(rdv => (
                                    <tr key={rdv.id} className="hover:bg-blue-50/30 transition-colors">
                                        <td className="p-5 font-bold text-slate-800">
                                            {/* Zid ? bach ila kan chi mouchkil f data ma-itla7ch error */}
                                            {rdv.patient?.nom} {rdv.patient?.prenom}
                                        </td>
                                        <td className="p-5 text-slate-600">
                                            Dr. {rdv.medecin?.nom} 
                                            {/* HNA FIN KAN L-ERROR: specialite wellat object, khass .nom */}
                                            <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold ml-1">
                                                {rdv.medecin?.specialite?.nom || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="p-5 text-slate-500 font-medium italic">
                                            {new Date(rdv.date_rdv).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}
                                        </td>
                                        <td className="p-5 text-center">
                                            <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                                                rdv.statut === 'confirmé' ? 'bg-green-100 text-green-700' : 
                                                rdv.statut === 'annulé' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                                {rdv.statut}
                                            </span>
                                        </td>
                                        {canCreate && (
                                            <td className="p-5 text-right">
                                                {rdv.statut === 'en attente' && (
                                                    <div className="flex justify-end gap-2">
                                                        <button 
                                                            onClick={() => handleStatusUpdate(rdv.id, 'confirmé')}
                                                            className="bg-green-500 hover:bg-green-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-sm transition"
                                                        >
                                                            Accepter
                                                        </button>
                                                        <button 
                                                            onClick={() => handleStatusUpdate(rdv.id, 'annulé')}
                                                            className="bg-red-500 hover:bg-red-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-sm transition"
                                                        >
                                                            Refuser
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={submit} className="p-8">
                    <h2 className="text-2xl font-black mb-6 text-slate-800">Planifier un RDV</h2>
                    <div className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-black text-slate-500 uppercase mb-1">Patient</label>
                                <select className="w-full rounded-xl border-gray-200 focus:ring-blue-500 text-sm shadow-sm" value={data.patient_id} onChange={e => setData('patient_id', e.target.value)}>
                                    <option value="">-- Sélectionner --</option>
                                    {patients.map(p => <option key={p.id} value={p.id}>{p.nom} {p.prenom}</option>)}
                                </select>
                                {errors.patient_id && <div className="text-red-500 text-xs mt-1">{errors.patient_id}</div>}
                            </div>
                            <div>
                                <label className="block text-xs font-black text-slate-500 uppercase mb-1">Médecin</label>
                                <select className="w-full rounded-xl border-gray-200 focus:ring-blue-500 text-sm shadow-sm" value={data.medecin_id} onChange={e => setData('medecin_id', e.target.value)}>
                                    <option value="">-- Sélectionner --</option>
                                    {/* HNA TANI: khass m.specialite.nom */}
                                    {medecins.map(m => (
                                        <option key={m.id} value={m.id}>
                                            Dr. {m.nom} ({m.specialite?.nom || 'Sans spécialité'})
                                        </option>
                                    ))}
                                </select>
                                {errors.medecin_id && <div className="text-red-500 text-xs mt-1">{errors.medecin_id}</div>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase mb-1">Date & Heure</label>
                            <input type="datetime-local" className="w-full rounded-xl border-gray-200 focus:ring-blue-500 text-sm shadow-sm" value={data.date_rdv} onChange={e => setData('date_rdv', e.target.value)} />
                            {errors.date_rdv && <div className="text-red-500 text-xs mt-1">{errors.date_rdv}</div>}
                        </div>

                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase mb-1">Motif de visite</label>
                            <textarea placeholder="Ex: Consultation de routine..." className="w-full rounded-xl border-gray-200 focus:ring-blue-500 text-sm shadow-sm" value={data.motif} onChange={e => setData('motif', e.target.value)}></textarea>
                        </div>

                        <div className="flex justify-end gap-3 pt-6">
                            <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 font-bold hover:text-slate-600 text-sm">Annuler</button>
                            <button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-black shadow-lg transition-all uppercase text-xs tracking-widest">
                                Confirmer le RDV
                            </button>
                        </div>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}