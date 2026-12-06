/* 이모지 → 먹보아빠 일러스트 아이콘 (v1). 끄려면 이 파일 include 제거 */
(function(){
var M={"🛒": "/ui/emo/1f6d2.webp", "👍": "/ui/emo/1f44d.webp", "📝": "/ui/emo/1f4dd.webp", "⚠": "/ui/emo/26a0.webp", "📷": "/ui/emo/1f4f7.webp", "🌬": "/ui/emo/1f32c.webp", "📥": "/ui/emo/1f4e5.webp", "🍚": "/ui/emo/1f35a.webp", "🥄": "/ui/emo/1f944.webp", "💡": "/ui/emo/1f4a1.webp", "🧊": "/ui/emo/1f9ca.webp", "🥩": "/ui/emo/1f969.webp", "🌏": "/ui/emo/1f30f.webp", "📞": "/ui/emo/1f4de.webp", "💬": "/ui/emo/1f4ac.webp", "🔪": "/ui/emo/1f52a.webp", "❄": "/ui/emo/2744.webp", "🔥": "/ui/emo/1f525.webp", "⚖": "/ui/emo/2696.webp", "🍲": "/ui/emo/1f372.webp", "💧": "/ui/emo/1f4a7.webp", "🍳": "/ui/emo/1f373.webp", "🍽": "/ui/emo/1f37d.webp", "🎬": "/ui/emo/1f3ac.webp", "📊": "/ui/emo/1f4ca.webp", "⏰": "/ui/emo/23f0.webp", "🥦": "/ui/emo/1f966.webp", "⭐": "/ui/emo/2b50.webp", "🍝": "/ui/emo/1f35d.webp", "😋": "/ui/emo/1f60b.webp", "🍖": "/ui/emo/1f356.webp", "😐": "/ui/emo/1f610.webp", "🌙": "/ui/emo/1f319.webp", "🙅": "/ui/emo/1f645.webp", "🌊": "/ui/emo/1f30a.webp", "🧩": "/ui/emo/1f9e9.webp", "🦐": "/ui/emo/1f990.webp", "🐟": "/ui/emo/1f41f.webp", "🫘": "/ui/emo/1fad8.webp", "🌿": "/ui/emo/1f33f.webp", "🥢": "/ui/emo/1f962.webp", "🧀": "/ui/emo/1f9c0.webp", "🖨": "/ui/emo/1f5a8.webp", "🧰": "/ui/emo/1f9f0.webp", "♨": "/ui/emo/2668.webp", "🥬": "/ui/emo/1f96c.webp", "🔔": "/ui/emo/1f514.webp", "🫗": "/ui/emo/1fad7.webp", "🥚": "/ui/emo/1f95a.webp", "🥛": "/ui/emo/1f95b.webp", "🥜": "/ui/emo/1f95c.webp", "🍎": "/ui/emo/1f34e.webp", "🕙": "/ui/emo/1f559.webp", "🐮": "/ui/emo/1f42e.webp", "🐷": "/ui/emo/1f437.webp", "🐔": "/ui/emo/1f414.webp", "💩": "/ui/emo/1f4a9.webp", "☀": "/ui/emo/2600.webp", "🦠": "/ui/emo/1f9a0.webp", "🏥": "/ui/emo/1f3e5.webp", "🖼": "/ui/emo/1f5bc.webp", "👨‍👩‍👧": "/ui/emo/1f468-200d-1f469-200d-1f467.webp", "🧣": "/ui/emo/1f9e3.webp", "🧷": "/ui/emo/1f9f7.webp", "🍙": "/ui/emo/1f359.webp", "🥞": "/ui/emo/1f95e.webp", "🥖": "/ui/emo/1f956.webp", "🧁": "/ui/emo/1f9c1.webp", "🤱": "/ui/emo/1f931.webp", "🛏": "/ui/emo/1f6cf.webp", "📹": "/ui/emo/1f4f9.webp", "🛁": "/ui/emo/1f6c1.webp", "👃": "/ui/emo/1f443.webp", "📏": "/ui/emo/1f4cf.webp", "🔧": "/ui/emo/1f527.webp", "🦀": "/ui/emo/1f980.webp", "🐚": "/ui/emo/1f41a.webp", "🥑": "/ui/emo/1f951.webp", "🍶": "/ui/emo/1f376.webp", "🩸": "/ui/emo/1fa78.webp", "⚡": "/ui/emo/26a1.webp", "🥘": "/ui/emo/1f958.webp", "🧺": "/ui/emo/1f9fa.webp", "⏱": "/ui/emo/23f1.webp", "📈": "/ui/emo/1f4c8.webp", "🧂": "/ui/emo/1f9c2.webp", "🍬": "/ui/emo/1f36c.webp", "🧼": "/ui/emo/1f9fc.webp", "😣": "/ui/emo/1f623.webp", "💗": "/ui/emo/1f497.webp", "😝": "/ui/emo/1f61d.webp", "🍯": "/ui/emo/1f36f.webp", "🌅": "/ui/emo/1f305.webp", "🙌": "/ui/emo/1f64c.webp", "🏛": "/ui/emo/1f3db.webp", "🍞": "/ui/emo/1f35e.webp", "🫨": "/ui/emo/1fae8.webp", "📲": "/ui/emo/1f4f2.webp", "📌": "/ui/emo/1f4cc.webp", "😖": "/ui/emo/1f623.webp", "🚨": "/ui/care/ic-siren.webp", "🤒": "/ui/care/ic-fever.webp", "🌡": "/ui/care/ic-fever.webp", "🧴": "/ui/care/ic-lotion.webp", "🗓": "/ui/care/ic-calendar.webp", "📅": "/ui/care/ic-calendar.webp", "🤲": "/ui/care/ic-hands.webp", "🌀": "/ui/care/ic-spiral.webp", "🦷": "/ui/care/ic-tooth.webp", "🪥": "/ui/care/ic-brush.webp", "🩺": "/ui/care/ic-stetho.webp", "👶": "/ui/care/ic-baby.webp", "🧸": "/ui/care/ic-bear.webp", "🍼": "/ui/care/ic-bottle.webp", "📖": "/ui/care/ic-books.webp", "🥣": "/ui/care/ic-bowl.webp", "🧳": "/ui/care/ic-outing.webp"};
var K=Object.keys(M).sort(function(a,b){return b.length-a.length});
var esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')};
var RE=new RegExp('('+K.map(esc).join('|')+')\uFE0F?','g');
var TEST=new RegExp(RE.source);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,TITLE:1,NOSCRIPT:1,CODE:1,PRE:1};
function swap(t){
  var s=t.nodeValue; if(!s||!TEST.test(s)) return;
  var p=t.parentNode; if(!p||SKIP[p.nodeName]||p.closest&&p.closest('svg,[contenteditable],.no-emo')) return;
  var f=document.createDocumentFragment(),last=0,m; RE.lastIndex=0;
  while((m=RE.exec(s))){
    if(m.index>last) f.appendChild(document.createTextNode(s.slice(last,m.index)));
    var i=document.createElement('img'); i.src=M[m[1]]; i.alt=''; i.className='emo'; i.setAttribute('aria-hidden','true'); i.decoding='async';
    f.appendChild(i); last=RE.lastIndex;
  }
  if(last<s.length) f.appendChild(document.createTextNode(s.slice(last)));
  p.replaceChild(f,t);
}
function walk(n){
  if(n.nodeType===3){swap(n);return}
  if(n.nodeType!==1||SKIP[n.nodeName]) return;
  var w=document.createTreeWalker(n,4,null),a=[],x; while((x=w.nextNode())) a.push(x);
  a.forEach(swap);
}
var st=document.createElement('style');
st.textContent='img.emo{height:1.35em;width:1.35em;vertical-align:-0.28em;display:inline-block;margin:0 .05em;object-fit:contain}';
document.head.appendChild(st);
var q=[],sch=false;
function flush(){sch=false;var b=q;q=[];b.forEach(walk)}
function start(){
  walk(document.body);
  new MutationObserver(function(ms){ms.forEach(function(r){
    if(r.type==='characterData') q.push(r.target); else r.addedNodes.forEach(function(n){q.push(n)});
  }); if(!sch){sch=true;requestAnimationFrame(flush)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.body) start(); else document.addEventListener('DOMContentLoaded',start);
})();
