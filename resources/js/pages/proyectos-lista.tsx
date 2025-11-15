import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { apiJson } from '@/lib/api';

interface Project {
    id: number;
    title: string;
    author: string;
    description: string;
    status: string;
    year: number;
    category: string;
    priority: string;
    budget: number;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Proyectos Lista',
        href: '/proyectos-lista',
    },
];

export default function ProyectosLista() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await apiJson('/api/projects');
                setProjects(data || []);
            } catch (err) {
                console.error('Error fetching projects:', err);
                setError('Error al cargar los proyectos');
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Lista de Proyectos" />
            
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Lista de Proyectos</h1>
                        <p className="text-muted-foreground">Vista simple de todos los proyectos</p>
                    </div>
                    <Button asChild>
                        <Link href="/proyectos/create">
                            Nuevo Proyecto
                        </Link>
                    </Button>
                </div>

                {loading && (
                    <Card>
                        <CardContent className="p-6">
                            <p>Cargando proyectos...</p>
                        </CardContent>
                    </Card>
                )}

                {error && (
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-red-500">{error}</p>
                        </CardContent>
                    </Card>
                )}

                {!loading && !error && (
                    <div className="grid gap-4">
                        {projects.length === 0 ? (
                            <Card>
                                <CardContent className="p-6">
                                    <p className="text-muted-foreground">No hay proyectos disponibles</p>
                                </CardContent>
                            </Card>
                        ) : (
                            projects.map((project) => (
                                <Card key={project.id}>
                                    <CardHeader>
                                        <CardTitle className="flex items-center justify-between">
                                            <span>{project.title}</span>
                                            <span className="text-sm font-normal text-muted-foreground">
                                                {project.year}
                                            </span>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <p className="text-sm">
                                                <strong>Autor:</strong> {project.author}
                                            </p>
                                            <p className="text-sm">
                                                <strong>Descripción:</strong> {project.description}
                                            </p>
                                            <div className="flex gap-4 text-sm">
                                                <span>
                                                    <strong>Estado:</strong> {project.status}
                                                </span>
                                                <span>
                                                    <strong>Prioridad:</strong> {project.priority}
                                                </span>
                                                <span>
                                                    <strong>Categoría:</strong> {project.category}
                                                </span>
                                            </div>
                                            <div className="flex gap-2 mt-4">
                                                <Button variant="outline" size="sm" asChild>
                                                    <Link href={`/proyectos/${project.id}`}>
                                                        Ver
                                                    </Link>
                                                </Button>
                                                <Button variant="outline" size="sm" asChild>
                                                    <Link href={`/proyectos/${project.id}/edit`}>
                                                        Editar
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
