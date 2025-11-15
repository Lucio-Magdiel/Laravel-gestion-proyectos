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
        Schema::table('projects', function (Blueprint $table) {
            $table->year('year')->nullable()->after('description');
            $table->string('category')->nullable()->after('year');
            $table->enum('priority', ['Baja', 'Media', 'Alta', 'Urgente'])->default('Media')->after('category');
            $table->date('start_date')->nullable()->after('priority');
            $table->date('end_date')->nullable()->after('start_date');
            $table->decimal('budget', 10, 2)->nullable()->after('end_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn([
                'year',
                'category',
                'priority',
                'start_date',
                'end_date',
                'budget'
            ]);
        });
    }
};