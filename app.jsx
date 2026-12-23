import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
const jsProjects = [
  { name: 'shorty', description: 'Shorty превращает длинные URL в короткие ссылки, которыми удобно делиться. Приложение построено на Express и TypeScript, а для работы с данными использует PostgreSQL и Redis.', stack: ['TypeScript', 'Express', 'EJS', 'Prisma', 'PostgreSQL', 'Redis'], angle: 3.45, screenshots: [] },
  { name: 'roommy', description: 'Roommy позволяет публиковать и просматривать объявления о жилье. У объявления есть фотографии, а для публикации предусмотрен пользовательский аккаунт. Страницы формируются на сервере с помощью EJS.', stack: ['TypeScript', 'Express', 'EJS', 'Prisma', 'PostgreSQL'], angle: 5.55, screenshots: [] },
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
jsProjects.forEach((project,index) => {
  project.category = ['Сокращение ссылок', 'Объявления о жилье', 'Браузерная игра'][index];
});
const javaStack = ['Java 21', 'Spring Boot', 'Spring MVC', 'JDBC', 'PostgreSQL', 'JUnit', 'Maven', 'Docker Compose', 'GitHub Actions'];
const javaServices = [
  {
    name: 'reservation-system',
    title: 'Бронирование',
    category: 'Переговорные и оборудование',
    description: 'Выберите переговорную или оборудование, найдите свободное время и создайте бронь. Если двое одновременно выбирают один интервал, сервис подтверждает только одну заявку.',
    stack: javaStack,
    angle: 2.49,
    pull: 1,
    revision: '652d32d8a323083780cbbde64dbf2064c360446d',
    design: {
      scope: 'Каталог ресурсов, поиск свободных интервалов и отмена брони. Встречи с 10 до 11 и с 11 до 12 можно поставить подряд.',
      architecture: 'Транзакция блокирует строку ресурса в PostgreSQL, проверяет пересечения и сохраняет бронь. Другие ресурсы остаются доступны.',
      demo: 'Два запроса приходят на одно время. Первый получает HTTP 201, второй — HTTP 409. В базе остаётся одна бронь.',
    },
  },
  {
    name: 'stockroom',
    title: 'Складской учёт',
    category: 'Остатки и движение товаров',
    description: 'Stockroom ведёт журнал поступлений и списаний. По каждому товару видны текущий остаток и история операций. Фильтр показывает, что пора заказать.',
    stack: javaStack,
    angle: 1.7,
    design: {
      scope: 'Карточки товаров с артикулами, порог запаса и журнал с остатком после каждой операции.',
      architecture: 'Изменение остатка и запись в журнал выполняются в одной транзакции. Повторный запрос с тем же ключом и данными возвращает результат первой операции.',
      demo: 'Два заказа претендуют на последнюю единицу. Одно списание проходит, второе получает HTTP 409. Остаток равен нулю.',
    },
  },
  {
    name: 'split-ledger',
    title: 'Общие расходы',
    category: 'Чеки и взаиморасчёты',
    description: 'Split Ledger помогает друзьям рассчитаться после поездки. Участники вносят чеки, а сервис показывает баланс каждого и предлагает, кто кому сколько переводит.',
    stack: javaStack,
    angle: 4.1,
    design: {
      scope: 'Для группы выбирают рубли, евро или доллары. В интерфейсе чек делится поровну, а через API можно задать точные доли.',
      architecture: 'Суммы хранятся в копейках или центах. Сервис распределяет остаток по порядку участников и рассчитывает переводы из итоговых балансов.',
      demo: 'Чек на 100 ₽ делится на 33,34 ₽, 33,33 ₽ и 33,33 ₽. Тест проверяет, что предложенные переводы обнуляют балансы для 1 000 разных сумм.',
    },
  },
];
const javaConcepts = [
  {
    name: 'task-relay',
    title: 'Очередь задач',
    description: 'Сервис выполняет долгие операции в фоне. Клиент передаёт задачу через API, получает её идентификатор и может проверить состояние или забрать результат.',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Testcontainers'],
    design: {
      scope: 'Один тип задачи, например формирование отчёта. Приём задач, статусы, журнал попыток и повтор после временной ошибки.',
      architecture: 'Воркеры выбирают задачи из PostgreSQL через FOR UPDATE SKIP LOCKED. Задача получает срок владения и возвращается в очередь после его истечения. Воркер сохраняет результат, только пока владеет задачей. Уникальный идентификатор предотвращает дублирование.',
      demo: 'Прервать воркер во время обработки и показать, как другой подхватывает задачу без дублирования результата.',
    },
  },
  {
    name: 'campus-planner',
    title: 'Расписание занятий',
    description: 'Планировщик для учебной группы и диспетчера. Группа видит расписание на неделю, а диспетчер получает предупреждение, если два занятия претендуют на одну аудиторию или преподавателя.',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'JUnit'],
    design: {
      scope: 'Справочники групп, аудиторий и преподавателей, ручное создание занятий и просмотр недели с фильтрами.',
      architecture: 'У занятия есть начало, конец и три связанных ресурса. Транзакция блокирует их в фиксированном порядке, проверяет пересечения и возвращает данные конфликтующего занятия.',
      demo: 'Поставить два занятия в одной аудитории на пересекающееся время, увидеть конфликт и перенести второе на свободный интервал.',
    },
  },
  {
    name: 'data-check',
    title: 'Проверка CSV',
    description: 'Инструмент для команд, которые получают данные в таблицах. Он проверяет CSV перед импортом и выдаёт отчёт со строками, которые нужно исправить.',
    stack: ['Java 21', 'Spring Boot', 'Apache Commons CSV', 'PostgreSQL', 'JUnit'],
    design: {
      scope: 'Один шаблон файла, проверка обязательных полей, дат и дубликатов. Отчёт с номерами строк и причинами отклонения.',
      architecture: 'Читать CSV потоком и сохранять строки в промежуточную таблицу по идентификатору импорта. Проверять дубликаты запросом к базе. Хранить сводку и ошибки отдельно от принятых строк.',
      demo: 'Загрузить файл с пропущенными полями и повторяющимися значениями, затем исправить его по отчёту и пройти проверку повторно.',
    },
  },
].map((concept, index) => ({...concept, concept: true, angle: 1.7 + (index + 2) * 2.4}));

const galaxies = [
  {id:'js', name:'JavaScript', projects:jsProjects},
  {id:'java', name:'Java', projects:[...javaServices, ...javaConcepts]},
  {id:'cyber', name:'Кибербезопасность', projects:placeholders('cyber')}
];
const github = 'https://github.com/ocme-cyber';
const email = 'iskanderyalaev08@gmail.com';
const orderLink = `mailto:${email}?subject=${encodeURIComponent('Заказать проект')}`;
const number = (index) => String(index + 1).padStart(2, '0');

function Starfield({framed = false}) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const stars = Array.from({length: framed ? 145 : 740}, () => [Math.random(), Math.random(), Math.random()]);
    function draw() {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      for (const [x,y,light] of stars) {
        ctx.fillStyle = `rgba(255,255,255,${light ** 3 * .66 + .04})`;
        ctx.beginPath();
        ctx.arc(x * canvas.width, y * canvas.height, (.3 + light ** 5 * 1.05) * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    return () => resize.disconnect();
  }, [framed]);
  return <canvas id={framed ? undefined : 'stars'} className={framed ? 'project-stars' : undefined}
    ref={ref} aria-hidden="true"/>;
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
    const palettes = {
      js: [[1.20,1.20,1.20]],
      java: [[1.11,.88,.65],[1.13,.98,.78],[1.11,.76,.56]],
      cyber: [[.65,.89,1.14],[.68,1.07,1.08],[.89,.95,1.14]],
    };
    const palette = palettes[kind][index % palettes[kind].length];
    const rimTint = kind === 'js' ? [82,82,82] : [51,76,107];
    const terrain = (index + (kind === 'cyber' ? 1 : 0)) % 3;
    const craters = [[.29,.28,.13],[.72,.62,.16],[.35,.76,.075]];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const nx = 2 * (x + .5) / size - 1;
        const ny = 2 * (y + .5) / size - 1;
        const distance = nx * nx + ny * ny;
        if (distance >= 1) continue;
        const nz = Math.sqrt(1 - distance);
        const u = .5 + Math.atan2(nx, nz) / Math.PI;
        const v = .5 + Math.asin(ny) / Math.PI;
        const relief = noise(u*6,v*6)*.55 + noise(u*17,v*17)*.27 + noise(u*49,v*49)*.18;
        let tone = 164 + relief * 101 + (seed(x,y)-.5)*20;
        if (terrain === 0) {
          for (const [cx,cy,radius] of craters) {
            const d = Math.hypot(u-cx,v-cy)/radius;
            tone += 35*Math.exp(-((d-1)**2)*95) - 53*Math.exp(-(d**4)*3);
          }
        } else if (terrain === 1) {
          const jet = v * 58 + relief * 2 + u * 3;
          const vortex = Math.exp(-(((u-.60)/.078)**2 + ((v-.58)/.031)**2));
          tone += Math.sin(jet) * 33 + Math.sin(jet * 2.3) * 10 - vortex * 53;
        } else {
          const terrainLine = .48 + .042 * Math.sin(u * 31 + index);
          tone -= relief < terrainLine ? 58 : 8;
          tone += Math.max(0, noise(u * 14 + relief * 3, v * 24) - .54) * 110;
        }
        const light = Math.max(0, -.67 * nx - .42 * ny + .61 * nz);
        const rim = (1 - nz) ** 4 * Math.max(0, -.68 * nx - .5 * ny);
        const shade = .14 + light ** .85 * .94;
        const offset = (y * size + x) * 4;
        image.data[offset] = tone * palette[0] * shade + rim * rimTint[0];
        image.data[offset+1] = tone * palette[1] * shade + rim * rimTint[1];
        image.data[offset+2] = tone * palette[2] * shade + rim * rimTint[2];
        image.data[offset+3] = 255 * Math.min(1, (1 - distance) * size / 3);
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

function SolarSurface() {
  const canvas = useRef(null);
  useEffect(() => {
    const context = canvas.current.getContext('2d');
    const size = canvas.current.width;
    const image = context.createImageData(size, size);
    const cells = 32;
    const random = (seed) => {
      const value = Math.sin(seed * 127.1) * 43758.5453;
      return value - Math.floor(value);
    };
    const granules = Array.from({length:(cells + 2) ** 2}, (_, i) =>
      [random(i * 3 + 1), random(i * 3 + 2), random(i * 3 + 3)]
    );
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = (x + .5) / size;
        const v = (y + .5) / size;
        const radius = Math.hypot(u * 2 - 1, v * 2 - 1);
        if (radius >= 1) continue;
        const px = u * cells, py = v * cells;
        const ix = Math.floor(px), iy = Math.floor(py);
        let nearest = Infinity, second = Infinity, temperature = .5;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const cellX = ix + dx, cellY = iy + dy;
            const [jx, jy, heat] = granules[(cellY + 1) * (cells + 2) + cellX + 1];
            const distance = (px - cellX - jx) ** 2 + (py - cellY - jy) ** 2;
            if (distance < nearest) {
              second = nearest;
              nearest = distance;
              temperature = heat;
            } else if (distance < second) {
              second = distance;
            }
          }
        }
        const grain = Math.min(1, (second - nearest) * 3) * .16 + temperature * .12;
        const limb = Math.sqrt(1 - radius * radius);
        const spot = Math.exp(-(((u-.66)/.025)**2+((v-.58)/.016)**2));
        const heat = .48 + limb * .27 + grain - spot * .37;
        const offset = (y * size + x) * 4;
        image.data.set([108 + heat * 166, 41 + heat * 190, 9 + heat ** 2 * 157,
          255 * Math.min(1, (1 - radius) * size)], offset);
      }
    }
    context.putImageData(image, 0, 0);
  }, []);
  return <canvas ref={canvas} className="solar-surface" width="160" height="160"/>;
}

function CentralObject({kind}) {
  if (kind === 'js') {
    return <span className="central-object black-hole-visual" data-object="js" aria-hidden="true">
      <span className="black-hole-plane"><span className="black-hole-flow"/><span className="black-hole-flow outer"/></span>
      <span className="black-hole-lens"/><span className="black-hole-shadow"/>
      <span className="black-hole-plane foreground"><span className="black-hole-flow"/><span className="black-hole-flow outer"/></span>
    </span>;
  }
  return <span className="central-object" data-object={kind} aria-hidden="true">
    <span className="stellar-halo"/>
    <span className="stellar-motion"/>
    <span className="stellar-core">{kind === 'java' && <SolarSurface/>}</span>
  </span>;
}
function MapHint({children}) {
  return <p className="map-hint">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 8l5 13 2.2-5.4L21 13 8 8Z M8 2v2 M2 8h2 M3.5 3.5 5 5 M12 5l1.5-1.5 M5 12l-1.5 1.5"/>
    </svg>
    <span>{children}</span>
  </p>;
}

function OrbitMap({onSelect, onSkills, projects, kind}) {
  const [compact, setCompact] = useState(() => matchMedia('(max-width: 620px)').matches);
  useEffect(() => {
    const view = matchMedia('(max-width: 620px)');
    const update = event => setCompact(event.matches);
    view.addEventListener('change', update);
    return () => view.removeEventListener('change', update);
  }, []);
  const {tilt} = orbitShapes[kind];
  const flatten = compact ? .84 : orbitShapes[kind].flatten;
  const radians = tilt * Math.PI / 180;
  const radiusAt = (index) => (compact ? .19 : .137) + index * ((compact ? .245 : .305) / Math.max(1, projects.length - 1));
  const plane = useRef(null);
  const markers = useRef([]);
  const elapsed = useRef(0);
  const hovering = useRef(false);
  const focused = useRef(false);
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
      if (!paused && !hovering.current && !focused.current && last !== undefined) {
        elapsed.current += Math.min(now - last, 50);
      }
      last = now;
      for (const [index, project] of projects.entries()) {
        // Keep targets apart on touch screens, including the instant the map opens.
        const angle = compact
          ? -.8 + index * 2.4 + elapsed.current * Math.PI * 2 / 80000
          : project.angle + elapsed.current * Math.PI * 2 / (27000 + index * 14900);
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
  }, [paused, kind, compact]);
  return <section className="orbit-panel" aria-label="Карта орбит">
    <MapHint>Нажмите на планету, чтобы открыть {kind === 'cyber' ? 'карточку' : 'проект'}. В центре — навыки.</MapHint>
    <div className="map" data-paused={paused}>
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
      onPointerEnter={event => { if (event.pointerType === 'mouse') hovering.current = true; }}
      onPointerLeave={() => { hovering.current = false; }}
      onFocus={event => { focused.current = event.currentTarget.matches(':focus-visible'); }}
      onBlur={() => { focused.current = false; }}
      aria-haspopup="dialog" aria-label={`Планета ${number(index)} — ${project.title || project.name}`}
      onClick={() => { hovering.current = false; onSelect(index); }}>
      <span className="planet-disc" data-ringed={index === 3} aria-hidden="true"><Surface index={index} kind={kind}/></span><span className="planet-name" aria-hidden="true">{number(index)}{!compact && ' / ' + project.name}</span>
    </button>)}
    </div><button className="motion" type="button" aria-label={paused ? 'Запустить орбиты' : 'Остановить орбиты'}
      title={paused ? 'Запустить орбиты' : 'Остановить орбиты'} onClick={() => setPaused(!paused)}>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        {paused ? <path d="M8 4.5v15l12-7.5z"/> : <><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></>}
      </svg>
    </button>
    </div>
  </section>;
}

function ProjectDialog({index, project, galaxy, onClose}) {
  const ref = useRef(null);
  const status = project.concept ? 'Концепция' : project.placeholder ? 'Скоро' : project.pull ? 'PR #' + project.pull : galaxy.id === 'java' ? 'На GitHub' : null;
  const repo = github + '/' + project.name;
  const codeUrl = project.revision ? repo + '/tree/' + project.revision : repo;

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  return <dialog ref={ref} onClose={onClose} aria-labelledby="project-title"
    className="detail-dialog project-dialog" data-galaxy={galaxy.id}>
    <div className="project-bar">
      <div className="project-meta">
        <span className="project-galaxy">{galaxy.name}</span>
        {project.pull
          ? <a className="project-status" href={repo + '/pull/' + project.pull} target="_blank" rel="noopener">{status} ↗</a>
          : status && <span className="project-status">{status}</span>}
      </div>
      <form method="dialog"><button className="close" autoFocus aria-label="Закрыть">×</button></form>
    </div>
    <div className="project-content">
      <div className="project-hero">
        <div className="project-heading">
          <h2 id="project-title">{project.title || project.name}</h2>
          <p>{project.description}</p>
          {!project.placeholder && !project.concept &&
            <a className="link-button project-link" href={codeUrl}
              target="_blank" rel="noopener">Открыть на GitHub <span aria-hidden="true">↗</span></a>}
        </div>
        <div className="project-art" aria-hidden="true">
          <Starfield framed/>
          <div className="planet-portrait" data-ringed={index === 3}>
            <div className="dossier-globe"><Surface index={index} kind={galaxy.id} portrait/></div>
          </div>
        </div>
      </div>
      {project.stack.length > 0 && <section className="project-stack" aria-labelledby="project-stack-title">
        <h3 id="project-stack-title">{project.concept ? 'Предлагаемый стек' : 'Технологии проекта'}</h3>
        <ul className="stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
      </section>}
      {project.design && <div className="project-plan">
        <section><h3>{project.concept ? 'Первая версия' : 'Возможности'}</h3><p>{project.design.scope}</p></section>
        <section><h3>Архитектура</h3><p>{project.design.architecture}</p></section>
        <section><h3>{project.concept ? 'Демонстрация' : 'Проверка'}</h3><p>{project.design.demo}</p></section>
      </div>}
      {project.screenshots?.length > 0 && <section className="project-screenshots" aria-labelledby="project-screenshots-title">
        <h3 id="project-screenshots-title">Скриншоты</h3>
        <div className="gallery">{project.screenshots.map(({src,alt}) => <img key={src} src={src} alt={alt}/>)}</div>
      </section>}
    </div>
  </dialog>;
}

function SkillsDialog({galaxy, onClose}) {
  const ref = useRef(null);
  const skills = [...new Set(galaxy.projects.filter(project => !project.concept).flatMap(project => project.stack))];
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
    const stars = [];
    for (let i=1; i<=1650; i++) {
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
      stars.push({x, y, z:(random(i*4+3)-.5)*32, size:i%43===0 ? 2.3 : .85+c*.7, alpha:.26+random(i*4+3)*.68});
    }
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    function draw(time) {
      const angle = preference.matches ? .2 : time / 16000;
      const pitch = (kind === 'java' ? .28 : .66) + .15 * Math.sin(angle * .7);
      const ca = Math.cos(angle), sa = Math.sin(angle);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      ctx.clearRect(0,0,480,480);
      ctx.fillStyle = core;
      ctx.fillRect(0,0,480,480);
      ctx.fillStyle = 'rgb(' + tint + ')';
      for (const star of stars) {
        const u = star.x*ca - star.y*sa;
        const v = star.x*sa + star.y*ca;
        const depth = v*sp + star.z*cp;
        const scale = 650/(650-depth);
        ctx.globalAlpha = star.alpha;
        ctx.fillRect(240+u*scale,240+(v*cp-star.z*sp)*scale,star.size*scale,star.size*scale);
      }
      ctx.globalAlpha = 1;
      if (!preference.matches) frame = requestAnimationFrame(draw);
    }
    function restart() { cancelAnimationFrame(frame); draw(performance.now()); }
    preference.addEventListener('change',restart);
    restart();
    return () => { cancelAnimationFrame(frame); preference.removeEventListener('change',restart); };
  }, [kind]);
  return <canvas className="galaxy-art" ref={ref} width="480" height="480" aria-hidden="true"/>;
}

function GalaxyGallery({onOpen}) {
  return <section className="galaxy-gallery" aria-labelledby="galaxies-title">
    <div className="galaxy-heading">
      <h2 id="galaxies-title" className="atlas-title">Галактики</h2>
      <MapHint>Выберите галактику, затем нажмите на планету.</MapHint>
    </div>
    <div className="galaxy-grid">
      {galaxies.map(item => <button type="button" key={item.id} className="galaxy-card"
        data-galaxy={item.id} onClick={() => onOpen(item)}>
        <GalaxyArt kind={item.id}/><strong>{item.name}</strong>
      </button>)}
    </div>
  </section>;
}

function Flybys({kind}) {
  const [object, setObject] = useState(null);
  useEffect(() => {
    let timer;
    let sequence = 0;
    function launch() {
      sequence += 1;
      const duration = 6500 + Math.random() * 1900;
      const downward = sequence % 2 === 0;
      const upper = 9 + Math.random() * 30;
      const lower = 61 + Math.random() * 30;
      const height = downward ? upper : lower;
      const endHeight = downward ? lower : upper;
      const rise = endHeight - height;
      const angle = Math.atan2(rise * window.innerHeight / 100, window.innerWidth + 176);
      setObject({sequence, duration, height, rise, angle});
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
      style={{
        '--flyby-top': `${object.height}vh`,
        '--flyby-rise': `${object.rise}vh`,
        '--flyby-angle': `${object.angle}rad`,
        '--flyby-duration': `${object.duration}ms`,
      }}
      href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer"
      aria-label="Открыть сюрприз на пролетающей комете">
      <span aria-hidden="true"/>
    </a>
  </div>;
}

const verbs = ['создавать', 'исследовать', 'творить', 'изобретать'];

function RotatingMotto() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    function sync() {
      clearInterval(timer);
      if (!preference.matches) timer = setInterval(() => setIndex(i => (i + 1) % verbs.length), 3200);
    }
    sync();
    preference.addEventListener('change', sync);
    return () => { clearInterval(timer); preference.removeEventListener('change', sync); };
  }, []);
  return <p className="motto">
    <span className="motto-code" aria-hidden="true">
      {verbs.map((word, wordIndex) => <span className="motto-word" key={word} data-state={wordIndex === index ? 'current' : wordIndex === (index + verbs.length - 1) % verbs.length ? 'previous' : 'waiting'}>
        {Array.from(word, (letter, letterIndex) =>
          <span className="motto-letter" key={letterIndex} style={{'--letter-delay': letterIndex * 48 + 'ms'}}>{letter}</span>
        )}
      </span>)}
    </span>
    <span className="motto-description">{verbs.join(', ')}.</span>
  </p>;
}

function App() {
  const [selected, setSelected] = useState(null);
  const [galaxy, setGalaxy] = useState(null);
  const [showSkills, setShowSkills] = useState(false);
  return <>
    <div className="space-depth" data-galaxy={galaxy?.id} aria-hidden="true">
      <div className="nebula nebula-blue"/><div className="nebula nebula-violet"/>
      <div className="distant-stars"><i/><i/><i/><i/><i/><i/></div>
    </div>
    <Starfield/>
    <Flybys kind={galaxy?.id}/>
    <header className="shell"><a className="brand" href="#" onClick={(event) => { event.preventDefault(); setGalaxy(null); setSelected(null); window.scrollTo(0,0); }}>◉ <span>ocme-cyber</span></a>
      <a href={github} target="_blank" rel="noopener">GitHub ↗</a>
    </header>
    <main className="shell">
      {!galaxy ? <section className="galaxy-picker" key="picker" aria-labelledby="galaxy-title">
        <div className="poster-hero">
            <p className="eyebrow">Портфолио разработчика</p>
            <h1 id="galaxy-title"><span>Ялаев</span> <span>Искандер</span></h1>
            <RotatingMotto/>
            <a className="link-button order-link" href={orderLink}>Заказать проект <span aria-hidden="true">↗</span></a>
        </div>
        <GalaxyGallery onOpen={item => { setGalaxy(item); window.scrollTo(0,0); }}/>
        <section className="about" aria-labelledby="about-title">
          <h2 id="about-title">О себе</h2>
          <p>Учусь на направлении «Информационные системы и технологии». Разрабатываю серверную часть приложений на Java и TypeScript. На Spring Boot сделал три сервиса для бронирования, складского учёта и разделения расходов. В тестах проверяю, что произойдёт, если два человека одновременно забронируют одну переговорную или закажут последний товар.</p>
        </section>
      </section> : <div className="galaxy-system" data-galaxy={galaxy.id} key={galaxy.id}>
        <button className="back" onClick={() => { setGalaxy(null); window.scrollTo(0,0); }}>← Все галактики</button>
        <div className="hero">
        <section className="intro" aria-labelledby="name">
          <p className="eyebrow">ПОРТФОЛИО РАЗРАБОТЧИКА</p>
          <h1 id="name">{galaxy.name}</h1>
          <p className="lead">{galaxy.id === 'js' ? 'Здесь веб-сервисы соседствуют с браузерной игрой.' : galaxy.id === 'java' ? 'Бронирование, складской учёт и общие расходы. Все три сервиса работают на Spring Boot и PostgreSQL.' : 'Эта часть карты ещё открыта для будущих проектов.'}</p>
          <a className="link-button" href="#projects">Каталог проектов <span aria-hidden="true">↓</span></a>
        </section>
        <OrbitMap kind={galaxy.id} projects={galaxy.projects} onSelect={setSelected} onSkills={() => setShowSkills(true)}/>
      </div>
      <section id="projects" aria-labelledby="projects-title">
        <div className="section-head"><h2 id="projects-title">Каталог проектов</h2></div>
        <ul className="catalog">{galaxy.projects.map((project,index) => <li key={project.name}>
          <button type="button" onClick={() => setSelected(index)}><span className="ordinal">{number(index)}</span>
            <strong>{project.title || project.name}</strong><span className="category">{project.concept ? 'Концепция' : project.category || 'Скоро'}</span><span aria-hidden="true">↗</span>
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
