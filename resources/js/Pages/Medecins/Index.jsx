import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import Modal from '@/Components/Modal'; 

// 1. Zid specialites hna f l-props
export default function Index({ auth, medecins, specialites = [] }) {
    const userRole = auth.user.role;
    const canCreate = userRole === 'admin';
    const [showModal, setShowModal] = useState(false);
    
    const { data, setData, post, processing, reset, errors } = useForm({
        nom: '', 
        specialite_id: '', // Se77e7t smiya
        telephone: '', 
        email: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('medecins.store'), {
            onSuccess: () => { setShowModal(false); reset(); },
        });
    };

    return (
        <AuthenticatedLayout 
            user={auth.user} 
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800">Gestion des Médecins</h2>
                    {canCreate && (
                        <button onClick={() => setShowModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow">
                            + Nouveau Médecin
                        </button>
                    )}
                </div>
            }
        >
            <Head title="Médecins" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-3 text-sm font-semibold">Nom</th>
                                <th className="p-3 text-sm font-semibold">Spécialité</th>
                                <th className="p-3 text-sm font-semibold">Téléphone</th>
                                <th className="p-3 text-sm font-semibold">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {medecins.map(m => (
                                <tr key={m.id} className="border-b hover:bg-gray-50 transition">
                                    <td className="p-3 text-sm font-bold text-gray-700">{m.nom}</td>
                                    <td className="p-3 text-sm">
                                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                                            {/* 2. Affichi smiya mn l-relation 'specialite' */}
                                            {m.specialite ? m.specialite.nom : '---'}
                                        </span>
                                    </td>
                                    <td className="p-3 text-sm text-gray-600">{m.telephone || '---'}</td>
                                    <td className="p-3 text-sm text-gray-600">{m.email || '---'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Ajouter un nouveau médecin</h2>
                    <div className="space-y-4">
                        <div>
                            <input 
                                type="text" placeholder="Nom Complet" className="w-full rounded border-gray-300 shadow-sm" 
                                value={data.nom} onChange={e => setData('nom', e.target.value)} 
                            />
                            {errors.nom && <div className="text-red-500 text-xs mt-1">{errors.nom}</div>}
                        </div>
                        
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Spécialité</label>
                            <select 
                                value={data.specialite_id} 
                                onChange={e => setData('specialite_id', e.target.value)}
                                className="w-full border-gray-300 rounded shadow-sm focus:ring-blue-500"
                                required
                            >
                                <option value="">-- Choisir une spécialité --</option>
                                {specialites.map((spec) => (
                                    <option key={spec.id} value={spec.id}>{spec.nom}</option>
                                ))}
                            </select>
                            {errors.specialite_id && <div className="text-red-500 text-xs mt-1">{errors.specialite_id}</div>}
                        </div>

                        <input type="text" placeholder="Téléphone" className="w-full rounded border-gray-300 shadow-sm" 
                               value={data.telephone} onChange={e => setData('telephone', e.target.value)} />

                        <input type="email" placeholder="Email (Optionnel)" className="w-full rounded border-gray-300 shadow-sm" 
                               value={data.email} onChange={e => setData('email', e.target.value)} />

                        <div className="flex justify-end gap-3 mt-6">
                            <button type="button" onClick={() => setShowModal(false)} className="text-gray-600 hover:underline">Annuler</button>
                            <button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow transition">
                                {processing ? 'Enregistrement...' : 'Enregistrer'}
                            </button>
                        </div>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}