import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import React from 'react';
import api from '@/lib/api';
import { useToast } from '@/components/toastProvider';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Proyectos',
        href: '/proyectos',
    },
];

export default function Proyectos() {
    const toast = useToast();
    const [projects, setProjects] = React.useState<Array<any>>([]);
    const [loading, setLoading] = React.useState(false);
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
    const [title, setTitle] = React.useState('');
    const [author, setAuthor] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [status, setStatus] = React.useState('En revisión');
    const [processing, setProcessing] = React.useState(false);

    // Helper para mostrar toast de forma segura
    const showToast = (message: string, type: 'success' | 'error') => {
        try {
            toast?.push(message, type);
        } catch (e) {
            console.log(message);
        }
    };

    React.useEffect(() => {
        fetchProjects();
    }, []);

    async function fetchProjects() {
        setLoading(true);
        setErrorMessage(null);
        try {
            const data = await api.apiJson('/api/projects');
            setProjects(data || []);
        } catch (err) {
            console.error(err);
            setErrorMessage('Error de red al cargar proyectos');
        } finally {
            setLoading(false);
        }
    }

    // use api.ensureCsrf via api.apiJson wrapper

    async function createProject(e: React.FormEvent) {
        e.preventDefault();
        if (processing) return;
        setProcessing(true);
        setErrorMessage(null);
        setSuccessMessage(null);
        try {
            await api.apiJson('/api/projects', {
                method: 'POST',
                body: JSON.stringify({ title, author, description, status }),
            });
            setTitle('');
            setAuthor('');
            setDescription('');
            setStatus('En revisión');
            setSuccessMessage('Proyecto creado correctamente.');
            setErrorMessage(null);
            showToast('Proyecto creado correctamente.', 'success');
            await fetchProjects();
        } catch (err) {
            console.error(err);
            const anyErr = err as any;
            // prefer validation messages
            if (anyErr && anyErr.data && anyErr.data.errors) {
                const first = Object.values(anyErr.data.errors)[0];
                setErrorMessage(Array.isArray(first) ? first[0] : (first as string));
            } else if (anyErr && anyErr.data && anyErr.data.message) {
                setErrorMessage(anyErr.data.message);
            } else if (anyErr && anyErr.message) {
                setErrorMessage(anyErr.message);
            } else {
                setErrorMessage('Error de red al crear proyecto');
            }
            setSuccessMessage(null);
            const errMsg = (anyErr && anyErr.data && anyErr.data.message) || (anyErr && anyErr.message) || 'Error de red al crear proyecto';
            showToast(errMsg, 'error');
        } finally {
            setProcessing(false);
        }
    }

    async function deleteProject(id: number) {
        if (!confirm('¿Eliminar proyecto?')) return;
        try {
            await api.apiJson(`/api/projects/${id}`, { method: 'DELETE' });
            await fetchProjects();
            setSuccessMessage('Proyecto eliminado correctamente.');
            setErrorMessage(null);
            showToast('Proyecto eliminado correctamente.', 'success');
        } catch (err) {
            console.error(err);
            setErrorMessage('Error eliminando proyecto');
            showToast('Error eliminando proyecto', 'error');
        }
    }

    async function changeStatus(id: number, status: string) {
        try {
            await api.apiJson(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify({ status }) });
            await fetchProjects();
            setSuccessMessage('Estado actualizado.');
            setErrorMessage(null);
            showToast('Estado actualizado.', 'success');
        } catch (err) {
            console.error(err);
            setErrorMessage('Error actualizando estado');
            showToast('Error actualizando estado', 'error');
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Proyectos" />

            <div className="p-4">
                {errorMessage && <div className="mb-3 text-sm text-red-400">{errorMessage}</div>}
                {successMessage && <div className="mb-3 text-sm text-green-400">{successMessage}</div>}
                <h2 className="text-xl font-semibold mb-4">Registrar nuevo proyecto</h2>
                <form onSubmit={createProject} className="space-y-2 max-w-xl">
                    <div>
                        <label className="block text-sm">Título</label>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full input" required disabled={processing} />
                    </div>
                    <div>
                        <label className="block text-sm">Autor</label>
                        <input value={author} onChange={(e) => setAuthor(e.target.value)} className="w-full input" disabled={processing} />
                    </div>
                    <div>
                        <label className="block text-sm">Descripción</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full textarea" disabled={processing} />
                    </div>
                    <div>
                        <label className="block text-sm">Estado</label>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full input" disabled={processing}>
                            <option>En revisión</option>
                            <option>Aprobado</option>
                            <option>Rechazado</option>
                        </select>
                    </div>
                    <div>
                        <button type="submit" className="btn btn-primary" disabled={processing}>{processing ? 'Procesando...' : 'Crear'}</button>
                    </div>
                </form>

                <hr className="my-6" />

                <h2 className="text-xl font-semibold mb-4">Proyectos ({projects.length})</h2>
                {loading ? (
                    <div>Cargando...</div>
                ) : (
                    <div className="space-y-3">
                        {projects.map((p: any) => (
                            <div key={p.id} className="p-3 border rounded flex items-start justify-between">
                                <div>
                                    <div className="font-medium">{p.title}</div>
                                    <div className="text-sm text-muted">{p.author}</div>
                                    <div className="mt-2 text-sm">{p.description}</div>
                                    <div className="mt-2">Estado: <strong>{p.status}</strong></div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <select value={p.status} onChange={(e) => changeStatus(p.id, e.target.value)} className="input">
                                        <option>En revisión</option>
                                        <option>Aprobado</option>
                                        <option>Rechazado</option>
                                    </select>
                                    <div className="flex gap-2">
                                        <a href={`/proyectos/${p.id}`} className="btn">Ver</a>
                                        <a href={`/proyectos/${p.id}/edit`} className="btn">Editar</a>
                                        <button onClick={() => deleteProject(p.id)} className="btn btn-danger">Eliminar</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
