<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;

class AssignSuperAdminToMagdiel extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $superAdmin = Role::where('slug', 'super_admin')->first();
        $magdiel = User::where('name', 'Magdiel')->first();
        
        if ($magdiel && $superAdmin) {
            $magdiel->roles()->syncWithoutDetaching([$superAdmin->id]);
            $this->command->info("✅ Rol 'Super Admin' asignado a {$magdiel->name} ({$magdiel->email})");
        } else {
            $this->command->error("❌ No se encontró el usuario Magdiel o el rol Super Admin");
        }
    }
}
