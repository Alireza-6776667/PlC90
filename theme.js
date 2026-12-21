/* theme.js
   Visual design of the app: a technical drawing sheet.
   Why a script and not a .css file: the CSP in index.html only allows inline styles,
   so the CSS is injected as a <style> element after the page's own style.
   Loaded by security.js. To change the look, edit only this file. */
(function () {
  'use strict';
  var CSS = `
:root{--bg:#d3dad7;--card:#f2f4f1;--text:#17242e;--hint:#566872;--acc:#2347c4;--on:#c2410c;--ok:#0f7a4f;--err:#c62d33;--wire:#8b9aa3;--line:#bcc7c3;
--gl:var(--card);--bd:color-mix(in srgb,var(--text) 24%,transparent);--hl:0 0 0 0 transparent;--bl:none;--sh:0 0 0 0 transparent}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#19232e;--card:#222e3b;--text:#e3e9ec;--hint:#94a5b0;--acc:#86a8ff;--on:#e8731a;--ok:#4cd08a;--err:#ff7a7f;--wire:#5d6f7c;--line:#34434f;--hl:0 0 0 0 transparent;--bl:none;--sh:0 0 0 0 transparent;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#19232e;--card:#222e3b;--text:#e3e9ec;--hint:#94a5b0;--acc:#86a8ff;--on:#e8731a;--ok:#4cd08a;--err:#ff7a7f;--wire:#5d6f7c;--line:#34434f;--hl:0 0 0 0 transparent;--bl:none;--sh:0 0 0 0 transparent;color-scheme:dark}
body{font-family:"Vazirmatn","IBM Plex Sans Arabic","Noto Sans Arabic","Segoe UI",Tahoma,system-ui,sans-serif}
body::before{display:none}
button{border-radius:4px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;border:1px solid var(--bd);transition:background .15s,border-color .15s}
button:active{transform:translateY(1px)}
@media (hover:hover){button:hover{border-color:var(--text)}}

/* home: title block */
#home{max-width:680px;padding:20px 16px 36px}
.hero{display:grid;grid-template-columns:76px 1fr;text-align:start;padding:0;margin-bottom:16px;border:1.5px solid var(--text);background:var(--card)}
.hero .lg{grid-row:1/3;position:relative;width:auto;height:auto;min-height:76px;margin:0;border-radius:0;border:0;border-inline-end:1.5px solid var(--text);background:none;box-shadow:none;font-size:0;-webkit-backdrop-filter:none;backdrop-filter:none}
.hero .lg::before{content:"";position:absolute;left:50%;top:50%;width:60px;height:2px;margin:-1px 0 0 -30px;background:var(--text)}
.hero .lg::after{content:"";position:absolute;left:50%;top:50%;width:30px;height:24px;margin:-12px 0 0 -15px;border:2px solid var(--text);border-radius:3px;background:radial-gradient(circle at 70% 50%,var(--on) 0 4px,transparent 4.5px),var(--card)}
.hero h1{font-size:22px;margin:0;padding:12px 14px 2px;font-weight:800;align-self:end}
.hero p{padding:0 14px 12px;font-size:13px}
.cont{border-radius:4px;border-inline-start:4px solid var(--on);padding:10px 12px;margin-bottom:14px;box-shadow:none}
.pvw{border-radius:3px;background:var(--bg)}
.tl{gap:8px}
.tl button{border-radius:4px;min-height:72px;padding:12px 14px;box-shadow:none;justify-content:flex-end}
.tl button span{display:none}
.tl button:first-child{background:var(--text);color:var(--card);border-color:var(--text)}
.tl button:first-child small{color:inherit}
#home h2{font-size:14px;margin:26px 0 10px;padding-bottom:6px;border-bottom:1px solid var(--bd)}
.pcb{border-radius:4px;padding:8px;box-shadow:none}
.pm{border-radius:4px;top:12px;inset-inline-end:12px}
.em{border:1px dashed var(--bd);border-radius:4px}

/* editor */
#ed{padding:6px;gap:6px}
header{border-radius:6px;padding:5px 6px;gap:2px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
.ib{border-color:transparent;background:transparent;border-radius:4px}
@media (hover:hover){.ib:hover{background:color-mix(in srgb,var(--text) 8%,transparent);border-color:transparent}}
.ib.on{background:color-mix(in srgb,var(--acc) 16%,transparent);border-color:var(--acc);color:var(--acc)}
.runb{border-radius:4px;height:38px;padding:0 16px;background:var(--text);color:var(--card);border-color:var(--text);box-shadow:none}
.runb.stop{background:var(--err);border-color:var(--err);color:#fff;box-shadow:none}
.chip::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:6px;background:var(--line);border:1px solid var(--hint)}
header:has(.runb.stop) .chip::before{background:var(--ok);border-color:var(--ok)}
.pal{border-radius:6px;padding:6px 8px 8px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
.cats{gap:0;margin-bottom:8px;border-bottom:1px solid var(--bd)}
.cats button{border:0;border-bottom:2px solid transparent;border-radius:0;background:none;padding:7px 12px;margin-bottom:-1px;color:var(--hint)}
.cats button.on{background:none;color:var(--text);font-weight:700;border-bottom-color:var(--acc)}
#sq{border-radius:4px;background:transparent;margin-inline-start:auto}
.chips{gap:5px}
.chips button{border-radius:3px;border:1.5px solid var(--text);padding:6px 12px;font-weight:700}
@media (hover:hover){.chips button:hover{background:var(--text);color:var(--card)}}
#ws{border-radius:6px;border:1px solid var(--text);background-color:var(--card);background-image:radial-gradient(var(--line) 1.2px,transparent 1.2px);box-shadow:inset 0 0 0 6px var(--card),inset 0 0 0 7px var(--line)}
.zc button{border-radius:4px}
#chc,#tut{border-radius:6px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 4px 16px rgba(0,0,0,.14);border-inline-start:4px solid var(--acc)}
#tut{border-inline-start-color:var(--ok)}
#tut .dn{color:var(--ok)}
#chc .pr{background:var(--acc);color:var(--card);border-color:var(--acc)}
#chr[data-ok="1"]{color:var(--ok)}
#chr[data-ok="0"]{color:var(--err)}
#insp{border-radius:6px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;border-top:2px solid var(--text)}
#insp input,#insp select,#insp .dys label{border-radius:4px}
#tp{border-radius:6px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
.dg{color:var(--err)}

/* menu, dialogs, toast */
#mn{border-radius:6px;padding:4px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 8px 28px rgba(0,0,0,.22);animation:pop .14s ease-out}
#mn button{border-radius:4px;padding:10px 12px}
#md{background:rgba(18,28,38,.55);-webkit-backdrop-filter:none;backdrop-filter:none}
.mb{border-radius:8px;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 20px 60px rgba(0,0,0,.35);animation:pop .16s ease-out}
.mb h2{font-size:18px;padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid var(--bd)}
.mb textarea,.mb input,.mb select,.mb img,.mb details{border-radius:4px}
.mb .tt,.mb code{border-radius:3px}
.mb .ex{border-radius:4px;border-inline-start:4px solid var(--line)}
.mb .ex.dn{border-inline-start-color:var(--ok)}
#ts{border-radius:4px;border:0;background:var(--text);color:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}

/* the drawing itself */
.bk{fill:var(--card);stroke:var(--text);stroke-width:1.6;rx:3px;ry:3px}
.bk.sel{stroke:var(--acc);stroke-width:3}
.bk.hi{fill:var(--on);stroke:var(--on)}
.bk.nt{stroke:var(--hint)}
.w{stroke:var(--wire);stroke-width:2}
.w.on{stroke:var(--on);stroke-width:3}
.pin{stroke:var(--text)}
.pin.on{fill:var(--on);stroke:var(--on)}
.lamp{fill:var(--line);stroke:var(--text)}
.lamp.on{filter:drop-shadow(0 0 5px #ffb000)}
`;

  /* The app builds some labels with emoji in JS. Strip them so the UI stays plain. */
  var LEAD = /^[\s\u{1F000}-\u{1FAFF}\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u29C9\u2B00-\u2BFF\uFE0F\u200D]+/u;
  var TAIL = /[\s\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]+$/u;
  var SEL = '#mn button,.ex,#chc b,#insp button';

  function clean() {
    document.querySelectorAll(SEL).forEach(function (el) {
      var n = el.firstChild;
      if (!n || n.nodeType !== 3) return;
      var t = n.nodeValue, m = LEAD.exec(t);
      if (m) {
        if (m[0].indexOf('\u2705') > -1) el.classList.add('dn');   /* finished challenge */
        n.nodeValue = t.slice(m[0].length);
      }
    });
    var r = document.getElementById('chr');
    if (r && r.firstChild && r.firstChild.nodeType === 3) {
      var t = r.firstChild.nodeValue, m = LEAD.exec(t);
      if (m) { r.dataset.ok = m[0].indexOf('\u2705') > -1 ? '1' : '0'; t = t.slice(m[0].length); }
      t = t.replace(TAIL, '');
      if (t !== r.firstChild.nodeValue) r.firstChild.nodeValue = t;
    }
    var q = document.getElementById('sq');
    if (q && q.placeholder.indexOf('\uD83D') > -1) q.placeholder = 'جستجوی بلوک';
  }

  function start() {
    var s = document.createElement('style');
    s.id = 'theme-css';
    s.textContent = CSS;
    document.head.appendChild(s);
    var h = document.getElementById('th0');
    if (h) h.remove();
    var pend = 0;
    var mo = new MutationObserver(function () {
      if (pend) return;
      pend = 1;
      requestAnimationFrame(function () { pend = 0; clean(); });
    });
    ['home', 'mn', 'md', 'chc', 'insp', 'cats'].forEach(function (id) {
      var e = document.getElementById(id);
      if (e) mo.observe(e, { childList: true, subtree: true, characterData: true });
    });
    clean();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
