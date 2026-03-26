import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ auth, patient }) {
    const { data, setData, put, processing, errors } = useForm({
        nom: patient.nom,
        prenom: patient.prenom,
        date_naissance: patient.date_naissance,
        telephone: patient.telephone,
        num_assurance: patient.num_assurance || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('patients.update', patient.id));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl">Modifier Patient</h2>}>
            <div className="py-12 flex justify-center">
                <form onSubmit={submit} className="bg-white p-6 shadow rounded w-full max-w-lg">
                    <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium">Nom</label>
                                    <input type="text" value={data.nom} onChange={e => setData('nom', e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
                                    {errors.nom && <div className="text-red-500 text-xs">{errors.nom}</div>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium">Prénom</label>
                                    <input type="text" value={data.prenom} onChange={e => setData('prenom', e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
                                    {errors.prenom && <div className="text-red-500 text-xs">{errors.prenom}</div>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium">Date de Naissance</label>
                                <input type="date" value={data.date_naissance} onChange={e => setData('date_naissance', e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium">Téléphone</label>
                                <input type="text" value={data.telephone} onChange={e => setData('telephone', e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium">N° Assurance (Optionnel)</label>
                                <input type="text" value={data.num_assurance} onChange={e => setData('num_assurance', e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
                            </div>
                    <button type="submit" disabled={processing} className="bg-blue-600 text-white px-4 py-2 rounded">Mettre à jour</button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}