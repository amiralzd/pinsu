<kv-admin-nav dir="rtl"></kv-admin-nav>
<script>
;((config,skin)=>{
<?php readfile(__DIR__.'/nav.js'); ?>
})(<?= json_encode($config,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>,<?= json_encode(file_get_contents(__DIR__.'/rail.css'),JSON_HEX_TAG|JSON_UNESCAPED_UNICODE) ?>)
</script>
