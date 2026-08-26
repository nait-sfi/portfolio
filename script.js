  // mobile nav toggle
  const toggle = document.getElementById('navToggle');
  const sidebar = document.getElementById('sidebar');
  toggle?.addEventListener('click', () => sidebar.classList.toggle('open'));

  // nav clicks
  document.querySelectorAll('.tree-item[data-target]').forEach(item=>{
    item.addEventListener('click', ()=>{
      const id = item.getAttribute('data-target');
      document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
      sidebar.classList.remove('open');
    });
  });

  // active section highlight
  const sections = document.querySelectorAll('.section[id]');
  const navItems = document.querySelectorAll('.tree-item[data-target]');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        navItems.forEach(n=>n.classList.toggle('active', n.dataset.target === e.target.id));
      }
    });
  }, {rootMargin:'-40% 0px -50% 0px', threshold:0});
  sections.forEach(s=>io.observe(s));

  // terminal
  const termBody = document.getElementById('term-body');
  const termInput = document.getElementById('term-input');
  const commands = {
    help: `Available commands:\n  about      — who I am\n  skills     — tech stack\n  projects   — list projects\n  contact    — how to reach me\n  sudo hire-me\n  clear      — clear the screen`,
    about: `Nouaamane Ait Sfia — Full-Stack Developer based in Agadir, Morocco.\nReact / Node.js / Laravel / Python, with a growing interest in how LLMs work under the hood.`,
    skills: `Frontend: React, Next.js, Vue, Angular, TypeScript\nBackend: Node.js, Python, Express, NestJS, Java/Spring, Laravel\nDB: MongoDB, PostgreSQL, MySQL\nAI: Constrained decoding, function calling`,
    projects: `Rento              — roommate-matching platform\nRedLine            — Laravel freelance marketplace\nBook_express       — REST API for books\neventoV2           — event management app\ncall-me-baby       — constrained-decoding LLM prototype\nFly-in the Sky     — multi-drone routing simulator\ncodexion           — POSIX threads concurrency simulation\nNutri-App           — personalized nutrition planner\nReWaste            — skip selector with live API data\nCinema             — cinema reservations front end\nStock Management   — mobile inventory tracker\n→ github.com/nait-sfi`,
    contact: `Email:    nouamaneaitsfia@gmail.com\nPhone:    +212 666-932-934\nGitHub:   github.com/nait-sfi\nLinkedIn: linkedin.com/in/aitsfia-nouaamane`,
    whoami: `nait-sfi`,
  };

  function printLine(html, cls){
    const div = document.createElement('div');
    div.className = 'line' + (cls ? ' '+cls : '');
    div.innerHTML = html;
    termBody.appendChild(div);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function runCommand(raw){
    const cmd = raw.trim();
    printLine(`<span class="p">visitor@portfolio:~$</span> ${escapeHtml(cmd)}`);
    if(!cmd) return;
    const lower = cmd.toLowerCase();
    if(lower === 'clear'){
      termBody.innerHTML = '';
      return;
    }
    if(lower === 'sudo hire-me'){
      printLine(`Permission granted. Redirecting to email…`, 'out');
      setTimeout(()=>{ window.location.href = 'mailto:nouamaneaitsfia@gmail.com'; }, 500);
      return;
    }
    if(commands[lower]){
      printLine(escapeHtml(commands[lower]).replace(/\n/g,'<br>'), 'out');
    } else {
      printLine(`command not found: ${escapeHtml(cmd)} — type <b>help</b>`, 'out');
    }
  }

  function escapeHtml(str){
    return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  termInput?.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
      runCommand(termInput.value);
      termInput.value = '';
    }
  });
