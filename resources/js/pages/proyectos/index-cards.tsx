import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";
import React, { useState } from "react";
import ProjectCard from "@/components/ui/project-card";

interface Project {
  id: number;
  title: string;
  author: string;
  description: string;
  year: number;
  category: string;
  start_date: string | null;
  end_date: string | null;
  budget: number | null;
  priority: string;
  status: string;
}

interface ProyectosProps {
  projects: Project[];
}

export default function Proyectos({ projects }: ProyectosProps) {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const [category, setCategory] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [sort, setSort] = useState<string>("title");

  // Obtener listas únicas para filtros
  const uniqueCategories = [...new Set(projects.map(project => project.category).filter(Boolean))];
  const uniqueYears = [...new Set(projects.map(project => project.year).filter(Boolean))];
  const uniqueStatuses = [...new Set(projects.map(project => project.status).filter(Boolean))];
  const uniquePriorities = [...new Set(projects.map(project => project.priority).filter(Boolean))];

  // Manejar filtros
  const handleFilter = () => {
    let result = [...projects];
    
    if (category) {
      result = result.filter(p => p.category === category);
    }
    
    if (year) {
      result = result.filter(p => p.year === parseInt(year));
    }
    
    if (status) {
      result = result.filter(p => p.status === status);
    }
    
    if (priority) {
      result = result.filter(p => p.priority === priority);
    }
    
    // Ordenar resultados
    result.sort((a, b) => {
      switch (sort) {
        case "title":
          return a.title.localeCompare(b.title);
        case "year":
          return a.year - b.year;
        case "budget":
          return (a.budget || 0) - (b.budget || 0);
        case "start_date":
          return new Date(a.start_date || 0).getTime() - new Date(b.start_date || 0).getTime();
        default:
          return a.title.localeCompare(b.title);
      }
    });
    
    setFilteredProjects(result);
  };
  
  // Limpiar filtros
  const clearFilters = () => {
    setCategory("");
    setYear("");
    setStatus("");
    setPriority("");
    setFilteredProjects(projects);
  };
  
  // React.useEffect para aplicar filtros cuando cambian los criterios
  React.useEffect(() => {
    handleFilter();
  }, [category, year, status, priority, sort]);

  return (
    <AppLayout>
      <Head title="Proyectos" />
      <div className="p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold dark-mode-text">Proyectos ({filteredProjects.length} de {projects.length})</h1>
          <a 
            href="/proyectos/create"
            className="btn btn-primary"
          >
            Nuevo Proyecto
          </a>
        </div>

        {/* Filtros */}
        <div className="filter-container">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label htmlFor="category" className="filter-label">Categoría</label>
              <select
                id="category"
                className="filter-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Todas</option>
                {uniqueCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="year" className="filter-label">Año</label>
              <select
                id="year"
                className="filter-select"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="">Todos</option>
                {uniqueYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="status" className="filter-label">Estado</label>
              <select
                id="status"
                className="filter-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">Todos</option>
                {uniqueStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="priority" className="filter-label">Prioridad</label>
              <select
                id="priority"
                className="filter-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="">Todas</option>
                {uniquePriorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="sort" className="filter-label">Ordenar por</label>
              <select
                id="sort"
                className="filter-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="title">Título</option>
                <option value="year">Año</option>
                <option value="budget">Presupuesto</option>
                <option value="start_date">Fecha de inicio</option>
              </select>
            </div>
          </div>
          
          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="filter-button"
            >
              Limpiar filtros
            </button>
          </div>
        </div>

        {/* Lista de proyectos */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No se encontraron proyectos que coincidan con los criterios de búsqueda.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                colorIndex={index}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}