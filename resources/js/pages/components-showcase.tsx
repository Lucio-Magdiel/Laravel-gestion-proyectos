import React, { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

// Importar componentes de UI
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import ProjectStatus from '@/components/ui/project-status';
import { Calendar } from '@/components/ui/calendar';
import FormField from '@/components/ui/form-field';
import ConfirmModal from '@/components/ui/confirm-modal';

export default function ComponentsShowcase() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleConfirm = () => {
    setProcessing(true);
    // Simular una operación que toma tiempo
    setTimeout(() => {
      setProcessing(false);
      setModalOpen(false);
      alert('¡Acción confirmada!');
    }, 1500);
  };

  return (
    <AppLayout>
      <Head title="Componentes UI" />
      
      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Biblioteca de Componentes UI</h1>
          
          {/* Sección de Botones */}
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
            <div className="p-6 bg-white border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Botones</h2>
              
              <div className="flex flex-wrap gap-4">
                <Button>Botón Default</Button>
                <Button variant="destructive">Destructivo</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secundario</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
              
              <h3 className="text-lg font-medium mt-6 mb-3">Tamaños</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button size="sm">Pequeño</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Grande</Button>
              </div>
              
              <h3 className="text-lg font-medium mt-6 mb-3">Estados</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button disabled>Deshabilitado</Button>
                <Button>
                  <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 00-1 1v5H4a1 1 0 100 2h5v5a1 1 0 102 0v-5h5a1 1 0 100-2h-5V4a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Con Icono
                </Button>
                <Button>
                  <span className="mr-2">Loading</span>
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Sección de Estados de Proyecto */}
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
            <div className="p-6 bg-white border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Estados de Proyecto</h2>
              
              <div className="flex flex-wrap gap-4">
                <ProjectStatus status="En revisión" />
                <ProjectStatus status="Aprobado" />
                <ProjectStatus status="Rechazado" />
                <ProjectStatus status="Completado" />
                <ProjectStatus status="En progreso" />
                <ProjectStatus status="Pausado" />
              </div>
            </div>
          </div>
          
          {/* Sección de Tabla */}
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
            <div className="p-6 bg-white border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Tabla</h2>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[1, 2, 3].map((id) => (
                    <TableRow key={id}>
                      <TableCell className="font-medium">{id}</TableCell>
                      <TableCell>Proyecto Ejemplo {id}</TableCell>
                      <TableCell>
                        <ProjectStatus 
                          status={
                            id === 1 ? "En revisión" : 
                            id === 2 ? "Aprobado" : "Completado"
                          } 
                        />
                      </TableCell>
                      <TableCell>{new Date().toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline" className="mr-2">Editar</Button>
                        <Button size="sm" variant="destructive">Eliminar</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          
          {/* Sección de Calendario */}
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
            <div className="p-6 bg-white border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Calendario</h2>
              
              <div className="max-w-sm mx-auto">
                <Calendar
                  month={currentMonth}
                  onMonthChange={setCurrentMonth}
                  selected={selectedDate}
                  onDateSelect={setSelectedDate}
                />
                
                <p className="mt-4 text-center">
                  Fecha seleccionada: {selectedDate.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
          
          {/* Sección de Campos de Formulario */}
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
            <div className="p-6 bg-white border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Campos de Formulario</h2>
              
              <div className="space-y-6 max-w-md mx-auto">
                <FormField
                  id="title"
                  label="Título del Proyecto"
                  required
                  helpText="Ingrese un título descriptivo para el proyecto"
                >
                  <input
                    id="title"
                    type="text"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="Nombre del proyecto"
                  />
                </FormField>
                
                <FormField
                  id="description"
                  label="Descripción"
                  error="Este campo es obligatorio"
                >
                  <textarea
                    id="description"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    rows={3}
                    placeholder="Describe el proyecto"
                  />
                </FormField>
                
                <FormField
                  id="status"
                  label="Estado"
                >
                  <select
                    id="status"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option>En revisión</option>
                    <option>Aprobado</option>
                    <option>Rechazado</option>
                  </select>
                </FormField>
              </div>
            </div>
          </div>
          
          {/* Sección de Modal de Confirmación */}
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
            <div className="p-6 bg-white border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Modal de Confirmación</h2>
              
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => setModalOpen(true)}>Abrir Modal</Button>
              </div>
              
              <ConfirmModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onConfirm={handleConfirm}
                title="¿Estás seguro?"
                message="Esta acción no se puede deshacer. ¿Estás seguro de que deseas continuar?"
                confirmText="Sí, continuar"
                cancelText="Cancelar"
                variant="danger"
                isProcessing={processing}
              />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}