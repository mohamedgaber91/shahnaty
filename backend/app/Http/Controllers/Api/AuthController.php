<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190|unique:users,email',
            'password' => 'required|string|min:8',
            'store_name' => 'required|string|max:120',
            'phone' => 'required|string|max:30',
        ]);

        $user = DB::transaction(function () use ($data) {
            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => $data['password'],
                'role' => 'merchant',
            ]);
            $user->profile()->create([
                'store_name' => $data['store_name'],
                'phone' => $data['phone'],
            ]);

            return $user;
        });

        return response()->json([
            'token' => $user->createToken('web')->plainTextToken,
            'user' => $this->present($user),
        ], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate(['email' => 'required|email', 'password' => 'required|string']);

        if (! Auth::validate($data)) {
            return response()->json(['message' => 'Invalid email or password.'], 422);
        }
        $user = User::where('email', $data['email'])->firstOrFail();

        return response()->json([
            'token' => $user->createToken('web')->plainTextToken,
            'user' => $this->present($user),
        ]);
    }

    public function me(Request $request)
    {
        return $this->present($request->user());
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->noContent();
    }

    public function updateProfile(Request $request)
    {
        $data = $request->validate([
            'store_name' => 'required|string|max:120',
            'phone' => 'required|string|max:30',
            'city' => 'nullable|string|max:80',
            'address' => 'nullable|string|max:255',
        ]);
        $user = $request->user();
        abort_if($user->isAdmin(), 403, 'Merchants only.');
        $user->profile()->updateOrCreate([], $data);

        return $this->present($user->fresh());
    }

    private function present(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'profile' => $user->profile,
        ];
    }
}
