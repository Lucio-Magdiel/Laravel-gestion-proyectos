import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React from 'react';
import api from '@/lib/api';
import Toast from '@/components/toast';

export default function CreateProject() {
    const [title, setTitle] = React.useState('');
    const [author, setAuthor] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [year, setYear] = React.useState(new Date().getFullYear().toString());
    const [category, setCategory] = React.useState('');
    const [priority, setPriority] = React.useState('Media');
    const [startDate, setStartDate] = React.useState('');
    const [endDate, setEndDate] = React.useState('');
    const [budget, setBudget] = React.useState('');
    const [status, setStatus] = React.useState('En revisión');

    const [processing, setProcessing] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [success, setSuccess] = React.useState<string | null>(null);

    async function create(e: React.FormEvent) {
        e.preventDefault();
        if (processing) return;
        setProcessing(true);
        setError(null);
        setSuccess(null);
        try {
            await api.apiJson('/api/projects', { 
                method: 'POST', 
                body: JSON.stringify({ 
                    title, 
                    author, 
                    description, 
                    year: parseInt(year), 
                    category, 
                    priority, 
                    start_date: startDate || null, 
                    end_date: endDate || null, 
                    budget: budget ? parseFloat(budget) : null, 
                    status 
                }) 
            });
            setSuccess('Proyecto creado correctamente');
            // small delay so user sees the toast
            setTimeout(() => (window.location.href = '/proyectos'), 900);
        } catch (err) {
            const anyErr = err as any;
            // prefer validation errors
            if (anyErr && anyErr.data && anyErr.data.errors) {
                const first = Object.values(anyErr.data.errors)[0];
                setError(Array.isArray(first) ? first[0] : (first as string));
            } else if (anyErr && anyErr.data && anyErr.data.message) {
                setError(anyErr.data.message);
            } else if (anyErr && anyErr.message) {
                setError(anyErr.message);
            } else {
                setError('Error de red o servidor');
            }
        } finally {
            setProcessing(false);
        }
    }

    return (
        <AppLayout>
            <Head title="Crear Proyecto" />
            <div className="p-4">
                <h1 className="text-2xl mb-4">Crear Proyecto</h1>
                <form onSubmit={create} className="space-y-3 max-w-xl">
                    {error && <div className="text-sm text-red-500">{error}</div>}
                    <Toast message={success ?? ''} type="success" />
                    <div>
                        <label className="block">Título</label>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} className="input w-full" required disabled={processing} />
                    </div>
                    <div>
                        <label className="block">Autor</label>
                        <input value={author} onChange={(e) => setAuthor(e.target.value)} className="input w-full" disabled={processing} />
                    </div>
                    <div>
                        <label className="block">Descripción</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="textarea w-full" disabled={processing} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block">Año</label>
                            <select value={year} onChange={(e) => setYear(e.target.value)} className="input w-full" disabled={processing}>
                                {Array.from({length: 10}, (_, i) => new Date().getFullYear() - 5 + i).map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block">Categoría</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)} className="input w-full" disabled={processing}>
                                <option value="">-- Seleccionar --</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Desarrollo">Desarrollo</option>
                                <option value="Investigación">Investigación</option>
                                <option value="Diseño">Diseño</option>
                                <option value="Educación">Educación</option>
                                <option value="Comercial">Comercial</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block">Fecha de inicio</label>
                            <input 
                                type="date" 
                                value={startDate} 
                                onChange={(e) => setStartDate(e.target.value)} 
                                className="input w-full" 
                                disabled={processing}
                            />
                        </div>
                        <div>
                            <label className="block">Fecha de finalización</label>
                            <input 
                                type="date" 
                                value={endDate} 
                                onChange={(e) => setEndDate(e.target.value)} 
                                min={startDate}
                                className="input w-full" 
                                disabled={processing || !startDate}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block">Prioridad</label>
                            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="input w-full" disabled={processing}>
                                <option value="Baja">Baja</option>
                                <option value="Media">Media</option>
                                <option value="Alta">Alta</option>
                                <option value="Urgente">Urgente</option>
                            </select>
                        </div>
                        <div>
                            <label className="block">Presupuesto</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2">$</span>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={budget}
                                    onChange={(e) => setBudget(e.target.value)}
                                    className="input w-full pl-8"
                                    placeholder="0.00"
                                    disabled={processing}
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block">Estado</label>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input w-full" disabled={processing}>
                            <option>En revisión</option>
                            <option>Aprobado</option>
                            <option>Rechazado</option>
                        </select>
                    </div>
                    <div>
                        <button className="btn btn-primary" type="submit" disabled={processing}>{processing ? 'Procesando...' : 'Crear'}</button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
