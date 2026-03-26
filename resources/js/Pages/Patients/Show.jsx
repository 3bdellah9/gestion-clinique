import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ auth, patient }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-black text-2xl text-slate-800 tracking-tight">
                         Fiche Patient: {patient.nom} {patient.prenom}
                    </h2>
                    <Link
                        href={route('patients.index')}
                        className="text-slate-400 hover:text-slate-600 font-bold text-sm"
                    >
                        ← Retour à la liste
                    </Link>
                </div>
            }
        >
            <Head title={`Fiche de ${patient.nom}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-xl sm:rounded-3xl border border-slate-100 overflow-hidden">
                        
                        <div className="bg-indigo-600 p-8 text-white flex items-center gap-6">
                            <div className="h-24 w-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl font-black">
                                {patient.nom[0]}{patient.prenom[0]}
                            </div>
                            <div>
                                <h3 className="text-3xl font-black">{patient.nom} {patient.prenom}</h3>
                                <p className="opacity-80 font-medium italic">Patient ID: #{patient.id.toString().padStart(4, '0')}</p>
                            </div>
                        </div>

                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Date de Naissance</label>
                                    <p className="text-slate-800 font-bold text-lg">
                                        {patient.date_naissance ? new Date(patient.date_naissance).toLocaleDateString('fr-FR') : 'Non spécifiée'}
                                    </p>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Téléphone</label>
                                    <p className="text-indigo-600 font-black text-lg underline">{patient.telephone || 'Aucun numéro'}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Couverture Médicale</label>
                                    <span className={`inline-block px-4 py-1.5 rounded-xl font-black text-xs uppercase ${patient.num_assurance === 'Sans' ? 'bg-slate-100 text-slate-500' : 'bg-green-100 text-green-600'}`}>
                                        {patient.num_assurance || 'Non renseigné'}
                                    </span>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Dossier créé le</label>
                                    <p className="text-slate-600 font-medium">
                                        {new Date(patient.created_at).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="bg-slate-50 p-6 flex justify-end gap-4 border-t border-slate-100">
                            
                            <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                                <Link 
                                href={route('patients.edit', patient.id)}
                            >
                               Modifier la fiche
                            </Link>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}