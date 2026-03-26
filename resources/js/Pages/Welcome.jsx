import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Bienvenue - Clinique" />
            
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full -ml-48 -mt-48 opacity-40 blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100 rounded-full -mr-48 -mb-48 opacity-40 blur-3xl"></div>

                <div className="z-10 w-full max-w-md px-6 text-center">
                    <div className="mb-8">
                        <img 
                            src="/images/logo.png" 
                            alt="Logo Clinique" 
                            className="h-32 mx-auto object-contain drop-shadow-xl"
                        />
                    </div>

                    <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                        <h1 className="text-2xl font-black text-gray-800 uppercase tracking-tight mb-2">
                            Clinique
                        </h1>
                        <p className="text-gray-500 text-sm mb-8 font-medium">
                            Portail de Gestion Médicale
                        </p>

                        <div className="flex flex-col gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
                                >
                                    Tableau de Bord 
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="w-full bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
                                    >
                                        Se Connecter 
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className="w-full bg-white text-blue-600 border-2 border-blue-600 px-6 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all"
                                    >
                                        Créer un Compte 
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    <p className="mt-10 text-gray-400 text-xs font-semibold uppercase tracking-widest">
                        © 2026 Clinique • Solution Sécurisée
                    </p>
                </div>
            </div>
        </>
    );
}