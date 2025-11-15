<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ProjectWebController extends Controller
{
    public function create()
    {
        return Inertia::render('proyectos/create');
    }

    public function show(Project $project)
    {
        return Inertia::render('proyectos/show', [
            'project' => $project,
        ]);
    }

    public function edit(Project $project)
    {
        return Inertia::render('proyectos/edit', [
            'project' => $project,
        ]);
    }
}
