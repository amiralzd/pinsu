<div id="tour26" style="margin:22px 0">
<style><?php readfile(__DIR__.'/view.css');?></style>
<h3>تور مجازی مجموعه</h3>
<?php include __DIR__.'/view.php';?>
<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px"><?php foreach($scenes as $s):?><button type="button" style="font:inherit;cursor:pointer;padding:8px 14px;border:0;border-radius:13px;background:#eef0ff;color:#413391" data-scene="<?=e($s->id)?>"><?=e($s->title)?></button><?php endforeach;?></div>
<script>;(()=>{
<?php readfile(__DIR__.'/viewer.js');?>
const root=document.querySelector('#tour26'),load=viewer(root.querySelector('.space26')),buttons=root.querySelectorAll('[data-scene]')
buttons.forEach(b=>b.onclick=()=>{buttons.forEach(x=>x.style.outline=x===b?'2px solid #6253dc':'');load('/tour26/'+b.dataset.scene)})
buttons[0].click()
})()</script></div>
