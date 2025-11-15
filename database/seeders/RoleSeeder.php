<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            [
                'name' => 'Super Admin',
                'slug' => 'super_admin',
                'description' => 'Control total del sistema, gestión de usuarios y configuración',
                'permissions' => [
                    'manage_users',
                    'manage_roles',
                    'manage_projects',
                    'create_projects',
                    'edit_projects',
                    'delete_projects',
                    'approve_projects',
                    'view_projects',
                    'download_projects',
                    'manage_settings',
                ],
            ],
            [
                'name' => 'Administrador',
                'slug' => 'admin',
                'description' => 'Personal administrativo del instituto, gestiona contenido general',
                'permissions' => [
                    'manage_users',
                    'manage_projects',
                    'create_projects',
                    'edit_projects',
                    'delete_projects',
                    'approve_projects',
                    'view_projects',
                    'download_projects',
                ],
            ],
            [
                'name' => 'Manager',
                'slug' => 'manager',
                'description' => 'Docentes y profesores, revisan y aprueban proyectos de estudiantes',
                'permissions' => [
                    'create_projects',
                    'edit_projects',
                    'approve_projects',
                    'view_projects',
                    'download_projects',
                    'comment_projects',
                ],
            ],
            [
                'name' => 'Inspector',
                'slug' => 'inspector',
                'description' => 'Comité evaluador o revisores externos, audita calidad de proyectos',
                'permissions' => [
                    'view_projects',
                    'download_projects',
                    'comment_projects',
                ],
            ],
            [
                'name' => 'Usuario',
                'slug' => 'user',
                'description' => 'Estudiantes que suben sus proyectos de titulación e investigación',
                'permissions' => [
                    'create_projects',
                    'edit_own_projects',
                    'view_projects',
                    'download_projects',
                ],
            ],
            [
                'name' => 'Invitado',
                'slug' => 'guest',
                'description' => 'Público en general, acceso sin registro para consulta',
                'permissions' => [
                    'view_projects',
                    'download_projects',
                ],
            ],
        ];

        foreach ($roles as $roleData) {
            Role::updateOrCreate(
                ['slug' => $roleData['slug']],
                $roleData
            );
        }

        $this->command->info('✅ Roles creados exitosamente!');
    }
}
