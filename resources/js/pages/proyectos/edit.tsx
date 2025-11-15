import AppLayout from "@/layouts/app-layout";
import { Head, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import api from "@/lib/api";
import ToastProvider, { useToast } from "@/components/toastProvider";

// Component that uses toast inside a provider
function EditProjectContent() {
    const { props } = usePage();
    const project = (props as any).project;
    
    // Log para depuración - ver qué datos estamos recibiendo
    console.log("Datos del proyecto recibidos:", project);

    // Función para formatear fechas en formato YYYY-MM-DD para input type="date"
    const formatDateForInput = (dateString: string | null): string => {
        if (!dateString) return "";
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return ""; // Si la fecha no es válida
            
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");
            
            return `${year}-${month}-${day}`;
        } catch (e) {
            console.error("Error formatting date:", dateString, e);
            return "";
        }
    };

    // Estados para el formulario
    const [title, setTitle] = React.useState("");
    const [author, setAuthor] = React.useState("");
    const [description, setDescription] = React.useState("");
    const [year, setYear] = React.useState(new Date().getFullYear().toString());
    const [category, setCategory] = React.useState("");
    const [priority, setPriority] = React.useState("Media");
    const [startDate, setStartDate] = React.useState("");
    const [endDate, setEndDate] = React.useState("");
    const [budget, setBudget] = React.useState("");
    const [status, setStatus] = React.useState("En revisión");
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [processing, setProcessing] = React.useState(false);
    const toast = useToast();

    // Inicializar los valores del formulario cuando el componente se monta o project cambia
    useEffect(() => {
        if (project) {
            console.log("Inicializando valores del formulario desde project:", project);
            setTitle(project.title || "");
            setAuthor(project.author || "");
            setDescription(project.description || "");
            setYear((project.year || new Date().getFullYear()).toString());
            setCategory(project.category || "");
            setPriority(project.priority || "Media");
            setStartDate(formatDateForInput(project.start_date));
            setEndDate(formatDateForInput(project.end_date));
            setBudget(project.budget ? project.budget.toString() : "");
            setStatus(project.status || "En revisión");
        }
    }, [project]);

    async function save(e: React.FormEvent) {
        e.preventDefault();
        if (processing) return;
        setProcessing(true);
        setErrorMessage(null);
        
        // Log para depuración
        console.log("Enviando datos:", {
            title, 
            author, 
            description, 
            year, 
            category, 
            priority, 
            start_date: startDate, 
            end_date: endDate, 
            budget, 
            status
        });
        
        try {
            await api.apiJson(`/api/projects/${project?.id}`, { 
                method: "PUT", 
                body: JSON.stringify({ 
                    title, 
                    author, 
                    description, 
                    year: year ? parseInt(year) : null, 
                    category, 
                    priority, 
                    start_date: startDate || null, 
                    end_date: endDate || null, 
                    budget: budget ? parseFloat(budget) : null, 
                    status 
                }) 
            });
            toast.push("Proyecto actualizado", "success");
            setTimeout(() => (window.location.href = "/proyectos"), 700);
        } catch (err) {
            console.error(err);
            const anyErr = err as any;
            const msg = anyErr && anyErr.data && anyErr.data.message ? anyErr.data.message : "Error de red";
            setErrorMessage(msg);
            toast.push(msg, "error");
        } finally {
            setProcessing(false);
        }
    }

    return (
        <div className="p-4">
            {errorMessage && <div className="mb-3 text-sm text-red-400">{errorMessage}</div>}
            <h1 className="text-2xl mb-4">Editar Proyecto</h1>
            <form onSubmit={save} className="space-y-3 max-w-xl">
                <div>
                    <label className="block">Título</label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} className="input w-full" required />
                </div>
                <div>
                    <label className="block">Autor</label>
                    <input value={author} onChange={(e) => setAuthor(e.target.value)} className="input w-full" />
                </div>
                <div>
                    <label className="block">Descripción</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="textarea w-full" />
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
                        {project && project.start_date && !startDate && (
                            <div className="text-xs text-yellow-600 mt-1">
                                Fecha original: {new Date(project.start_date).toLocaleDateString()}
                            </div>
                        )}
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
                        {project && project.end_date && !endDate && (
                            <div className="text-xs text-yellow-600 mt-1">
                                Fecha original: {new Date(project.end_date).toLocaleDateString()}
                            </div>
                        )}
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
                    <button className="btn btn-primary" type="submit" disabled={processing}>{processing ? "Procesando..." : "Guardar"}</button>
                </div>
            </form>
        </div>
    );
}

// Main component that is exported
export default function EditProject() {
    const { props } = usePage();
    const project = (props as any).project;
    
    return (
        <AppLayout>
            <Head title="Editar Proyecto" />
            <ToastProvider>
                <EditProjectContent />
            </ToastProvider>
        </AppLayout>
    );
}