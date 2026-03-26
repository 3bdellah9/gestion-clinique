<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void {
    Schema::create('consultations', function (Blueprint $table) {
        $table->id();
        $table->foreignId('rendez_vous_id')->constrained()->onDelete('cascade');
        $table->text('notes_medicales'); // Chno fih l-mrid
        $table->decimal('prix', 8, 2);   // Bach n-bdaw l-facturation
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('consultations');
    }
};
