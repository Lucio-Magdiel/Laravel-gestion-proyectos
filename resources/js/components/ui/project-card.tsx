import React from 'react';
import { Link } from '@inertiajs/react';
import { formatCurrency } from '@/lib/utils';

// Colores para alternar las tarjetas
const cardColors = [
  'project-card-light',
  'project-card-yellow',
  'project-card-green',
  'project-card-pink',
  'project-card-purple',
];

interface ProjectCardProps {
  project: {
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
  };
  colorIndex?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, colorIndex = 0 }) => {
  // Seleccionar un color basado en el índice proporcionado (ciclando a través de los colores disponibles)
  const colorClass = cardColors[colorIndex % cardColors.length];
  
  // Función para mapear el estado a su clase correspondiente
  const getStatusClass = (status: string): string => {
    switch (status.toLowerCase()) {
      case 'aprobado':
        return 'status-approved';
      case 'en revisión':
        return 'status-review';
      case 'rechazado':
        return 'status-rejected';
      default:
        return 'status-pending';
    }
  };
  
  // Función para mapear la prioridad a su clase correspondiente
  const getPriorityClass = (priority: string): string => {
    switch (priority.toLowerCase()) {
      case 'baja':
        return 'priority-low';
      case 'media':
        return 'priority-medium';
      case 'alta':
        return 'priority-high';
      case 'urgente':
        return 'priority-urgent';
      default:
        return 'priority-medium';
    }
  };

  // Formatear fechas para mostrar
  const formatDate = (dateString: string | null): string => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className={`project-card ${colorClass} mb-4`}>
      <h2 className="text-xl font-semibold mb-2 dark-mode-text truncate">{project.title}</h2>
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Autor: {project.author || 'Sin especificar'}</div>
      
      <div className="flex flex-wrap gap-2 mb-3">
        {project.category && (
          <span className="badge-secondary badge">
            {project.category}
          </span>
        )}
        <span className={`project-status ${getStatusClass(project.status)}`}>
          {project.status}
        </span>
        <span className={`priority ${getPriorityClass(project.priority)}`}>
          {project.priority}
        </span>
      </div>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm line-clamp-2">
        {project.description || 'Sin descripción'}
      </p>
      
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
            {project.budget !== null ? formatCurrency(project.budget) : 'No definido'}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        <Link href={`/proyectos/${project.id}`} className="action-button action-button-view">
          Ver
        </Link>
        <Link href={`/proyectos/${project.id}/edit`} className="action-button action-button-edit">
          Editar
        </Link>
        <button 
          className="action-button action-button-delete"
          onClick={() => {
            if (confirm('¿Está seguro de que desea eliminar este proyecto?')) {
              // Implementar lógica de eliminación
            }
          }}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;