<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kv_settings', function (Blueprint $t) {
            $t->id();
            $t->string('code', 100)->unique();
            $t->text('value');
            $t->timestamps();
        });
    }

    public function down(): void { Schema::dropIfExists('kv_settings'); }
};
