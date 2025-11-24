<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes (same-origin, auto prefixed /api)
| NOTE: jangan pakai Route::prefix('api') di sini.
|--------------------------------------------------------------------------
*/

// quick health check
Route::get('/health', fn() => response()->json(['ok' => true]));

// ===================== PROFILE / SOCIALS =====================
Route::get('/personal-info', fn() => response()->json([
    'name'     => 'Puderta Sinulingga',
    'headline' => 'Full-stack Developer',
    'bio'      => 'Passionate full-stack developer dengan fokus React + Laravel.',
    'location' => 'Medan, Indonesia',
    'email'    => 'pudertalingga2202@gmail.com',
]));

Route::get('/social-links', fn() => response()->json([
    ['platform' => 'GitHub',   'url' => 'https://github.com/yourname'],
    ['platform' => 'LinkedIn', 'url' => 'https://www.linkedin.com/in/yourname/'],
    ['platform' => 'Instagram', 'url' => 'https://instagram.com/yourname'],
]));

// ===================== SKILLS / TECHNOLOGIES =====================
Route::get('/skills/by-category', fn() => response()->json([
    [
        'category' => 'Frontend',
        'skills'   => ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'Radix UI'],
    ],
    [
        'category' => 'Backend',
        'skills'   => ['Laravel', 'PHP 8.2', 'MySQL', 'REST API', 'Sanctum'],
    ],
    [
        'category' => 'DevOps',
        'skills'   => ['Vercel', 'Netlify', 'Laragon', 'GitHub Actions (basic)'],
    ],
]));

Route::get('/technologies', fn() => response()->json([
    'React',
    'TypeScript',
    'Vite',
    'TailwindCSS',
    'Radix UI',
    'Laravel',
    'PHP',
    'MySQL'
]));

// ===================== PROJECTS =====================
Route::get('/project-categories', fn() => response()->json([
    ['id' => 1, 'slug' => 'web',    'name' => 'Web'],
    ['id' => 2, 'slug' => 'mobile', 'name' => 'Mobile'],
    ['id' => 3, 'slug' => 'uiux',   'name' => 'UI/UX'],
]));

Route::get('/projects', function (Request $r) {
    $perPage  = (int) $r->query('per_page', 6);
    $category = $r->query('category');
    $search   = strtolower((string) $r->query('search', ''));
    $featured = filter_var($r->query('featured', false), FILTER_VALIDATE_BOOLEAN);

    $all = [
        [
            'id' => 1,
            'title' => 'E-Library DLH',
            'category' => 'web',
            'stack' => ['Laravel', 'React', 'MySQL'],
            'image' => '/img/projects/elibrary.jpg',
            'featured' => true,
            'summary' => 'Sistem arsip surat masuk/keluar DLH.',
        ],
        [
            'id' => 2,
            'title' => 'Personal Portfolio',
            'category' => 'web',
            'stack' => ['React', 'TS', 'Vite'],
            'image' => '/img/projects/portfolio.jpg',
            'featured' => false,
            'summary' => 'Portfolio modern dengan React + Vite.',
        ],
        [
            'id' => 3,
            'title' => 'Bus Ticket App',
            'category' => 'mobile',
            'stack' => ['Flutter', 'Laravel'],
            'image' => '/img/projects/bus.jpg',
            'featured' => true,
            'summary' => 'Prototype pemesanan tiket bus.',
        ],
    ];

    $items = collect($all)
        ->when($category, fn($c) => $c->where('category', $category))
        ->when($featured, fn($c) => $c->where('featured', true))
        ->when($search !== '', fn($c) => $c->filter(
            fn($p) => str_contains(strtolower($p['title']), $search)
                || str_contains(strtolower($p['summary']), $search)
        ))
        ->values()
        ->all();

    return response()->json([
        'data' => array_slice($items, 0, max(1, $perPage)),
        'meta' => [
            'total' => count($items),
            'per_page' => $perPage,
        ],
    ]);
});

Route::get('/projects/{id}', function ($id) {
    return response()->json([
        'id' => (int) $id,
        'title' => 'Project #' . $id,
        'description' => 'Deskripsi detail project ' . $id,
        'stack' => ['Laravel', 'React'],
        'images' => ['/img/p1.png', '/img/p2.png'],
        'links' => [
            'github' => 'https://github.com/yourname/repo' . $id,
            'demo'   => 'https://demo.example.com/' . $id,
        ],
    ]);
});

// ===================== EXPERIENCE / CERTS =====================
Route::get('/experiences', fn() => response()->json([
    [
        'company' => 'DLH Medan',
        'role'    => 'Full-stack Intern',
        'start'   => '2024-06',
        'end'     => '2024-09',
        'desc'    => 'Bangun E-Library berbasis Laravel + React.',
    ],
    [
        'company' => 'Freelance',
        'role'    => 'Frontend Dev',
        'start'   => '2023-11',
        'end'     => '2024-03',
        'desc'    => 'Landing page, dashboard kecil, optimasi UI.',
    ],
]));

Route::get('/certifications', fn() => response()->json([
    [
        'name'   => 'Belajar Laravel',
        'issuer' => 'Dicoding',
        'year'   => 2024,
        'link'   => 'https://example.com/cert/laravel',
    ],
    [
        'name'   => 'React + TypeScript',
        'issuer' => 'Udemy',
        'year'   => 2024,
        'link'   => 'https://example.com/cert/react-ts',
    ],
]));

// ===================== SERVICES / TESTIMONIALS =====================
Route::get('/services', fn() => response()->json([
    ['id' => 1, 'name' => 'Web Development', 'desc' => 'Build website modern & responsif'],
    ['id' => 2, 'name' => 'UI/UX Design', 'desc' => 'Wireframe, prototipe, dan styling'],
]));

Route::get('/testimonials', fn() => response()->json([
    [
        'author' => 'Client A',
        'role'   => 'PM',
        'quote'  => 'Kerja rapi, komunikasi oke, hasil mantap!',
    ],
]));

// ===================== BLOG (opsional) =====================
Route::get('/blog', function (Request $r) {
    $perPage = (int) $r->query('per_page', 6);
    $items = [
        ['id' => 1, 'slug' => 'hello-world', 'title' => 'Hello World', 'excerpt' => 'Postingan perdana', 'category' => 'general'],
        ['id' => 2, 'slug' => 'react-tips', 'title' => 'React Tips', 'excerpt' => 'Tips singkat React', 'category' => 'dev'],
    ];
    return response()->json([
        'data' => array_slice($items, 0, max(1, $perPage)),
        'meta' => ['total' => count($items), 'per_page' => $perPage],
    ]);
});

Route::get('/blog/{slugOrId}', fn($slugOrId) => response()->json([
    'id' => is_numeric($slugOrId) ? (int)$slugOrId : 1,
    'slug' => is_numeric($slugOrId) ? 'hello-world' : $slugOrId,
    'title' => 'Sample Post',
    'content' => 'Konten blog contoh...',
]));

Route::get('/blog/categories', fn() => response()->json([
    ['slug' => 'general', 'name' => 'General'],
    ['slug' => 'dev', 'name' => 'Development'],
]));

// ===================== DASHBOARD / NEWSLETTER / UPLOAD =====================
Route::get('/dashboard/stats', fn() => response()->json([
    'projects' => 12,
    'clients'  => 5,
    'years'    => 2,
]));

Route::post('/newsletter/subscribe', fn(Request $r) => response()->json([
    'ok' => true,
    'email' => $r->input('email'),
    'message' => 'Terima kasih sudah subscribe!',
]));

Route::post('/upload', function (Request $r) {
    // contoh minimal; sesuaikan storage real di project kamu
    return response()->json(['ok' => true, 'message' => 'Upload diterima (dummy).']);
});
