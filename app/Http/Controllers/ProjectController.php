<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectCategory;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProjectController extends Controller
{
    /**
     * Get all projects with pagination and filters
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $perPage = $request->get('per_page', 12);
            $category = $request->get('category');
            $featured = $request->get('featured');
            $status = $request->get('status');

            $query = Project::with(['category', 'technologies'])
                           ->orderBy('sort_order')
                           ->orderBy('created_at', 'desc');

            if ($category) {
                $query->byCategory($category);
            }

            if ($featured !== null) {
                $query->where('is_featured', filter_var($featured, FILTER_VALIDATE_BOOLEAN));
            }

            if ($status) {
                $query->where('status', $status);
            }

            $projects = $query->paginate($perPage);

            return response()->json([
                'success' => true,
                'data' => [
                    'data' => $projects->items(),
                    'current_page' => $projects->currentPage(),
                    'last_page' => $projects->lastPage(),
                    'per_page' => $projects->perPage(),
                    'total' => $projects->total(),
                    'from' => $projects->firstItem(),
                    'to' => $projects->lastItem(),
                ],
                'message' => 'Projects retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving projects',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get featured projects
     */
    public function featured(): JsonResponse
    {
        try {
            $projects = Project::with(['category', 'technologies'])
                              ->featured()
                              ->orderBy('sort_order')
                              ->orderBy('created_at', 'desc')
                              ->get();

            return response()->json([
                'success' => true,
                'data' => $projects,
                'message' => 'Featured projects retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving featured projects',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get single project
     */
    public function show(Project $project): JsonResponse
    {
        try {
            $project->load(['category', 'technologies', 'testimonials']);

            return response()->json([
                'success' => true,
                'data' => $project,
                'message' => 'Project retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving project',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get project categories
     */
    public function categories(): JsonResponse
    {
        try {
            $categories = ProjectCategory::orderBy('name')->get();

            return response()->json([
                'success' => true,
                'data' => $categories,
                'message' => 'Project categories retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving project categories',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}