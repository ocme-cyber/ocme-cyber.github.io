import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
const projects = [
  { name: 'shorty', description: 'Shorty превращает длинные URL в короткие ссылки, которыми удобно делиться. Приложение построено на Express и TypeScript, а для работы с данными использует PostgreSQL и Redis.', stack: ['TypeScript', 'Express', 'EJS', 'Prisma', 'PostgreSQL', 'Redis'], angle: 3.45, screenshots: [] },
  { name: 'roommy', description: 'Roommy позволяет публиковать и просматривать объявления о жилье. У объявления есть фотографии, а для публикации предусмотрен пользовательский аккаунт. Страницы формируются на сервере с помощью EJS.', stack: ['TypeScript', 'Express', 'EJS', 'Prisma', 'PostgreSQL'], angle: 5.55, screenshots: [] },
  { name: 'reservation-system', description: 'Начальная версия системы бронирования на Java 21. В репозитории подготовлен каркас веб-приложения на Spring Boot и Spring MVC.', stack: ['Java 21', 'Spring Boot', 'Spring MVC', 'Maven'], angle: 2.49, screenshots: [] },
  { name: 'the-road-of-callback', description: 'Браузерная игра из восьми уровней. Для каждого уровня есть отдельная страница, а в игру можно войти через пользовательский аккаунт. Интерфейс использует шаблоны Handlebars, иллюстрации и звуковые эффекты.', stack: ['JavaScript', 'Express', 'Handlebars', 'PostgreSQL'], angle: .36, screenshots: [] }
];


const placeholders = (prefix) => Array.from({length:5}, (_, index) => ({
  name: `${prefix}-${String(index + 1).padStart(2,'0')}`,
  angle: 1.7 + index * 2.4,
  description: 'Здесь появится новый проект.',
  stack: [],
  screenshots: [],
  placeholder: true
}));
projects.forEach((project,index) => {
  project.category = ['Сокращение ссылок', 'Объявления о жилье', 'Система бронирования', 'Браузерная игра'][index];
});
const galaxies = [
  {id:'js', name:'JavaScript', projects:projects.filter(project => project.name !== 'reservation-system')},
  {id:'java', name:'Java', projects:[projects[2], ...placeholders('java')]},
  {id:'cyber', name:'Кибербезопасность', projects:placeholders('cyber')}
];
const github = 'https://github.com/ocme-cyber';
const email = 'iskanderyalaev08@gmail.com';
const orderLink = `mailto:${email}?subject=${encodeURIComponent('Заказать проект')}`;
const number = (index) => String(index + 1).padStart(2, '0');

function Starfield() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const stars = Array.from({length: 740}, () => [Math.random(), Math.random(), Math.random()]);
    function draw() {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      const ctx = canvas.getContext('2d');
      for (const [x,y,light] of stars) {
        ctx.fillStyle = `rgba(255,255,255,${light ** 3 * .66 + .04})`;
        ctx.beginPath();
        ctx.arc(x * canvas.width, y * canvas.height, (.3 + light ** 5 * 1.05) * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);
  return <canvas id="stars" ref={ref} aria-hidden="true"/>;
}

function Surface({index, kind, portrait = false}) {
  const canvas = useRef(null);
  useEffect(() => {
    const context = canvas.current.getContext('2d');
    const size = canvas.current.width;
    const image = context.createImageData(size, size);
    const seed = (x, y) => {
      const value = Math.sin(x * 127.1 + y * 311.7 + index * 53.8) * 43758.5453;
      return value - Math.floor(value);
    };
    function noise(x,y) {
      const ix = Math.floor(x), iy = Math.floor(y);
      const u = x - ix, v = y - iy;
      const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      const top = seed(ix, iy) * (1-a) + seed(ix+1, iy) * a;
      const bottom = seed(ix, iy+1) * (1-a) + seed(ix+1, iy+1) * a;
      return top * (1-b) + bottom * b;
    }
    const palette = {js:[1,1,1],java:[1.10,.98,.78],cyber:[.78,.96,1.12]}[kind];
    const craters = [[.29,.28,.13],[.72,.62,.16],[.35,.76,.075]];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const nx = 2 * (x + .5) / size - 1;
        const ny = 2 * (y + .5) / size - 1;
        const distance = nx * nx + ny * ny;
        if (portrait && distance >= 1) continue;
        const nz = portrait ? Math.sqrt(1 - distance) : 1;
        const u = portrait ? .5 + Math.atan2(nx, nz) / Math.PI : x / size;
        const v = portrait ? .5 + Math.asin(ny) / Math.PI : y / size;
        const relief = noise(u*6,v*6)*.55 + noise(u*17,v*17)*.27 + noise(u*49,v*49)*.18;
        let tone = 164 + relief * 101 + (seed(x,y)-.5)*20;
        if (index === 0) {
          for (const [cx,cy,radius] of craters) {
            const d = Math.hypot(u-cx,v-cy)/radius;
            tone += 35*Math.exp(-((d-1)**2)*95) - 53*Math.exp(-(d**4)*3);
          }
        } else if (index === 1) {
          tone += 27 * Math.sin(v*43 + u*17 + relief*5);
        } else if (index === 2) {
          tone -= 56 * Math.exp(-((relief-.51)**2)*1300);
        } else {
          tone -= 64 * Math.max(0, Math.min(1, (relief-.48)*10));
        }
        const offset = (y * size + x) * 4;
        if (portrait) {
          const cloud = noise(u * 13 + relief * 3, v * 23) * .72 + noise(u * 48, v * 62) * .28;
          const detail = noise(u * 87, v * 99) * 34 + noise(u * 197, v * 213) * 13;
          const sunlight = Math.max(0, -.67 * nx - .44 * ny + .56 * nz);
          const atmosphere = (1 - nz) ** 5 * Math.max(0, -.73 * nx - .53 * ny);
          const ground = [.74,.92,1.08,.84,1.12,.96][index % 6];
          const base = (tone * .72 + detail + Math.max(0, cloud - .53) * 175) * ground;
          const shade = .085 + sunlight * .99;
          image.data.set([base * palette[0] * shade + atmosphere * 82, base * palette[1] * shade + atmosphere * 119, base * palette[2] * shade + atmosphere * 176, 255 * Math.min(1, (1-distance)*size/3)], offset);
        } else {
          image.data.set([...palette.map(channel => tone * channel),255],offset);
        }
      }
    }
    context.putImageData(image,0,0);
  }, [index, kind, portrait]);
  return <canvas ref={canvas} className="surface" width={portrait ? 384 : 192} height={portrait ? 384 : 192}/>;
}




const orbitShapes = {
  js: {flatten:.74, tilt:0},
  java: {flatten:.60, tilt:-19},
  cyber: {flatten:.68, tilt:32}
};

const centralObjects = {js:'Чёрная дыра', java:'Жёлтая звезда', cyber:'Нейтронная звезда'};

function CentralObject({kind}) {
  if (kind === 'js') {
    return <span className="central-object black-hole-visual" data-object="js" aria-hidden="true">
      <span className="black-hole-plane"><span className="black-hole-flow"/><span className="black-hole-flow outer"/></span>
      <span className="black-hole-shadow"/>
      <span className="black-hole-plane foreground"><span className="black-hole-flow"/><span className="black-hole-flow outer"/></span>
    </span>;
  }
  return <span className="central-object" data-object={kind} aria-hidden="true">
    <span className="stellar-halo"/>
    <span className="stellar-motion"/>
    <span className="stellar-core"/>
  </span>;
}
function OrbitMap({onSelect, onSkills, projects, kind}) {
  const {flatten, tilt} = orbitShapes[kind];
  const radians = tilt * Math.PI / 180;
  const radiusAt = (index) => .137 + index * (.305 / Math.max(1, projects.length - 1));
  const plane = useRef(null);
  const markers = useRef([]);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = (event) => setPaused(event.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    let frame;
    let last;
    let width = plane.current.clientWidth;
    const resize = new ResizeObserver(([entry]) => { width = entry.contentRect.width; if (paused) draw(performance.now()); });
    resize.observe(plane.current);
    function draw(now) {
      if (!paused && last !== undefined) {
        elapsed.current += Math.min(now - last, 50);
      }
      last = now;
      for (const [index, project] of projects.entries()) {
        const angle = project.angle + elapsed.current * Math.PI * 2 / (27000 + index * 14900);
        const radius = radiusAt(index);
        const x = width * radius * Math.cos(angle);
        const y = width * radius * flatten * Math.sin(angle);
        markers.current[index].style.setProperty('--x', `${x * Math.cos(radians) - y * Math.sin(radians)}px`);
        markers.current[index].style.setProperty('--y', `${x * Math.sin(radians) + y * Math.cos(radians)}px`);
      }
      if (!paused) frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [paused, kind]);
  return <section className="map" data-paused={paused} aria-label="Карта орбит">
    <div className="map-meta"><span>КАРТА ГАЛАКТИКИ</span></div>
    <div className="orbital-plane" ref={plane} data-dense={projects.length > 4}><svg className="orbits" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      <path d="M500 40V960M40 500H960" className="guides"/>
      <g transform={`translate(500 500) rotate(${tilt})`}>
        {projects.map((project,index) => <ellipse className="orbit-trail" key={project.name} pathLength="100" rx={1000 * radiusAt(index)} ry={1000 * radiusAt(index) * flatten}/>)}
      </g>
    </svg>
    <button type="button" className="center-control" aria-label={`${centralObjects[kind]}: открыть навыки`}
      title="Открыть навыки" onClick={onSkills}><CentralObject kind={kind}/></button>
    {projects.map((project,index) => <button className="planet" type="button" key={project.name}
      ref={(node) => { markers.current[index] = node; }} data-orbit={index + 1} data-moon={project.name === 'roommy'}
      aria-label={`Планета ${number(index)} — ${project.name}`} onClick={() => onSelect(index)}>
      <span className="planet-disc" aria-hidden="true"><Surface index={index} kind={kind}/></span><span className="planet-name" aria-hidden="true">{number(index)} / {project.name}</span>
    </button>)}
    </div><button className="motion" type="button" aria-label={paused ? 'Запустить орбиты' : 'Остановить орбиты'}
      title={paused ? 'Запустить орбиты' : 'Остановить орбиты'} onClick={() => setPaused(!paused)}>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        {paused ? <path d="M8 4.5v15l12-7.5z"/> : <><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></>}
      </svg>
    </button>
  </section>;
}

function ProjectDialog({index, project, galaxy, onClose}) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={ref} onClose={onClose} aria-labelledby="project-title" className="detail-dialog" data-galaxy={galaxy.id}>
    <form method="dialog"><button className="close" autoFocus aria-label="Закрыть">×</button></form>
    <div className="dossier"><section className="dossier-copy"><p className="eyebrow">{galaxy.name} / {number(index)}</p><h3>О проекте</h3>
    <h2 id="project-title">{project.name}</h2>
    <p className="detail-copy">{project.description}</p>
    {!project.placeholder && <a className="link-button" href={github + '/' + project.name} target="_blank" rel="noopener">Открыть на GitHub ↗</a>}
    </section>
    <div className="dossier-visual" aria-hidden="true"><div className="dossier-globe"><Surface index={index} kind={galaxy.id} portrait/></div></div>
    <section className="dossier-data"><h3>Технологии проекта</h3>
    {project.placeholder ? <p className="muted">Пока не указаны.</p> : <><ul className="stack" aria-label="Технологии">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
    <h3>Скриншоты</h3>
    <div className="gallery">{project.screenshots.length ? project.screenshots.map(({src,alt}) =>
      <img key={src} src={src} alt={alt}/>) : <p className="muted">Скриншоты пока не добавлены.</p>}</div>
    </>}</section></div>
  </dialog>;
}

function SkillsDialog({galaxy, onClose}) {
  const ref = useRef(null);
  const skills = [...new Set(galaxy.projects.flatMap(project => project.stack))];
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return <dialog ref={ref} onClose={onClose} aria-labelledby="skills-title" className="detail-dialog" data-galaxy={galaxy.id}>
    <form method="dialog"><button className="close" autoFocus aria-label="Закрыть">×</button></form>
    <div className="dossier"><section className="dossier-copy"><p className="eyebrow">{galaxy.name}</p>
    <h2 id="skills-title">Навыки</h2>
    <p className="muted">Технологии из моих проектов в этой галактике.</p></section>
    <div className="dossier-visual stellar-preview" aria-hidden="true"><CentralObject kind={galaxy.id}/></div>
    <section className="dossier-data"><h3>Технологии</h3>
    {skills.length ? <>

      <ul className="skill-grid" aria-label="Навыки">{skills.map(skill => <li key={skill}><span aria-hidden="true">✦</span>{skill}</li>)}</ul>
    </> : <p className="muted">Навыки для этой системы пока не добавлены.</p>}</section></div>
  </dialog>;
}

function GalaxyArt({kind}) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    const palette = {js:'224,219,255', java:'255,211,99', cyber:'96,165,255'};
    const tint = palette[kind];
    const random = (n) => {
      const value = Math.sin(n * 127.1 + 47.3) * 43758.5453;
      return value - Math.floor(value);
    };
    const core = ctx.createRadialGradient(240,240,1,240,240,116);
    core.addColorStop(0,'white');
    core.addColorStop(.12,`rgba(${tint},.85)`);
    core.addColorStop(.46,`rgba(${tint},.12)`);
    core.addColorStop(1,`rgba(${tint},0)`);
    ctx.save();
    ctx.translate(240,240);
    ctx.scale(1, kind === 'java' ? .69 : .78);
    ctx.translate(-240,-240);
    ctx.fillStyle = core;
    ctx.fillRect(0,0,480,480);
    ctx.restore();
    for (let i=1; i<=3400; i++) {
      const a = random(i*4), b = random(i*4+1), c = random(i*4+2);
      let x, y;
      if (kind === 'js') {
        const r = 195*a;
        const angle = r*.024 + (i%3)*Math.PI*2/3 + (b-.5)*1.05;
        x = r*Math.cos(angle); y = r*Math.sin(angle);
      } else if (kind === 'java') {
        const r = 196 * a ** 1.25;
        const angle = Math.PI * 2 * b;
        const bar = i % 5 === 0;
        x = r * Math.cos(angle);
        y = r * Math.sin(angle) * (bar ? .25 : .76) + Math.sin(r * .035) * (c - .5) * 10;
      } else {
        const r = (i%4 ? 158 : 85) + (a+b-1)*34;
        const angle = c * Math.PI * 2;
        x = r * Math.cos(angle); y = r * Math.sin(angle) * .85;
      }
      ctx.fillStyle = `rgba(${i%13===0 ? '255,255,255' : tint},${kind === 'cyber' ? .27 + random(i*4+3)**2*.68 : .15+c*c*.68})`;
      ctx.beginPath();
      ctx.arc(240+x,240+y,i%43===0 ? 1.6 : .42+c*.42,0,Math.PI*2);
      ctx.fill();
    }
  }, [kind]);
  return <canvas className="galaxy-art" ref={ref} width="480" height="480" aria-hidden="true"/>;
}

function Flybys({kind}) {
  const [object, setObject] = useState(null);
  useEffect(() => {
    let timer;
    let sequence = 0;
    function launch() {
      sequence += 1;
      const duration = 6500 + Math.random() * 1900;
      setObject({sequence, duration, height: 18 + Math.random() * 63});
      timer = setTimeout(() => {
        setObject(null);
        timer = setTimeout(launch, 7000 + Math.random() * 11000);
      }, duration);
    }
    timer = setTimeout(launch, 4500);
    return () => clearTimeout(timer);
  }, []);
  if (!object) return null;
  const color = ({js:'white',java:'gold',cyber:'blue'})[kind] ?? ['white','gold','blue'][(object.sequence - 1) % 3];
  return <div className="flyby-layer">
    <a className="flyby" key={object.sequence} data-comet={color}
      style={{'--flyby-top':`${object.height}vh`, '--flyby-duration':`${object.duration}ms`}}
      href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer"
      aria-label="Открыть сюрприз на пролетающей комете">
      <span aria-hidden="true"/>
    </a>
  </div>;
}

function useSpaceAudio() {
  const engine = useRef(null);
  const [enabled, setEnabled] = useState(false);
  function tone(context, output, frequency, start, duration, volume, type = 'sine') {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(volume, start + Math.min(1.2, duration * .18));
    envelope.gain.linearRampToValueAtTime(0, start + duration);
    oscillator.connect(envelope).connect(output);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }
  useEffect(() => () => {
    if (engine.current) {
      clearInterval(engine.current.timer);
      engine.current.context.close();
    }
  }, []);
  async function toggle() {
    if (engine.current) {
      const {context, timer} = engine.current;
      engine.current = null;
      clearInterval(timer);
      setEnabled(false);
      await context.close();
      return;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    const context = new Audio();
    const output = context.createGain();
    output.gain.value = .36;
    output.connect(context.destination);
    const session = {context, output};
    engine.current = session;
    try {
      await context.resume();
    } catch {
      if (engine.current === session) {
        engine.current = null;
        await context.close();
      }
      return;
    }
    if (engine.current !== session) return;
    const chords = [[55,82.41,130.81],[58.27,87.31,146.83],[49,73.42,123.47],[65.41,98,146.83]];
    let index = 0;
    function chord() {
      const start = context.currentTime + .08;
      const notes = chords[index++ % chords.length];
      notes.forEach((note,i) => tone(context, output, note, start + i*.28, 8.2, .069));
      tone(context, output, notes[2]*3, start + 1.8, 4.2, .024);
    }
    chord();
    session.timer = setInterval(chord, 7000);
    setEnabled(true);
  }
  function signal() {
    const audio = engine.current;
    if (!enabled || !audio) return;
    const {context,output} = audio;
    const now = context.currentTime;
    tone(context,output,587.33,now,.22,.11);
    tone(context,output,440,now+.12,.35,.087);
  }
  return {enabled, toggle, signal};
}

function App() {
  const [selected, setSelected] = useState(null);
  const [galaxy, setGalaxy] = useState(null);
  const [showSkills, setShowSkills] = useState(false);
  const audio = useSpaceAudio();
  function selectProject(index) {
    if (galaxy.projects[index].placeholder) audio.signal();
    setSelected(index);
  }
  return <>
    <div className="space-depth" data-galaxy={galaxy?.id} aria-hidden="true">
      <div className="nebula nebula-blue"/><div className="nebula nebula-violet"/>
      <div className="distant-stars"><i/><i/><i/><i/><i/><i/></div>
    </div>
    <Starfield/>
    <Flybys kind={galaxy?.id}/>
    <header className="shell"><a className="brand" href="#" onClick={(event) => { event.preventDefault(); setGalaxy(null); setSelected(null); window.scrollTo(0,0); }}>◉ <span>ocme-cyber</span></a>
      <div className="header-links"><button type="button" className="sound-toggle" aria-label="Звук" aria-pressed={audio.enabled}
        title={audio.enabled ? 'Выключить звук' : 'Включить звук'} onClick={audio.toggle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z"/>
          {audio.enabled ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/> : <path d="m16 9 5 6m0-6-5 6"/>}
        </svg>
      </button><a href={github} target="_blank" rel="noopener">GitHub ↗</a></div>
    </header>
    <main className="shell">
      {!galaxy ? <section className="galaxy-picker" key="picker" aria-labelledby="galaxy-title">
        <div className="poster-hero">
          <img className="poster-horizon" src="./assets/black-hole.png" alt=""/>
          <p className="eyebrow">Портфолио разработчика</p>
          <h1 id="galaxy-title"><span>Ялаев</span> <span>Искандер</span></h1>
          <a className="link-button order-link" href={orderLink}>Заказать проект <span aria-hidden="true">↗</span></a>
        </div>
        <h2 className="atlas-title">Галактики</h2>
        <div className="galaxy-grid">
          {galaxies.map(item => <button className="galaxy-card" data-galaxy={item.id} key={item.id}
            onClick={() => { setGalaxy(item); window.scrollTo(0,0); }}>
            <GalaxyArt kind={item.id}/><strong>{item.name}</strong><span aria-hidden="true">↗</span>
          </button>)}
        </div>
        <section className="about" aria-labelledby="about-title">
          <h2 id="about-title">О себе</h2>
          <p>Я Искандер Ялаев, студент направления «Информационные системы и технологии». Разрабатываю веб-приложения на JavaScript и TypeScript, а сейчас работаю над системой бронирования на Java.</p>
        </section>
      </section> : <div className="galaxy-system" data-galaxy={galaxy.id} key={galaxy.id}>
        <button className="back" onClick={() => { setGalaxy(null); window.scrollTo(0,0); }}>← Все галактики</button>
        <div className="hero">
        <section className="intro" aria-labelledby="name">
          <p className="eyebrow">ПОРТФОЛИО РАЗРАБОТЧИКА</p>
          <h1 id="name">{galaxy.name}</h1>
          <p className="lead">{galaxy.id === 'js' ? 'Здесь веб-сервисы соседствуют с браузерной игрой.' : galaxy.id === 'java' ? 'Здесь начинается работа над системой бронирования.' : 'Эта часть карты ещё открыта для будущих проектов.'}</p>
          <a className="link-button" href="#projects">Каталог проектов <span aria-hidden="true">↓</span></a>
        </section>
        <OrbitMap kind={galaxy.id} projects={galaxy.projects} onSelect={selectProject} onSkills={() => setShowSkills(true)}/>
      </div>
      <section id="projects" aria-labelledby="projects-title">
        <div className="section-head"><h2 id="projects-title">Каталог проектов</h2></div>
        <ul className="catalog">{galaxy.projects.map((project,index) => <li key={project.name}>
          <button type="button" onClick={() => selectProject(index)}><span className="ordinal">{number(index)}</span>
            <strong>{project.name}</strong><span className="category">{project.category || 'Скоро'}</span><span aria-hidden="true">↗</span>
          </button>
        </li>)}</ul>
      </section>
      </div>}
    </main>
    <footer className="shell contacts"><span>Ялаев Искандер</span>
      <nav aria-label="Контакты">
        <a href="https://t.me/yalaevvvv" target="_blank" rel="noopener">Telegram · @yalaevvvv</a>
        <a href={`mailto:${email}`}>{email}</a>
      </nav>
    </footer>
    {galaxy && showSkills && <SkillsDialog galaxy={galaxy} onClose={() => setShowSkills(false)}/>}
    {selected !== null && <ProjectDialog galaxy={galaxy} project={galaxy.projects[selected]} index={selected} onClose={() => setSelected(null)}/>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);





































