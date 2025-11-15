import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import React from 'react';
import api from '@/lib/api';
import ToastProvider, { useToast } from '@/components/toastProvider';

// Component that uses toast inside a provider
function ShowProjectContent() {
    const { props } = usePage();
    const project = (props as any).project;
    const [processing, setProcessing] = React.useState(false);
    const toast = useToast(); // Now safe to use

    return (
        <div className="p-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">{project.title}</h1>
                <div className="flex items-center gap-2">
                    {project.year && (
                        <span className="text-sm bg-gray-100 dark:bg-gray-500/20 dark:text-gray-300 px-3 py-1 rounded-md font-medium">
                            {project.year}
                        </span>
                    )}
                    {project.category && (
                        <span className="text-sm bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300 px-3 py-1 rounded-md font-medium">
                            {project.category}
                        </span>
                    )}
                </div>
            </div>
            
            <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">Autor: {project.author || 'No especificado'}</div>
            
            <div className="mt-6">
                <h3 className="text-lg font-medium mb-2">Descripción</h3>
                <div className="p-4 bg-gray-50 dark:bg-white/5 dark:border dark:border-white/10 rounded-md whitespace-pre-wrap">{project.description || 'Sin descripción'}</div>
            </div>
            
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-white/5 dark:border dark:border-white/10 rounded-md">
                    <h3 className="font-medium mb-2">Estado</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.status === 'Aprobado' ? 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300' : 
                        project.status === 'Rechazado' ? 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300' : 
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300'
                    }`}>
                        {project.status}
                    </span>
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-white/5 dark:border dark:border-white/10 rounded-md">
                    <h3 className="font-medium mb-2">Prioridad</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.priority === 'Baja' ? 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300' : 
                        project.priority === 'Media' ? 'bg-gray-100 text-gray-800 dark:bg-gray-500/20 dark:text-gray-300' : 
                        project.priority === 'Alta' ? 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300' : 
                        'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300'
                    }`}>
                        {project.priority || 'No definida'}
                    </span>
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-white/5 dark:border dark:border-white/10 rounded-md">
                    <h3 className="font-medium mb-2">Presupuesto</h3>
                    {project.budget 
                        ? <span className="font-medium">${Number(project.budget).toLocaleString('es', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                        : <span className="text-gray-500">No especificado</span>
                    }
                </div>
            </div>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-white/5 dark:border dark:border-white/10 rounded-md">
                    <h3 className="font-medium mb-2">Fecha de inicio</h3>
                    {project.start_date 
                        ? <span>{new Date(project.start_date).toLocaleDateString()}</span>
                        : <span className="text-gray-500 dark:text-gray-400">No especificada</span>
                    }
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-white/5 dark:border dark:border-white/10 rounded-md">
                    <h3 className="font-medium mb-2">Fecha de finalización</h3>
                    {project.end_date 
                        ? <span>{new Date(project.end_date).toLocaleDateString()}</span>
                        : <span className="text-gray-500 dark:text-gray-400">No especificada</span>
                    }
                </div>
            </div>

            <div className="mt-4 flex gap-2">
                <select id="status-select" defaultValue={project.status} className="input">
                    <option>En revisión</option>
                    <option>Aprobado</option>
                    <option>Rechazado</option>
                </select>
                <button
                    className="btn btn-primary"
                    onClick={async () => {
                        if (processing) return;
                        setProcessing(true);
                        const sel = document.getElementById('status-select') as HTMLSelectElement;
                        const status = sel.value;
                        try {
                            await api.apiJson(`/api/projects/${project.id}`, { method: 'PUT', body: JSON.stringify({ status }) });
                            toast.push('Estado actualizado.', 'success');
                            // reload to reflect change after short delay so toast is visible
                            setTimeout(() => window.location.reload(), 700);
                        } catch (err) {
                            console.error(err);
                            toast.push('Error cambiando estado', 'error');
                        } finally {
                            setProcessing(false);
                        }
                    }}
                >
                    {processing ? 'Procesando...' : 'Cambiar estado'}
                </button>
            </div>
        </div>
    );
}

// Main component that's exported
export default function ShowProject() {
    const { props } = usePage();
    const project = (props as any).project;
    
    return (
        <AppLayout>
            <Head title={project?.title ?? 'Proyecto'} />
            <ToastProvider>
                <ShowProjectContent />
            </ToastProvider>
        </AppLayout>
    );
}
