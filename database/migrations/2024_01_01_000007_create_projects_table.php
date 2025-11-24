<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->longText('long_description')->nullable();
            $table->string('image');
            $table->json('gallery')->nullable();
            $table->foreignId('category_id')->constrained('project_categories')->onDelete('cascade');
            $table->enum('status', ['completed', 'in_progress', 'on_hold'])->default('completed');
            $table->string('github_url')->nullable();
            $table->string('live_url')->nullable();
            $table->string('demo_url')->nullable();
            $table->string('client')->nullable();
            $table->date('start_date');
            $table->date('end_date')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('projects');
    }
};