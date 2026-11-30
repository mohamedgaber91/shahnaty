<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

/** Public contact form: stores the message for the team to read. */
class ContactController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'contact' => 'required|string|max:190',
            'topic' => 'nullable|string|in:general,merchant,carrier,support',
            'message' => 'required|string|min:10|max:2000',
        ]);

        ContactMessage::create($data + ['topic' => $data['topic'] ?? 'general']);

        return response()->json(['ok' => true], 201);
    }
}
