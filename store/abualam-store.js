(function(){
  var html='<div dir="rtl" style="position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#F7F2EA;color:#586B37;font:600 22px system-ui,sans-serif;text-align:center;padding:24px">الموقع تحت التجهيز. قريبًا.</div>';
  function cover(){
    document.title='قريبًا';
    var m=document.createElement('meta');m.name='robots';m.content='noindex,nofollow';document.head&&document.head.appendChild(m);
    document.body.innerHTML=html;document.body.style.overflow='hidden';
  }
  if(document.body)cover();else document.addEventListener('DOMContentLoaded',cover);
  new MutationObserver(function(){if(document.body&&document.body.textContent.trim()!=='الموقع تحت التجهيز. قريبًا.')cover();}).observe(document.documentElement,{childList:true,subtree:true});
})();
