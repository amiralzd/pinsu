<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kv_events', function (Blueprint $t) {
            $t->id();
            $t->string('source', 64);
            $t->string('subject', 128)->index();
            $t->text('before_value')->nullable();
            $t->text('after_value')->nullable();
            $t->timestamp('created_at')->index();
        });
    }

    public function down(): void { Schema::dropIfExists('kv_events'); }
};
