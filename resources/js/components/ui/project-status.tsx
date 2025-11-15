import React from 'react';
import { cn } from '@/lib/utils';

type ProjectStatusProps = {
  status: string;
  className?: string;
};

const statusStyles = {
  'En revisión': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Aprobado': 'bg-green-100 text-green-800 border-green-200',
  'Rechazado': 'bg-red-100 text-red-800 border-red-200',
  'Completado': 'bg-blue-100 text-blue-800 border-blue-200',
  'En progreso': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Pausado': 'bg-gray-100 text-gray-800 border-gray-200',
};

export const ProjectStatus: React.FC<ProjectStatusProps> = ({ status, className }) => {
  const style = statusStyles[status as keyof typeof statusStyles] || 'bg-gray-100 text-gray-800 border-gray-200';
  
  return (
    <span 
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        style,
        className
      )}
    >
      {status}
    </span>
  );
};

export default ProjectStatus;