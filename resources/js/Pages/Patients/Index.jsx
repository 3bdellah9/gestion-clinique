import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Index({ auth, patients }) {
    const userRole = auth.user.role;
    const canCreate = userRole === "admin" || userRole === "accueil";

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-black text-2xl text-slate-800 tracking-tight">
                        Gestion des Patients
                    </h2>
                    {canCreate && (
                        <Link
                            href={route("patients.create")}
                            className="inline-flex items-center px-5 py-2.5 bg-indigo-600 border border-transparent rounded-xl font-black text-xs text-white uppercase tracking-widest hover:bg-indigo-700 active:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all shadow-lg shadow-indigo-200"
                        >
                            + Nouveau Patient
                        </Link>
                    )}
                </div>
            }
        >
            <Head title="Patients" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                                Total Patients
                            </p>
                            <p className="text-3xl font-black text-slate-800">
                                {patients.length}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm border border-slate-100 sm:rounded-3xl">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-6 py-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                                        Informations Patient
                                    </th>
                                    <th className="px-6 py-4 text-slate-400 text-[11px] font-black uppercase tracking-widest text-center">
                                        Contact
                                    </th>
                                    <th className="px-6 py-4 text-slate-400 text-[11px] font-black uppercase tracking-widest text-center">
                                        Dernière Activité
                                    </th>
                                    {canCreate && (
                                        <th className="px-6 py-4 text-slate-400 text-[11px] font-black uppercase tracking-widest text-right">
                                            Actions
                                        </th>
                                    )}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {patients.map((patient) => (
                                    <tr
                                        key={patient.id}
                                        className="hover:bg-indigo-50/30 transition-colors group"
                                    >
                                        <td className="px-6 py-5">
                                            <Link
                                                href={route(
                                                    "patients.show",
                                                    patient.id,
                                                )}
                                                className="flex items-center group/name"
                                            >
                                                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm mr-4">
                                                    {patient.nom[0]}
                                                    {patient.prenom[0]}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-800 group-hover/name:text-indigo-600 transition-colors">
                                                        {patient.nom}{" "}
                                                        {patient.prenom}
                                                    </div>
                                                    <div className="text-[11px] text-slate-400 font-medium tracking-tight">
                                                        Voir le dossier complet
                                                        →
                                                    </div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                                                {patient.telephone || "---"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <div className="text-xs font-bold text-slate-500">
                                                {new Date(
                                                    patient.updated_at,
                                                ).toLocaleDateString("fr-FR", {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                })}
                                            </div>
                                        </td>
                                        {canCreate && (
                                            <td className="px-6 py-5 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Link
                                                        href={route(
                                                            "patients.edit",
                                                            patient.id,
                                                        )}
                                                        className="p-2 text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                                                        title="Modifier"
                                                    >
                                                        <svg
                                                            className="w-5 h-5"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="2"
                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                            />
                                                        </svg>
                                                    </Link>
                                                    <button
                                                        className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                                        title="Supprimer"
                                                    >
                                                        <svg
                                                            className="w-5 h-5"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="2"
                                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                            />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {patients.length === 0 && (
                            <div className="py-20 text-center">
                                <div className="text-slate-300 mb-4">
                                    <svg
                                        className="w-16 h-16 mx-auto"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <p className="text-slate-500 font-bold">
                                    Aucun patient trouvé.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
