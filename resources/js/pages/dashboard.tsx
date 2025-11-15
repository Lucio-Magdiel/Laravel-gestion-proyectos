import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import proyectos from '@/routes/proyectos';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { apiJson } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { FolderOpen, Plus, TrendingUp, DollarSign, CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react';

interface Project {
    id: number;
    title: string;
    author: string;
    description: string;
    status: string;
    year: number;
    category: string;
    priority: string;
    start_date: string;
    end_date: string;
    budget: number;
    created_at: string;
    updated_at: string;
}

interface DashboardStats {
    totalProjects: number;
    totalBudget: number;
    statusCounts: { [key: string]: number };
    priorityCounts: { [key: string]: number };
    recentProjects: Project[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const projects: Project[] = await apiJson('/api/projects') || [];

                const statusCounts = projects.reduce((acc, project) => {
                    acc[project.status] = (acc[project.status] || 0) + 1;
                    return acc;
                }, {} as { [key: string]: number });

                const priorityCounts = projects.reduce((acc, project) => {
                    acc[project.priority] = (acc[project.priority] || 0) + 1;
                    return acc;
                }, {} as { [key: string]: number });

                const totalBudget = projects.reduce((sum, project) => {
                    const budget = Number(project.budget) || 0;
                    return sum + budget;
                }, 0);

                const recentProjects = projects
                    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
                    .slice(0, 3);

                setStats({
                    totalProjects: projects.length,
                    totalBudget,
                    statusCounts,
                    priorityCounts,
                    recentProjects,
                });
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Aprobado':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'En revisión':
                return <Clock className="h-4 w-4 text-yellow-500" />;
            case 'Rechazado':
                return <XCircle className="h-4 w-4 text-red-500" />;
            default:
                return <Clock className="h-4 w-4 text-gray-500" />;
        }
    };

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'Urgente':
                return <AlertTriangle className="h-4 w-4 text-red-500" />;
            case 'Alta':
                return <TrendingUp className="h-4 w-4 text-orange-500" />;
            case 'Media':
                return <Clock className="h-4 w-4 text-yellow-500" />;
            case 'Baja':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            default:
                return <Clock className="h-4 w-4 text-gray-500" />;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                        <p className="text-muted-foreground">Resumen general de proyectos</p>
                    </div>
                    <Button asChild>
                        <Link href={proyectos.create.debug()}>
                            <Plus className="h-4 w-4 mr-2" />
                            Nuevo Proyecto
                        </Link>
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {/* Total Projects */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Proyectos</CardTitle>
                            <FolderOpen className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <Skeleton className="h-8 w-16" />
                            ) : (
                                <div className="text-2xl font-bold">{stats?.totalProjects || 0}</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Total Budget */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Presupuesto Total</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <Skeleton className="h-8 w-24" />
                            ) : (
                                <div className="text-2xl font-bold">{formatCurrency(stats?.totalBudget || 0)}</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Approved Projects */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Proyectos Aprobados</CardTitle>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <Skeleton className="h-8 w-16" />
                            ) : (
                                <div className="text-2xl font-bold">{stats?.statusCounts['Aprobado'] || 0}</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Pending Projects */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">En Revisión</CardTitle>
                            <Clock className="h-4 w-4 text-yellow-500" />
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <Skeleton className="h-8 w-16" />
                            ) : (
                                <div className="text-2xl font-bold">{stats?.statusCounts['En revisión'] || 0}</div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Status and Priority Breakdown */}
                <div className="grid gap-4 md:grid-cols-2">
                    {/* Status Breakdown */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Estado de Proyectos</CardTitle>
                            <CardDescription>Distribución por estado</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {loading ? (
                                <>
                                    <Skeleton className="h-6 w-full" />
                                    <Skeleton className="h-6 w-full" />
                                    <Skeleton className="h-6 w-full" />
                                </>
                            ) : (
                                Object.entries(stats?.statusCounts || {}).map(([status, count]) => (
                                    <div key={status} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {getStatusIcon(status)}
                                            <span className="text-sm font-medium">{status}</span>
                                        </div>
                                        <Badge variant="secondary">{count}</Badge>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    {/* Priority Breakdown */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Prioridad de Proyectos</CardTitle>
                            <CardDescription>Distribución por prioridad</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {loading ? (
                                <>
                                    <Skeleton className="h-6 w-full" />
                                    <Skeleton className="h-6 w-full" />
                                    <Skeleton className="h-6 w-full" />
                                </>
                            ) : (
                                Object.entries(stats?.priorityCounts || {}).map(([priority, count]) => (
                                    <div key={priority} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {getPriorityIcon(priority)}
                                            <span className="text-sm font-medium">{priority}</span>
                                        </div>
                                        <Badge variant="secondary">{count}</Badge>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Projects */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Proyectos Recientes</CardTitle>
                            <CardDescription>Últimos proyectos actualizados</CardDescription>
                        </div>
                        <Button variant="outline" asChild>
                            <Link href={proyectos.debug()}>
                                Ver Todos
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="space-y-4">
                                <Skeleton className="h-16 w-full" />
                                <Skeleton className="h-16 w-full" />
                                <Skeleton className="h-16 w-full" />
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {stats?.recentProjects.map((project) => (
                                    <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium truncate">{project.title}</h4>
                                            <p className="text-sm text-muted-foreground truncate">{project.author}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <Badge variant="outline">{project.category}</Badge>
                                                <Badge variant="outline">{project.year}</Badge>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {getStatusIcon(project.status)}
                                            <span className="text-sm">{project.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
