/* ═══════════════════════════════════════════
   BISHOY MILAD — Web Dev Course
   main.js
   ═══════════════════════════════════════════ */

(function() {
  'use strict';

  /* ── CURSOR ── */
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursorTrail');

  if (cursor && trail) {
    let mx = 0, my = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    function animateCursor() {
      tx += (mx - tx) * 0.15;
      ty += (my - ty) * 0.15;
      cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
      trail.style.left  = tx + 'px'; trail.style.top  = ty + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // إخفاء المؤشر المخصص على الموبايل
    if ('ontouchstart' in window) {
      cursor.style.display = 'none';
      trail.style.display  = 'none';
    }
  }

  /* ── NAVBAR SCROLL EFFECT ── */
  const nav = document.getElementById('mainNav');
  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.style.boxShadow = y > 10 ? '0 4px 30px rgba(0,0,0,.5)' : 'none';
      lastScroll = y;
    });
  }

  /* ── SMOOTH SCROLL FOR ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ══════════════════════════════════════
     LESSONS PAGE — TABS & ACCORDION
  ══════════════════════════════════════ */

  /* تابات HTML / CSS / JS */
  const tabs = document.querySelectorAll('.tab-bar .tab');
  const wraps = {
    html: document.getElementById('tab-html'),
    css:  document.getElementById('tab-css'),
    js:   document.getElementById('tab-js')
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      Object.values(wraps).forEach(w => w && w.classList.add('hidden'));
      if (wraps[key]) wraps[key].classList.remove('hidden');
    });
  });

  /* فتح/قفل كروت الدروس */
  document.querySelectorAll('.lesson-card .lc-header').forEach(header => {
    header.addEventListener('click', () => {
      const card = header.closest('.lesson-card');
      const isOpen = card.classList.contains('open');

      // لو عايز تفتح واحد بس في نفس الوقت، شيل التعليق من السطر الجاي
      // document.querySelectorAll('.lesson-card.open').forEach(c => c.classList.remove('open'));

      card.classList.toggle('open', !isOpen);
    });
  });

  /* ══════════════════════════════════════
     LAB PAGE — EDITORS & PREVIEW
  ══════════════════════════════════════ */

  const btnSingle   = document.getElementById('btnSingle');
  const btnProject  = document.getElementById('btnProject');
  const singleMode  = document.getElementById('singleMode');
  const projectMode = document.getElementById('projectMode');

  function setLabMode(mode) {
    if (mode === 'single') {
      btnSingle?.classList.add('active');
      btnProject?.classList.remove('active');
      singleMode?.classList.remove('hidden');
      projectMode?.classList.add('hidden');
    } else {
      btnProject?.classList.add('active');
      btnSingle?.classList.remove('active');
      projectMode?.classList.remove('hidden');
      singleMode?.classList.add('hidden');
    }
  }

  btnSingle?.addEventListener('click',  () => setLabMode('single'));
  btnProject?.addEventListener('click', () => setLabMode('project'));

  /* ── Single Mode: Language Switcher ── */
  const lsBtns = document.querySelectorAll('.lang-selector .ls-btn');
  const singleEditor = document.getElementById('singleEditor');
  const singleFilename = document.getElementById('singleFilename');

  const langMeta = {
    html: { filename: 'index.html', placeholder: '<!-- Write your HTML here -->' },
    css:  { filename: 'style.css',  placeholder: '/* Write your CSS here */' },
    js:   { filename: 'script.js',   placeholder: '// Write your JavaScript here' }
  };

  lsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      lsBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (singleFilename) singleFilename.textContent = langMeta[lang].filename;
      if (singleEditor) {
        singleEditor.placeholder = langMeta[lang].placeholder;
        // نحتفظ بالكود اللي اتكتب عشان نرجعله لما يرجع للغة تاني
        singleEditor.dataset.lang = lang;
      }
    });
  });

  /* ── Line Numbers ── */
  function updateLineNumbers(textarea, numsEl) {
    if (!textarea || !numsEl) return;
    const lines = textarea.value.split('\n').length;
    numsEl.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
  }

  function bindLineNumbers(textarea, numsEl) {
    if (!textarea) return;
    textarea.addEventListener('input',  () => updateLineNumbers(textarea, numsEl));
    textarea.addEventListener('scroll', () => { if (numsEl) numsEl.scrollTop = textarea.scrollTop; });
    updateLineNumbers(textarea, numsEl);
  }

  bindLineNumbers(document.getElementById('singleEditor'), document.getElementById('singleLines'));
  bindLineNumbers(document.getElementById('htmlEditor'),   document.getElementById('htmlLines'));
  bindLineNumbers(document.getElementById('cssEditor'),    document.getElementById('cssLines'));
  bindLineNumbers(document.getElementById('jsEditor'),     document.getElementById('jsLines'));

  /* ── Console Output ── */
  const consoleBox   = document.getElementById('consoleBox');
  const consoleOut   = document.getElementById('consoleOutput');
  const btnClearCon  = document.getElementById('btnClearConsole');

  function logToConsole(msg, type = 'log') {
    if (!consoleOut) return;
    const placeholder = consoleOut.querySelector('.con-placeholder');
    if (placeholder) placeholder.remove();

    const line = document.createElement('div');
    line.className = 'con-line con-' + type;
    line.textContent = '> ' + msg;
    consoleOut.appendChild(line);
    consoleOut.scrollTop = consoleOut.scrollHeight;
  }

  function clearConsole() {
    if (!consoleOut) return;
    consoleOut.innerHTML = '<div class="con-placeholder">console.log() output appears here...</div>';
  }

  btnClearCon?.addEventListener('click', clearConsole);

  /* ── Run Single Mode ── */
  const btnRunSingle = document.getElementById('btnRunSingle');
  const singlePreview = document.getElementById('singlePreview');

  btnRunSingle?.addEventListener('click', () => {
    if (!singleEditor || !singlePreview) return;
    clearConsole();

    const lang = singleEditor.dataset.lang || 'html';
    const code = singleEditor.value;

    if (lang === 'html') {
      const doc = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"><style>body{font-family:sans-serif;padding:20px;color:#333;}</style></head>
        <body>${code}</body>
        </html>`;
      singlePreview.srcdoc = doc;
    }
    else if (lang === 'css') {
      const doc = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8">
        <style>${code}</style>
        </head>
        <body>
          <h1>CSS Preview</h1>
          <p class="demo">This is a demo paragraph.</p>
          <button class="btn">Demo Button</button>
          <div class="box">Demo Box</div>
        </body>
        </html>`;
      singlePreview.srcdoc = doc;
    }
    else if (lang === 'js') {
      // لـ JS بنعمل iframe منفصل عشان نقدر نمسك console.log
      const wrapped = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"></head>
        <body>
        <script>
          (function(){
            const original = console.log;
            console.log = function(...args){
              original.apply(console, args);
              try {
                window.parent.postMessage({type:'lab-console', data: args.map(a=>String(a)).join(' ')}, '*');
              } catch(e){}
            };
            console.error = function(...args){
              original.apply(console, args);
              try {
                window.parent.postMessage({type:'lab-console-err', data: args.map(a=>String(a)).join(' ')}, '*');
              } catch(e){}
            };
          })();
        <\/script>
        <script>
          try {
            ${code}
          } catch(err) {
            console.error(err.message);
          }
        <\/script>
        </body>
        </html>`;
      singlePreview.srcdoc = wrapped;
    }
  });

  /* استقبال رسائل console من الـ iframe */
  window.addEventListener('message', e => {
    if (e.data?.type === 'lab-console')      logToConsole(e.data.data, 'log');
    if (e.data?.type === 'lab-console-err')  logToConsole(e.data.data, 'err');
  });

  /* ── Run Project Mode ── */
  const btnRunProject  = document.getElementById('btnRunProject');
  const projectPreview = document.getElementById('projectPreview');
  const htmlEditor     = document.getElementById('htmlEditor');
  const cssEditor      = document.getElementById('cssEditor');
  const jsEditor       = document.getElementById('jsEditor');

  btnRunProject?.addEventListener('click', () => {
    if (!projectPreview) return;
    clearConsole();

    const html = htmlEditor?.value || '';
    const css  = cssEditor?.value  || '';
    const js   = jsEditor?.value   || '';

    const doc = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8">
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>
          (function(){
            const original = console.log;
            console.log = function(...args){
              original.apply(console, args);
              try {
                window.parent.postMessage({type:'lab-console', data: args.map(a=>String(a)).join(' ')}, '*');
              } catch(e){}
            };
            console.error = function(...args){
              original.apply(console, args);
              try {
                window.parent.postMessage({type:'lab-console-err', data: args.map(a=>String(a)).join(' ')}, '*');
              } catch(e){}
            };
          })();
        <\/script>
        <script>
          try {
            ${js}
          } catch(err) {
            console.error(err.message);
          }
        <\/script>
      </body>
      </html>`;

    projectPreview.srcdoc = doc;
  });

  /* ── Clear Buttons ── */
  document.getElementById('btnClearSingle')?.addEventListener('click', () => {
    if (singleEditor) { singleEditor.value = ''; updateLineNumbers(singleEditor, document.getElementById('singleLines')); }
  });
  document.getElementById('btnClearPreviewSingle')?.addEventListener('click', () => {
    if (singlePreview) singlePreview.srcdoc = '';
  });
  document.getElementById('btnClearProject')?.addEventListener('click', () => {
    if (htmlEditor) { htmlEditor.value = ''; updateLineNumbers(htmlEditor, document.getElementById('htmlLines')); }
    if (cssEditor)  { cssEditor.value  = ''; updateLineNumbers(cssEditor,  document.getElementById('cssLines')); }
    if (jsEditor)   { jsEditor.value   = ''; updateLineNumbers(jsEditor,   document.getElementById('jsLines')); }
  });
  document.getElementById('btnClearPreviewProject')?.addEventListener('click', () => {
    if (projectPreview) projectPreview.srcdoc = '';
  });

  /* ── Load Template (Project Mode) ── */
  const btnLoadTemplate = document.getElementById('btnLoadTemplate');
  btnLoadTemplate?.addEventListener('click', () => {
    if (htmlEditor) {
      htmlEditor.value = `<h1>Hello World!</h1>
<p>Welcome to your first project.</p>
<button id="clickMe">Click me!</button>
<div id="output"></div>`;
      updateLineNumbers(htmlEditor, document.getElementById('htmlLines'));
    }
    if (cssEditor) {
      cssEditor.value = `body {
  font-family: 'Segoe UI', sans-serif;
  background: #f0f0f0;
  padding: 40px;
  text-align: center;
}
h1 {
  color: #6c63ff;
}
button {
  padding: 10px 20px;
  background: #6c63ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
#output {
  margin-top: 20px;
  font-size: 1.2rem;
  color: #333;
}`;
      updateLineNumbers(cssEditor, document.getElementById('cssLines'));
    }
    if (jsEditor) {
      jsEditor.value = `const btn = document.getElementById('clickMe');
const out = document.getElementById('output');

btn.addEventListener('click', () => {
  out.textContent = 'You clicked the button! 🎉';
  console.log('Button clicked at: ' + new Date().toLocaleTimeString());
});`;
      updateLineNumbers(jsEditor, document.getElementById('jsLines'));
    }
  });

  /* ── Tab key support in textareas ── */
  document.querySelectorAll('.code-textarea').forEach(ta => {
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = ta.selectionStart;
        const end   = ta.selectionEnd;
        ta.value = ta.value.substring(0, start) + '  ' + ta.value.substring(end);
        ta.selectionStart = ta.selectionEnd = start + 2;
      }
    });
  });

  /* ══════════════════════════════════════
     SCROLL REVEAL (simple)
  ══════════════════════════════════════ */
  const revealEls = document.querySelectorAll('.fade-up');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.style.opacity = '1';
          en.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(32px)';
      el.style.transition = 'opacity .8s ease, transform .8s ease';
      io.observe(el);
    });
  }

})();