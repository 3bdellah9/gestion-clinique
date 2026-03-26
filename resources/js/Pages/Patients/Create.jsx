import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        nom: '',
        prenom: '',
        date_naissance: '',
        telephone: '',
        num_assurance: '', 
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('patients.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-800 leading-tight">✨ Nouveau Patient</h2>}
        >
            <Head title="Ajouter Patient" />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-xl sm:rounded-3xl border border-slate-100 p-8">
                        <form onSubmit={submit} className="space-y-6">
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-black uppercase text-slate-400 mb-2">Nom</label>
                                    <input type="text" value={data.nom} onChange={e => setData('nom', e.target.value)} className="w-full border-slate-200 rounded-xl focus:ring-indigo-500 shadow-sm" placeholder="Nom du patient" />
                                    {errors.nom && <div className="text-red-500 text-xs mt-1 font-bold">{errors.nom}</div>}
                                </div>
                                <div>
                                    <label className="block text-xs font-black uppercase text-slate-400 mb-2">Prénom</label>
                                    <input type="text" value={data.prenom} onChange={e => setData('prenom', e.target.value)} className="w-full border-slate-200 rounded-xl focus:ring-indigo-500 shadow-sm" placeholder="Prénom du patient" />
                                    {errors.prenom && <div className="text-red-500 text-xs mt-1 font-bold">{errors.prenom}</div>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-black uppercase text-slate-400 mb-2">Date de Naissance</label>
                                    <input type="date" value={data.date_naissance} onChange={e => setData('date_naissance', e.target.value)} className="w-full border-slate-200 rounded-xl focus:ring-indigo-500 shadow-sm" />
                                </div>
                                <div>
                                    <label className="block text-xs font-black uppercase text-slate-400 mb-2">Téléphone</label>
                                    <input type="text" value={data.telephone} onChange={e => setData('telephone', e.target.value)} className="w-full border-slate-200 rounded-xl focus:ring-indigo-500 shadow-sm" placeholder="06... / 05..." />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Organisme d'Assurance</label>
                                <select 
                                    value={data.num_assurance} 
                                    onChange={e => setData('num_assurance', e.target.value)} 
                                    className="w-full border-slate-200 rounded-xl focus:ring-indigo-500 shadow-sm text-sm"
                                >
                                    <option value="">-- Sélectionner une assurance --</option>
                                    <option value="Sans">Sans Assurance (Privé)</option>
                                    <option value="CNSS">CNSS</option>
                                    <option value="CNOPS">CNOPS</option>
                                    <option value="CNOPS">AMO</option>
                                    <option value="FAR">Mutuelle FAR</option>
                                    <option value="Autres">Autres</option>
                                </select>
                                <p className="mt-2 text-[10px] text-slate-400 italic">Choisissez l'organisme de couverture médicale du patient.</p>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-black shadow-lg shadow-indigo-100 transition-all uppercase text-xs tracking-widest disabled:opacity-50"
                                >
                                    {processing ? 'Enregistrement...' : 'Enregistrer le Patient'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}