/* life404 推广卡片 v2 · 2026-12-25
   用法：<div class="l4-ad" data-group="vps|esim|all" data-size="card|300x250|728x90|320x100" data-id="可选,指定某条" data-mode="aff|hei5"></div>
   data-mode=aff 直达推广链接（返佣）；hei5 引流到优惠雷达对应分类；data-group=hei5 为优惠雷达自家卡片。
         <script src="https://404live.eu.cc/ad.js?v=20261225" data-src="https://404live.eu.cc/ads.json" defer></script>
   v2：宽度跟随宿主内容容器 100%；配色自动读取宿主站 CSS 变量（--card/--surface、--ink、--mut、--line、--acc/--red），
   不再使用各家高饱和品牌色做边条与按钮；取消彩色左粗条，改为与站点一致的暖纸白卡片 + 细边框 + 站点红强调。
   无依赖、自动深浅色、rel=sponsored、带“推广”标识。 */
(function(){
  var me=document.currentScript, SRC=(me&&me.getAttribute('data-src'))||'ads.json';
  var CSS=
  '.l4-ad-wrap{width:100%;max-width:100%;box-sizing:border-box;display:block!important;margin:16px auto 0!important;padding:0}'+
  '.l4-ad{width:100%;max-width:100%;box-sizing:border-box;display:block}'+
  '.l4a{--l4-card:#fffdf9;--l4-fg:#1d1b18;--l4-mu:#6b6660;--l4-ln:#e6e0d6;--l4-ac:#b81f1a;--l4-btbg:#b81f1a;--l4-btfg:#fff;--l4-chip:#f7ece9;'+
  'box-sizing:border-box;display:flex;position:relative;overflow:hidden;width:100%;max-width:100%;'+
  'font:14px/1.45 -apple-system,BlinkMacSystemFont,"PingFang TC","PingFang SC","Noto Sans TC","Noto Sans SC","Microsoft YaHei",sans-serif;'+
  'background:var(--l4-card);color:var(--l4-fg);border:1px solid var(--l4-ln);border-radius:12px;text-decoration:none;transition:box-shadow .15s,border-color .15s}'+
  '.l4a:hover{text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.07)}'+
  '.l4a:focus-visible{outline:2px solid var(--l4-ac);outline-offset:2px}'+
  '.l4a *{box-sizing:border-box}.l4a .bar{display:none}'+
  '.l4a .in{flex:1;min-width:0;padding:13px 16px;display:flex;gap:12px;align-items:center}'+
  '.l4a .tx{flex:1;min-width:0}'+
  '.l4a .brand{display:flex;align-items:center;gap:6px;min-width:0}'+
  '.l4a .bd{font-weight:700;font-size:12px;color:var(--l4-ac);letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '.l4a .tg{flex:none;font-size:10px;font-weight:500;line-height:1.55;color:var(--l4-mu);opacity:.72;border:1px solid var(--l4-ln);border-radius:4px;padding:0 4px;background:var(--l4-chip);white-space:nowrap}'+
  '.l4a .tt{font-weight:600;font-size:15px;margin:2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--l4-fg)}'+
  '.l4a .sb{color:var(--l4-mu);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '.l4a .rt{flex:none;text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:3px}'+
  '.l4a .pr{font-weight:700;font-size:17px;color:var(--l4-ac);white-space:nowrap;font-variant-numeric:tabular-nums;line-height:1.2}'+
  '.l4a .cd{display:inline-block;font:11.5px/1.4 ui-monospace,Menlo,monospace;border:1px dashed var(--l4-ln);background:var(--l4-chip);color:var(--l4-ac);padding:1px 6px;border-radius:6px;cursor:copy;white-space:nowrap}'+
  '.l4a .bt{flex:none;align-self:center;background:var(--l4-btbg);color:var(--l4-btfg);font-weight:600;font-size:13px;padding:8px 14px;border-radius:8px;white-space:nowrap;border:1px solid transparent;line-height:1.3}'+
  '.l4a:hover .bt{filter:brightness(1.07)}'+
  '.l4a.s-card{width:100%;max-width:100%}'+
  '.l4a.s-300x250{width:300px;max-width:100%;height:250px;flex-direction:column}'+
  '.l4a.s-300x250 .in{flex-direction:column;align-items:stretch;padding:18px;justify-content:space-between;gap:8px}'+
  '.l4a.s-300x250 .tt{white-space:normal;font-size:17px}.l4a.s-300x250 .pr{font-size:24px}'+
  '.l4a.s-300x250 .rt{flex-direction:row;align-items:center;text-align:left;gap:8px}'+
  '.l4a.s-300x250 .bt{align-self:stretch;text-align:center;padding:10px}'+
  '.l4a.s-728x90{width:100%;max-width:728px;height:90px}.l4a.s-728x90 .in{align-items:center;gap:18px}'+
  '.l4a.s-320x100{width:100%;max-width:320px;height:100px}.l4a.s-320x100 .in{align-items:center;padding:10px 12px;gap:8px}'+
  '.l4a.s-320x100 .sb{display:none}.l4a.s-320x100 .pr{font-size:16px}.l4a.s-320x100 .bt{padding:6px 10px;font-size:12px}'+
  '@media(max-width:420px){.l4a.s-card .in{padding:11px 12px;gap:8px}.l4a.s-card .pr{font-size:16px}.l4a.s-card .bt{padding:7px 11px;font-size:12.5px}.l4a.s-card .cd{font-size:11px;padding:1px 5px}}'+
  '@media(max-width:340px){.l4a.s-card .sb{display:none}}';
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function pick(list,group,id){
    if(id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i]}
    var L=list.filter(function(a){return group==='all'||!group||a.group===group});if(!L.length)return null;
    var t=0;L.forEach(function(a){t+=a.weight||1});var r=Math.random()*t;
    for(var j=0;j<L.length;j++){r-=L[j].weight||1;if(r<=0)return L[j]}return L[0]}
  function parseColor(c){
    if(!c)return null;c=String(c).trim();
    var m=c.match(/^#([0-9a-f]{3,8})$/i);
    if(m){var h=m[1];if(h.length===3||h.length===4)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];if(h.length>=6)return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
    m=c.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
    if(m)return [+m[1],+m[2],+m[3]];
    return null}
  function lin(v){v=v/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}
  function lum(r){return r?0.2126*lin(r[0])+0.7152*lin(r[1])+0.0722*lin(r[2]):0}
  function mix(a,b,w){return [Math.round(a[0]*w+b[0]*(1-w)),Math.round(a[1]*w+b[1]*(1-w)),Math.round(a[2]*w+b[2]*(1-w))]}
  function hex(r){function p(v){var s=v.toString(16);return s.length<2?'0'+s:s}return '#'+p(r[0])+p(r[1])+p(r[2])}
  function isDark(){
    var t=document.documentElement.getAttribute('data-th');
    if(t==='dark')return true; if(t==='light')return false;
    try{var bg=getComputedStyle(document.body).backgroundColor,m=bg.match(/\d+(\.\d+)?/g);
      if(m&&m.length>=3&&!((m[3]!==undefined&&+m[3]===0))){return lum([+m[0],+m[1],+m[2]])<0.35}}catch(e){}
    return !!(window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches)
  }
  function sitePalette(){
    var root=getComputedStyle(document.documentElement), body=document.body?getComputedStyle(document.body):null;
    function v(n){try{return (root.getPropertyValue(n)||'').trim()}catch(e){return ''}}
    var card=v('--card')||v('--surface')||v('--panel')||'';
    var bg=v('--bg')||v('--paper')||'';
    var fg=v('--ink')||'';
    var mu=v('--mut')||v('--muted')||v('--ink-2')||v('--ink-3')||'';
    var ln=v('--line')||v('--border')||'';
    var ac=v('--acc')||v('--red')||v('--accent')||'';
    var bodyBg=body?parseColor(body.backgroundColor):null, bodyFg=body?parseColor(body.color):null;
    var baseRgb=parseColor(card)||parseColor(bg)||bodyBg;
    var dark=baseRgb?lum(baseRgb)<0.35:isDark();
    if(!fg&&bodyFg)fg=hex(bodyFg);
    if(!card)card=dark?'#1c1d20':'#fffdf9';
    if(!fg)fg=dark?'#ececee':'#1d1b18';
    if(!mu)mu=dark?'#9a9aa2':'#6b6660';
    if(!ln)ln=dark?'#2e3034':'#e6e0d6';
    if(!ac)ac=dark?'#d9655a':'#b81f1a';
    var cR=parseColor(card)||(dark?[28,29,32]:[255,255,255]);
    var aR=parseColor(ac)||(dark?[217,101,90]:[184,31,26]);
    var btBg,btFg;
    if(dark){btBg=hex(mix(aR,cR,0.55));btFg=fg}
    else{btBg=hex(aR);btFg=lum(aR)>0.55?'#1d1b18':'#ffffff'}
    return {card:card,fg:fg,mu:mu,ln:ln,ac:ac,btBg:btBg,btFg:btFg,chip:hex(mix(aR,cR,dark?0.12:0.07)),dark:dark}
  }
  function applyPalette(card,p){
    card.style.setProperty('--l4-card',p.card);
    card.style.setProperty('--l4-fg',p.fg);
    card.style.setProperty('--l4-mu',p.mu);
    card.style.setProperty('--l4-ln',p.ln);
    card.style.setProperty('--l4-ac',p.ac);
    card.style.setProperty('--l4-btbg',p.btBg);
    card.style.setProperty('--l4-btfg',p.btFg);
    card.style.setProperty('--l4-chip',p.chip);
    card.classList.toggle('l4-dark',p.dark);
    card.classList.toggle('l4-light',!p.dark);
  }
  function syncTheme(){
    var p=sitePalette();
    document.querySelectorAll('.l4-ad .l4a').forEach(function(c){applyPalette(c,p)});
  }
  function render(el,a){
    var size=el.getAttribute('data-size')||'card';
    var mode=el.getAttribute('data-mode')||'aff', href=(mode==='hei5'&&a.hei5)?a.hei5:a.url, cta=(mode==='hei5'&&a.group!=='hei5')?'看更多优惠':(a.cta||'查看');
    var code=a.code?'<span class="cd" title="点击复制" data-code="'+esc(a.code)+'">码 '+esc(a.code)+'</span>':'';
    var tg=(href.indexOf('hei5.life404.cc')>-1)?'':'<span class="tg">推广</span>';
    var tx='<span class="tx"><span class="brand"><span class="bd">'+esc(a.brand)+'</span>'+tg+'</span><div class="tt">'+esc(a.title)+'</div><div class="sb">'+esc(a.sub)+'</div></span>';
    var h='<a class="l4a s-'+esc(size)+'" href="'+esc(href)+'" target="_blank" rel="'+(href.indexOf('hei5.life404.cc')>-1?'noopener':'sponsored nofollow noopener')+'">'+
      '<span class="bar"></span><span class="in">'+
      (size==='300x250'
        ?tx+'<span class="rt"><span class="pr">'+esc(a.price)+'</span>'+code+'</span><span class="bt">'+esc(cta)+' →</span>'
        :tx+'<span class="rt"><span class="pr">'+esc(a.price)+'</span>'+code+'</span><span class="bt">'+esc(cta)+'</span>')+
      '</span></a>';
    el.innerHTML=h;
    var card=el.querySelector('.l4a');if(card)applyPalette(card,sitePalette());
    var c=el.querySelector('.cd');if(c)c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
      var v=c.getAttribute('data-code');(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){c.textContent='已复制 ✓'},function(){c.textContent='码 '+v})});
  }
  function run(data){
    var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
    document.querySelectorAll('.l4-ad').forEach(function(el){var a=pick(data.ads,el.getAttribute('data-group')||'all',el.getAttribute('data-id'));if(a)render(el,a)});
    try{new MutationObserver(syncTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-th','data-theme','class']})}catch(e){}
    try{var mq=matchMedia('(prefers-color-scheme:dark)');mq.addEventListener?mq.addEventListener('change',syncTheme):mq.addListener&&mq.addListener(syncTheme)}catch(e){}
  }
  function go(){fetch(SRC,{cache:'no-cache'}).then(function(r){return r.json()}).then(run).catch(function(){})}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
