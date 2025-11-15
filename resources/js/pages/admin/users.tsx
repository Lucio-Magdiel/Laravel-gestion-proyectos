import AppLayout from '@/layouts/app-layout';
import { Head, usePage, router } from '@inertiajs/react';
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Shield, UserCheck, UserX, Ban, Trash2, CheckCircle } from 'lucide-react';

interface Role {
    id: number;
    name: string;
    slug: string;
    description: string;
    permissions: string[];
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
    suspended: boolean;
    suspended_at: string | null;
}

interface PageProps extends Record<string, unknown> {
    users: User[];
    roles: Role[];
}

const getRoleBadgeColor = (slug: string) => {
    const colors: Record<string, string> = {
        super_admin: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-300',
        admin: 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300',
        manager: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300',
        inspector: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300',
        user: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300',
        guest: 'bg-gray-100 text-gray-800 dark:bg-gray-500/20 dark:text-gray-300',
    };
    return colors[slug] || 'bg-gray-100 text-gray-800';
};

export default function AdminUsers() {
    const { users, roles } = usePage<PageProps>().props;
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (user: User) => {
        setSelectedUser(user);
        setSelectedRoles(user.roles.map(r => r.slug));
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedUser(null);
        setSelectedRoles([]);
    };

    const toggleRole = (roleSlug: string) => {
        setSelectedRoles(prev =>
            prev.includes(roleSlug)
                ? prev.filter(r => r !== roleSlug)
                : [...prev, roleSlug]
        );
    };

    const handleSaveRoles = () => {
        if (!selectedUser) return;

        router.post(`/admin/users/${selectedUser.id}/roles/sync`, 
            { role_slugs: selectedRoles },
            {
                onSuccess: () => {
                    closeModal();
                },
                onError: () => {
                    alert('Error al actualizar roles');
                }
            }
        );
    };

    const handleSuspend = (user: User) => {
        if (confirm(`¿Estás seguro de que quieres suspender a ${user.name}?`)) {
            router.post(`/admin/users/${user.id}/suspend`);
        }
    };

    const handleUnsuspend = (user: User) => {
        if (confirm(`¿Estás seguro de que quieres reactivar a ${user.name}?`)) {
            router.post(`/admin/users/${user.id}/unsuspend`);
        }
    };

    const handleDelete = (user: User) => {
        if (confirm(`⚠️ ¿Estás SEGURO de que quieres ELIMINAR permanentemente a ${user.name}?\n\nEsta acción NO se puede deshacer.`)) {
            router.delete(`/admin/users/${user.id}`);
        }
    };

    return (
        <AppLayout>
            <Head title="Gestión de Usuarios y Roles" />

            <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    <div>
                        <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Administra roles y permisos de los usuarios del sistema
                        </p>
                    </div>
                </div>

                {/* Leyenda de roles */}
                <Card className="p-4 mb-6 bg-white dark:bg-white/5 dark:border-white/10">
                    <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <h3 className="font-semibold">Roles del Sistema</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {roles.map(role => (
                            <div key={role.id} className="flex items-start gap-2 p-2 bg-gray-50 dark:bg-white/5 rounded-md">
                                <Badge className={getRoleBadgeColor(role.slug)}>
                                    {role.name}
                                </Badge>
                                <p className="text-xs text-gray-600 dark:text-gray-400">
                                    {role.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Lista de usuarios */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {users.map(user => (
                        <Card key={user.id} className={`p-4 hover:shadow-lg transition-shadow ${
                            user.suspended 
                                ? 'bg-red-50 dark:bg-red-900/10 border-red-300 dark:border-red-500/30' 
                                : 'bg-white dark:bg-white/5 dark:border-white/10'
                        }`}>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-lg">{user.name}</h3>
                                        {user.suspended && (
                                            <Badge className="bg-red-500 text-white text-xs">
                                                Suspendido
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                                </div>
                                {user.suspended ? (
                                    <Ban className="w-5 h-5 text-red-600 dark:text-red-400" />
                                ) : (
                                    <UserCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
                                )}
                            </div>

                            <div className="mb-3">
                                <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                                    Roles asignados:
                                </p>
                                <div className="flex flex-wrap gap-1">
                                    {user.roles.length > 0 ? (
                                        user.roles.map(role => (
                                            <Badge key={role.id} className={getRoleBadgeColor(role.slug)}>
                                                {role.name}
                                            </Badge>
                                        ))
                                    ) : (
                                        <span className="text-xs text-gray-500 dark:text-gray-500">
                                            Sin roles asignados
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Button
                                    onClick={() => openModal(user)}
                                    className="w-full h-9 bg-blue-500/20 hover:bg-blue-500/30 dark:bg-blue-400/20 dark:hover:bg-blue-400/30 text-blue-700 dark:text-blue-300 border border-blue-300/50 dark:border-blue-400/30 text-sm shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                                >
                                    <Shield className="w-3.5 h-3.5 mr-1.5" />
                                    Gestionar Roles
                                </Button>

                                <div className="flex gap-2">
                                    {user.suspended ? (
                                        <Button
                                            onClick={() => handleUnsuspend(user)}
                                            className="flex-1 h-8 bg-emerald-500/20 hover:bg-emerald-500/30 dark:bg-emerald-400/20 dark:hover:bg-emerald-400/30 text-emerald-700 dark:text-emerald-300 border border-emerald-300/50 dark:border-emerald-400/30 text-xs shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                                        >
                                            <CheckCircle className="w-3 h-3 mr-1" />
                                            Reactivar
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={() => handleSuspend(user)}
                                            className="flex-1 h-8 bg-amber-500/20 hover:bg-amber-500/30 dark:bg-amber-400/20 dark:hover:bg-amber-400/30 text-amber-700 dark:text-amber-300 border border-amber-300/50 dark:border-amber-400/30 text-xs shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                                        >
                                            <Ban className="w-3 h-3 mr-1" />
                                            Suspender
                                        </Button>
                                    )}
                                    
                                    <Button
                                        onClick={() => handleDelete(user)}
                                        className="flex-1 h-8 bg-rose-500/20 hover:bg-rose-500/30 dark:bg-rose-400/20 dark:hover:bg-rose-400/30 text-rose-700 dark:text-rose-300 border border-rose-300/50 dark:border-rose-400/30 text-xs shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                                    >
                                        <Trash2 className="w-3 h-3 mr-1" />
                                        Eliminar
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Modal para asignar roles */}
            {isModalOpen && selectedUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="max-w-lg w-full p-6 bg-white dark:bg-gray-800 dark:border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold">Gestionar Roles</h2>
                            <button onClick={closeModal} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                                ✕
                            </button>
                        </div>

                        <div className="mb-4">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Usuario: <strong>{selectedUser.name}</strong>
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Email: {selectedUser.email}
                            </p>
                        </div>

                        <div className="space-y-2 mb-6">
                            {roles.map(role => (
                                <label
                                    key={role.id}
                                    className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-white/5 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedRoles.includes(role.slug)}
                                        onChange={() => toggleRole(role.slug)}
                                        className="mt-1"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Badge className={getRoleBadgeColor(role.slug)}>
                                                {role.name}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">
                                            {role.description}
                                        </p>
                                    </div>
                                </label>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <Button
                                onClick={handleSaveRoles}
                                className="flex-1 h-10 bg-emerald-500/20 hover:bg-emerald-500/30 dark:bg-emerald-400/20 dark:hover:bg-emerald-400/30 text-emerald-700 dark:text-emerald-300 border border-emerald-300/50 dark:border-emerald-400/30 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                            >
                                Guardar Cambios
                            </Button>
                            <Button
                                onClick={closeModal}
                                className="flex-1 h-10 bg-slate-500/20 hover:bg-slate-500/30 dark:bg-slate-400/20 dark:hover:bg-slate-400/30 text-slate-700 dark:text-slate-300 border border-slate-300/50 dark:border-slate-400/30 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                            >
                                Cancelar
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </AppLayout>
    );
}
