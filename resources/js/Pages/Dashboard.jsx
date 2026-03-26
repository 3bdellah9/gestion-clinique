import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, 
    Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';

export default function Dashboard({ auth, stats }) {
    const userRole = auth.user.role;
    
    // Al-wan khassa b l-charts
    const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-black text-2xl text-gray-800 tracking-tight">
                    🚀 Tableau de Bord Clinique
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    
                    {/* 1. Stat Cards - Design m-namma */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { label: 'Total Patients', value: stats.count_patients, color: 'border-blue-500', href: "patients.index", icon: '👤' },
                            { label: 'Médecins', value: stats.count_medecins, color: 'border-green-500', href: "medecins.index", icon: '🩺' },
                            { label: 'Rendez-vous', value: stats.count_rdv, color: 'border-purple-500', href: "rendezvous.index", icon: '📅' },
                        ].map((card, i) => (
                            <Link key={i} href={route(card.href)} className={`bg-white p-6 rounded-2xl shadow-sm border-l-4 ${card.color} hover:shadow-md transition-all transform hover:-translate-y-1`}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest">{card.label}</h3>
                                        <p className="text-3xl font-black text-gray-800 mt-1">{card.value}</p>
                                    </div>
                                    <span className="text-2xl">{card.icon}</span>
                                </div>
                            </Link>
                        ))}

                        {["admin", "direction", "comptable"].includes(userRole) && (
                            <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-red-600">
                                <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest">Chiffre d'Affaire</h3>
                                <p className="text-3xl font-black text-red-600 mt-1">{stats.total_revenue || 0} <span className="text-sm">DH</span></p>
                            </div>
                        )}
                    </div>

                    {/* 2. Charts Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Area Chart - Activité Mensuelle */}
                        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-black text-gray-800 mb-6 flex items-center gap-2">📈 Flux des Consultations</h3>
                            <div className="h-[300px] w-full min-h-[300px]"> {/* Zid min-h bach Recharts ma-it-wedderch */}
    <ResponsiveContainer width="100%" height="100%">
        {/* T-akked dima mn stats.chart_data */}
        <AreaChart 
            data={stats.chart_data && stats.chart_data.length > 0 ? stats.chart_data : [{month: 'Aucun', total: 0}]}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
            <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
            <Tooltip />
            <Area 
                type="monotone" 
                dataKey="total" 
                stroke="#4F46E5" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorTotal)" 
            />
        </AreaChart>
    </ResponsiveContainer>
</div>
                        </div>

                        {/* Bar Chart - Top Médecins */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-black text-gray-800 mb-6">🏆 Performance Médecins</h3>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={stats.top_medecins || []} layout="vertical">
                                        <XAxis type="number" hide />
                                        <YAxis dataKey="nom" type="category" axisLine={false} tickLine={false} width={80} style={{fontSize: '12px', fontWeight: 'bold'}} />
                                        <Tooltip cursor={{fill: 'transparent'}} />
                                        <Bar dataKey="rendezvouses_count" radius={[0, 10, 10, 0]} barSize={20}>
                                            {(stats.top_medecins || []).map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* 3. Prochains RDV Table */}
                    <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100">
                        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="text-lg font-black text-gray-800">📅 Prochains Rendez-vous</h3>
                            <Link href={route('rendezvous.index')} className="text-indigo-600 text-sm font-bold hover:underline">Voir tout →</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="p-4 font-black">Patient</th>
                                        <th className="p-4 font-black">Médecin</th>
                                        <th className="p-4 font-black">Date & Heure</th>
                                        <th className="p-4 font-black text-center">Statut</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {stats.upcoming_rdv.length > 0 ? (
                                        stats.upcoming_rdv.map((rdv) => (
                                            <tr key={rdv.id} className="hover:bg-indigo-50/30 transition">
                                                <td className="p-4 font-bold text-gray-700">{rdv.patient?.nom}</td>
                                                <td className="p-4 text-indigo-600 font-medium">Dr. {rdv.medecin?.nom}</td>
                                                <td className="p-4 text-sm text-gray-500">
                                                    {new Date(rdv.date_rdv).toLocaleString("fr-FR", { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                                </td>
                                                <td className="p-4 text-center">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${rdv.statut === "confirmé" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                                        {rdv.statut}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="4" className="p-8 text-center text-gray-400">Aucun rendez-vous prévu.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}