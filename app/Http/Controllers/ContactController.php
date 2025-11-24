<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    /**
     * Store contact message
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'phone' => 'nullable|string|max:20',
                'subject' => 'required|string|max:255',
                'message' => 'required|string',
                'project_type' => 'nullable|string|max:100',
                'budget_range' => 'nullable|string|max:100',
            ]);

            $contactMessage = ContactMessage::create([
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                'subject' => $request->subject,
                'message' => $request->message,
                'project_type' => $request->project_type,
                'budget_range' => $request->budget_range,
                'status' => 'new',
            ]);

            // Send email notification (optional)
            // $this->sendEmailNotification($contactMessage);

            return response()->json([
                'success' => true,
                'data' => $contactMessage,
                'message' => 'Pesan berhasil dikirim! Terima kasih atas minat Anda.'
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak valid',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat mengirim pesan',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Subscribe to newsletter
     */
    public function newsletter(Request $request): JsonResponse
    {
        try {
            $request->validate([
                'email' => 'required|email|max:255',
            ]);

            // Store newsletter subscription
            // You can create a separate NewsletterSubscription model if needed
            
            return response()->json([
                'success' => true,
                'message' => 'Berhasil berlangganan newsletter!'
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Email tidak valid',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat berlangganan newsletter',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Send email notification (optional)
     */
    private function sendEmailNotification($contactMessage)
    {
        // Implement email sending logic here
        // Example using Laravel Mail:
        /*
        Mail::send('emails.contact', ['message' => $contactMessage], function ($mail) use ($contactMessage) {
            $mail->to(config('mail.admin_email'))
                 ->subject('New Contact Message: ' . $contactMessage->subject);
        });
        */
    }
}