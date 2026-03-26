import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import Modal from '@/Components/Modal';

export default function Index({ auth, produits = [] }) {
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentId, setCurrentId] = useState(null);

    const { data, setData, post, patch, processing, reset, errors } = useForm({
        nom: '',
        categorie: 'Médicament',
        quantite: 0,
        prix_achat: 0,
        prix_unitaire: 0,
        seuil_alerte: 5,
        description: '',
    });

    const openEditModal = (produit) => {
        setEditMode(true);
        setCurrentId(produit.id);
        setData({
            nom: produit.nom,
            categorie: produit.categorie,
            quantite: produit.quantite,
            prix_achat: produit.prix_achat,
            prix_unitaire: produit.prix_unitaire,
            seuil_alerte: produit.seuil_alerte,
            description: produit.description || '',
        });
        setShowModal(true);
    };

    const openCreateModal = () => {
        setEditMode(false);
        reset();
        setShowModal(true);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editMode) {
            patch(route('produits.update', currentId), {
                onSuccess: () => { setShowModal(false); reset(); }
            });
        } else {
            post(route('produits.store'), {
                onSuccess: () => { setShowModal(false); reset(); }
            });
        }
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-bold text-xl text-indigo-700 font-black">📦 Stock & Pharmacie</h2>}>
            <Head title="Gestion Stock" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <button onClick={openCreateModal} className="mb-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg transition-all">
                    + Nouveau Produit
                </button>

                <div className="bg-white overflow-hidden shadow-xl sm:rounded-2xl border border-gray-100">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-gray-100">
                            <tr className="text-gray-400 text-[11px] uppercase tracking-widest font-black">
                                <th className="p-4 italic">Désignation</th>
                                <th className="p-4 text-center">Catégorie</th>
                                <th className="p-4 text-center">Quantité</th>
                                <th className="p-4 text-center">Prix Vente</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {produits.map(p => (
                                <tr key={p.id} className="hover:bg-indigo-50/30 transition-colors group">
                                    <td className="p-4 font-bold text-gray-800">{p.nom}</td>
                                    <td className="p-4 text-center text-xs text-gray-500 font-medium">{p.categorie}</td>
                                    <td className="p-4 text-center">
                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black ${p.quantite <= p.seuil_alerte ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-green-100 text-green-600'}`}>
                                            {p.quantite} UNITS
                                        </span>
                                    </td>
                                    <td className="p-4 text-center font-mono font-bold text-indigo-600">{p.prix_unitaire} DH</td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button onClick={() => openEditModal(p)} className="text-blue-500 hover:text-blue-700 font-bold text-xs uppercase tracking-tighter transition">Modifier</button>
                                            <button onClick={() => { if(confirm('Supprimer ?')) router.delete(route('produits.destroy', p.id)) }} className="text-red-400 hover:text-red-600 font-bold text-xs uppercase tracking-tighter transition">Supprimer</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <form onSubmit={submit} className="p-8">
                    <h3 className="text-2xl font-black mb-6 text-gray-800 border-b pb-4">
                        {editMode ? ' Modifier le Produit' : ' Nouveau Produit'}
                    </h3>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-2">
                            <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Désignation</label>
                            <input type="text" className="w-full rounded-xl border-gray-200 focus:ring-indigo-500 shadow-sm" value={data.nom} onChange={e => setData('nom', e.target.value)} placeholder="Nom du produit..." />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Catégorie</label>
                            <select className="w-full rounded-xl border-gray-200 focus:ring-indigo-500 shadow-sm text-sm" value={data.categorie} onChange={e => setData('categorie', e.target.value)}>
                                <option value="Médicament">Médicament</option>
                                <option value="Matériel">Matériel</option>
                                <option value="Consommable">Consommable</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Quantité Actuelle</label>
                            <input type="number" className="w-full rounded-xl border-gray-200 focus:ring-indigo-500 shadow-sm" value={data.quantite} onChange={e => setData('quantite', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Prix Achat (DH)</label>
                            <input type="number" step="0.01" className="w-full rounded-xl border-gray-200 focus:ring-indigo-500 shadow-sm" value={data.prix_achat} onChange={e => setData('prix_achat', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Prix Vente (DH)</label>
                            <input type="number" step="0.01" className="w-full rounded-xl border-gray-200 focus:ring-indigo-500 shadow-sm" value={data.prix_unitaire} onChange={e => setData('prix_unitaire', e.target.value)} />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-4 border-t pt-6">
                        <button type="button" onClick={() => setShowModal(false)} className="text-gray-400 font-bold hover:text-gray-600 transition">Annuler</button>
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-black shadow-lg transition-all uppercase text-xs tracking-widest" disabled={processing}>
                            {editMode ? 'Sauvegarder' : 'Enregistrer'}
                        </button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}