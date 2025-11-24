<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PersonalInfo;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PersonalInfoController extends Controller
{
    /**
     * Get personal information
     */
    public function index(): JsonResponse
    {
        try {
            $personalInfo = PersonalInfo::first();

            if (!$personalInfo) {
                return response()->json([
                    'success' => false,
                    'message' => 'Personal information not found',
                    'data' => null
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => $personalInfo,
                'message' => 'Personal information retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving personal information',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update personal information (for admin)
     */
    public function update(Request $request): JsonResponse
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'title' => 'required|string|max:255',
                'bio' => 'required|string',
                'email' => 'required|email|max:255',
                'phone' => 'nullable|string|max:20',
                'location' => 'required|string|max:255',
                'website' => 'nullable|url|max:255',
                'intro_text' => 'required|string',
            ]);

            $personalInfo = PersonalInfo::first();

            if (!$personalInfo) {
                $personalInfo = new PersonalInfo();
            }

            $personalInfo->fill($request->all());
            $personalInfo->save();

            return response()->json([
                'success' => true,
                'data' => $personalInfo,
                'message' => 'Personal information updated successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating personal information',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
