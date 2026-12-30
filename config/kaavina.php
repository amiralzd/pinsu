<?php

return [
    'version' => 'B01',
    'modules' => [
        'directory' => ['دایرکتوری', ['categories','category','business','search'], true],
        'account' => ['حساب کاربری', ['login','account'], true],
        'registration' => ['ثبت کسب‌وکار', ['submit','plans'], false],
        'booking' => ['رزرو و پرداخت', ['booking','cart','checkout'], false],
        'journal' => ['مجلهٔ شهرها', ['journal','article'], false],
        'favorites' => ['علاقه‌مندی و مقایسه', ['favorites'], false],
    ],
    'disks' => [
        'kv_documents' => ['driver'=>'local','root'=>storage_path('app/private/kaavina/documents'),'serve'=>false,'throw'=>true],
        'kv_media' => ['driver'=>'local','root'=>storage_path('app/public/kaavina/media'),'visibility'=>'public','throw'=>true],
    ],
];
