<h3>تصاویر و تور مجازی</h3><div class="gallery10">
<?php foreach($files as $x): ?>
<button type="button" class="kv21view" data-pano="<?= (int)$x->pano ?>" style="font:inherit;border:0;background:#eff1ff;border-radius:16px;cursor:pointer;overflow:hidden;padding:0 0 8px;color:#30238c"><img loading="lazy" src="/media21/<?= e($x->id) ?>.webp" alt="<?= e($x->alt?:$x->name) ?>"><span><?= $x->pano?'نمای ۳۶۰ درجه · ':'' ?><?= e($x->name) ?></span></button>
<?php endforeach ?>
</div>
<script>
<?php readfile(__DIR__.'/viewer.js'); ?>
document.querySelectorAll('.kv21view').forEach(b=>b.onclick=()=>window.kv21View(b.querySelector('img').src,b.dataset.pano==='1',b.querySelector('img').alt))
</script>
