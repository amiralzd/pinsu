<?php
return [
 'mode'=>env('KAAVINA_PAYMENT_MODE','local'),
 'merchant'=>env('KAAVINA_ZARINPAL_MERCHANT'),
 'callback'=>env('KAAVINA_PAYMENT_ORIGIN'),
];
