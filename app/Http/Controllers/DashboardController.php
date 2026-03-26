<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Medecin;
use App\Models\Consultation;
use App\Models\RendezVous;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Data dyal l-Chart (Consultations f kol ch-har dyal had l-3am)
        // Kan-asta3mlo MONTH() bach n-groupiw o MONTHNAME() bach n-jibo smiya (Jan, Feb...)
        $chartData = Consultation::select(
            DB::raw('MONTHNAME(created_at) as month'),
            DB::raw('COUNT(*) as total'),
            DB::raw('MONTH(created_at) as month_num') // Month number bach n-ratbo bih s7i7
        )
        ->whereYear('created_at', date('Y'))
        ->groupBy('month_num', 'month')
        ->orderBy('month_num', 'asc')
        ->get();

        return Inertia::render('Dashboard', [
            'stats' => [
                'count_patients' => Patient::count(),
                'count_medecins' => Medecin::count(),
                'count_rdv' => RendezVous::count(),
                // DAROURI: Sift l-chart_data hna bach React i-welli i-chofha
                'chart_data' => $chartData, 
                'total_revenue' => Consultation::sum('prix'), // Zidha bach t-khdem l-Card d revenue
                'upcoming_rdv' => RendezVous::with(['patient', 'medecin'])
                                    ->where('date_rdv', '>=', now())
                                    ->orderBy('date_rdv', 'asc')
                                    ->take(5)
                                    ->get(),
                'top_medecins' => Medecin::with('specialite')
                    ->withCount('rendezvouses')
                    ->orderBy('rendezvouses_count', 'desc')
                    ->take(5)
                    ->get(),
            ]
        ]);
    }
}