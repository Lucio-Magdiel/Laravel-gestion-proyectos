<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        return response()->json(Project::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'year' => 'nullable|integer|min:2000|max:2050',
            'category' => 'nullable|string|max:100',
            'priority' => 'nullable|in:Baja,Media,Alta,Urgente',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'budget' => 'nullable|numeric|min:0',
            'status' => 'nullable|in:En revisión,Aprobado,Rechazado',
        ]);

        $project = Project::create(array_merge([
            'status' => 'En revisión',
            'priority' => 'Media',
            'year' => date('Y'),
        ], $data));

        return response()->json($project, 201);
    }

    public function show(Project $project)
    {
        return response()->json($project);
    }

    public function update(Request $request, Project $project)
    {
        $data = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'author' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'year' => 'nullable|integer|min:2000|max:2050',
            'category' => 'nullable|string|max:100',
            'priority' => 'nullable|in:Baja,Media,Alta,Urgente',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'budget' => 'nullable|numeric|min:0',
            'status' => 'nullable|in:En revisión,Aprobado,Rechazado',
        ]);

        $project->update($data);

        return response()->json($project);
    }

    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json(null, 204);
    }
}
