<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;

class AssignRolesToUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Asignar Super Admin al primer usuario
        $superAdmin = Role::where('slug', 'super_admin')->first();
        $firstUser = User::first();
        
        if ($firstUser && $superAdmin) {
            $firstUser->roles()->syncWithoutDetaching([$superAdmin->id]);
            $this->command->info("✅ Rol 'Super Admin' asignado a {$firstUser->name}");
        }

        // Asignar rol 'user' a todos los demás usuarios sin rol
        $userRole = Role::where('slug', 'user')->first();
        $usersWithoutRoles = User::doesntHave('roles')->get();

        foreach ($usersWithoutRoles as $user) {
            $user->roles()->attach($userRole->id);
            $this->command->info("✅ Rol 'Usuario' asignado a {$user->name}");
        }

        $this->command->info("\n🎉 Roles asignados exitosamente!");
    }
}
