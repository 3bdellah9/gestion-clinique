<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('factures', function (Blueprint $table) {
        $table->id();
        $table->foreignId('consultation_id')->constrained()->onDelete('cascade');        
        $table->string('numero_facture')->unique();
        $table->decimal('montant_total', 8, 2);
        $table->enum('statut_paiement', ['payé', 'en attente'])->default('en attente');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('factures');
    }
};
