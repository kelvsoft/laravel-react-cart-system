<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@trustshop.test'], // Prevents duplicates if you run it twice
            [
                'name' => 'Store Admin',
                'password' => Hash::make('password123'), // Use a secure password for the demo
                'role' => 'admin',
            ]
        );
    }
}
