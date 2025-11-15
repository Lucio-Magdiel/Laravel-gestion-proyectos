import { useEffect, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import proyectos from '@/routes/proyectos';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Proyectos',
        href: '/proyectos-simple',
    },
];

// Helper functions
const formatDate = (date: string) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('es-ES');
};

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD'
    }).format(amount || 0);
};

export default function ProyectosSimple() {
    const { auth } = usePage().props as any;
    const userRoles = auth?.roles || [];
    
    // Verificar permisos
    const canCreate = userRoles.some((role: string) => ['super_admin', 'admin', 'manager', 'user'].includes(role));
    const canEdit = userRoles.some((role: string) => ['super_admin', 'admin', 'manager', 'user'].includes(role));
    const canDelete = userRoles.some((role: string) => ['super_admin', 'admin', 'manager'].includes(role));
    
    const [projects, setProjects] = useState<any[]>([]);
    const [filteredProjects, setFilteredProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('Todas las categorías');
    const [filterYear, setFilterYear] = useState('Todos los años');
    const [filterStatus, setFilterStatus] = useState('Todos los estados');
    const [filterPriority, setFilterPriority] = useState('Todas las prioridades');
    const [sortBy, setSortBy] = useState('Fecha creación');

    useEffect(() => {
        fetch('/api/projects')
            .then(res => res.json())
            .then(data => {
                setProjects(data || []);
                setFilteredProjects(data || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // Apply filters
    useEffect(() => {
        let filtered = [...projects];

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(p => 
                p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Category filter
        if (filterCategory !== 'Todas las categorías') {
            filtered = filtered.filter(p => p.category === filterCategory);
        }

        // Year filter
        if (filterYear !== 'Todos los años') {
            filtered = filtered.filter(p => p.year?.toString() === filterYear);
        }

        // Status filter
        if (filterStatus !== 'Todos los estados') {
            filtered = filtered.filter(p => p.status === filterStatus);
        }

        // Priority filter
        if (filterPriority !== 'Todas las prioridades') {
            filtered = filtered.filter(p => p.priority === filterPriority);
        }

        // Sorting
        switch (sortBy) {
            case 'Fecha creación':
                filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
                break;
            case 'Título':
                filtered.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'Año':
                filtered.sort((a, b) => (b.year || 0) - (a.year || 0));
                break;
        }

        setFilteredProjects(filtered);
    }, [projects, searchTerm, filterCategory, filterYear, filterStatus, filterPriority, sortBy]);

    // Get unique values for filters
    const categories = ['Todas las categorías', ...Array.from(new Set(projects.map(p => p.category).filter(Boolean)))];
    const years = ['Todos los años', ...Array.from(new Set(projects.map(p => p.year).filter(Boolean))).sort((a, b) => b - a)];
    const statuses = ['Todos los estados', ...Array.from(new Set(projects.map(p => p.status).filter(Boolean)))];
    const priorities = ['Todas las prioridades', ...Array.from(new Set(projects.map(p => p.priority).filter(Boolean)))];

    const clearFilters = () => {
        setSearchTerm('');
        setFilterCategory('Todas las categorías');
        setFilterYear('Todos los años');
        setFilterStatus('Todos los estados');
        setFilterPriority('Todas las prioridades');
        setSortBy('Fecha creación');
    };

    const getStatusClass = (status: string) => {
        const classes = {
            'Aprobado': 'status-approved',
            'En revisión': 'status-pending',
            'Rechazado': 'status-rejected',
            'Pendiente': 'status-review'
        };
        return classes[status as keyof typeof classes] || 'status-review';
    };

    const getPriorityClass = (priority: string) => {
        const classes = {
            'Baja': 'priority-low',
            'Media': 'priority-medium',
            'Alta': 'priority-high',
            'Urgente': 'priority-urgent'
        };
        return classes[priority as keyof typeof classes] || 'priority-medium';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Proyectos" />
            
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Proyectos ({filteredProjects.length} de {projects.length})</h1>
                        <p className="text-muted-foreground">Gestiona y visualiza todos tus proyectos</p>
                    </div>
                    {canCreate && (
                        <Button asChild>
                            <Link href={proyectos.create.debug()}>
                                <Plus className="h-4 w-4 mr-2" />
                                Nuevo Proyecto
                            </Link>
                        </Button>
                    )}
                </div>

                {/* Filters */}
                <div className="filter-container">
                    <div className="flex items-center gap-2 mb-4">
                        <Filter className="h-5 w-5 text-muted-foreground" />
                        <h2 className="text-lg font-semibold">Filtros</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                        {/* Search */}
                        <div className="lg:col-span-2">
                            <label className="block text-sm font-medium mb-2">
                                <Search className="inline h-4 w-4 mr-1" />
                                Buscar proyectos...
                            </label>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Título, autor o descripción"
                                className="filter-input-search w-full"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Categoría</label>
                            <select 
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="filter-select w-full"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Year */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Año</label>
                            <select 
                                value={filterYear}
                                onChange={(e) => setFilterYear(e.target.value)}
                                className="filter-select w-full"
                            >
                                {years.map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Estado</label>
                            <select 
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="filter-select w-full"
                            >
                                {statuses.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>

                        {/* Priority */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Prioridad</label>
                            <select 
                                value={filterPriority}
                                onChange={(e) => setFilterPriority(e.target.value)}
                                className="filter-select w-full"
                            >
                                {priorities.map(priority => (
                                    <option key={priority} value={priority}>{priority}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">Ordenar por:</label>
                            <select 
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="filter-select"
                            >
                                <option>Fecha creación</option>
                                <option>Título</option>
                                <option>Año</option>
                            </select>
                        </div>
                        <Button variant="outline" onClick={clearFilters} className="filter-button">
                            Limpiar filtros
                        </Button>
                    </div>
                </div>

                {/* Projects Grid */}
                {loading ? (
                    <div className="project-card">
                        <p className="text-center py-8">Cargando proyectos...</p>
                    </div>
                ) : filteredProjects.length === 0 ? (
                    <div className="project-card">
                        <p className="text-center py-8 text-muted-foreground">No se encontraron proyectos con los filtros seleccionados</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project) => (
                            <div key={project.id} className="project-card">
                                {/* Header */}
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold mb-2 line-clamp-2">{project.title}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Autor: {project.author}
                                    </p>
                                    {project.category && (
                                        <span className="inline-block mt-2 px-2 py-1 text-xs rounded bg-primary/10 text-primary">
                                            {project.category}
                                        </span>
                                    )}
                                </div>

                                {/* Status and Priority */}
                                <div className="flex gap-2 mb-4">
                                    <span className={`project-status ${getStatusClass(project.status)}`}>
                                        {project.status}
                                    </span>
                                    <span className={`priority ${getPriorityClass(project.priority)}`}>
                                        {project.priority}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-sm mb-4 line-clamp-2">
                                    {project.description || 'Sin descripción'}
                                </p>

                                {/* Metadata */}
                                <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                                    <div>
                                        <div className="project-date-label">Inicio:</div>
                                        <div className="project-date">{formatDate(project.start_date)}</div>
                                    </div>
                                    <div>
                                        <div className="project-date-label">Fin:</div>
                                        <div className="project-date">{formatDate(project.end_date)}</div>
                                    </div>
                                    <div>
                                        <div className="project-date-label">Año:</div>
                                        <div className="project-year">{project.year}</div>
                                    </div>
                                    <div>
                                        <div className="project-date-label">Presupuesto:</div>
                                        <div className="project-budget">
                                            {formatCurrency(project.budget)}
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className={`grid gap-2 ${canEdit && canDelete ? 'grid-cols-3' : canEdit ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                    <Link href={`/proyectos/${project.id}`} className="action-button action-button-view">
                                        Ver
                                    </Link>
                                    {canEdit && (
                                        <Link href={`/proyectos/${project.id}/edit`} className="action-button action-button-edit">
                                            Editar
                                        </Link>
                                    )}
                                    {canDelete && (
                                        <button 
                                            onClick={() => {
                                                if (confirm('¿Eliminar proyecto?')) {
                                                    fetch(`/api/projects/${project.id}`, { method: 'DELETE' })
                                                        .then(() => {
                                                            setProjects(projects.filter(p => p.id !== project.id));
                                                        })
                                                        .catch(err => console.error(err));
                                                }
                                            }}
                                            className="action-button action-button-delete"
                                        >
                                            Eliminar
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
