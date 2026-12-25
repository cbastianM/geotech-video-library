const $ = (selector, root = document) => root.querySelector(selector);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const thumbUrl = (id) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;

const playlists = [
 {
  "id": "geotecnia-ii",
  "title": "Geotecnia II",
  "topics": [
   {
    "id": "intro",
    "title": "Introducción y estudio del suelo"
   },
   {
    "id": "capacidad",
    "title": "Capacidad de carga en cimentaciones superficiales"
   },
   {
    "id": "pilotes",
    "title": "Pilotes"
   },
   {
    "id": "asentamientos",
    "title": "Asentamientos"
   },
   {
    "id": "presion",
    "title": "Presión lateral"
   },
   {
    "id": "taludes",
    "title": "Taludes y estabilidad"
   },
   {
    "id": "resistencia",
    "title": "Resistencia al corte y ensayos triaxiales"
   }
  ],
  "videos": [
   {
    "youtube": "mNrZzq9qr6w",
    "title": "INTRODUCCION CIMENTACIONES",
    "topic": "intro"
   },
   {
    "youtube": "iYeEI3TI9yE",
    "title": "Introducción Geotecnia II, Parte 1",
    "topic": "intro"
   },
   {
    "youtube": "ezurA_lYMc0",
    "title": "Exploración subsuelo (NSR-10) [Parte 1]",
    "topic": "intro"
   },
   {
    "youtube": "T033JUEBsg8",
    "title": "Estudio Geotécnico (Parte 2c)",
    "topic": "intro"
   },
   {
    "youtube": "epbgytHErFM",
    "title": "Estudio Geotécnico NSR-10 (Parte 1)",
    "topic": "intro"
   },
   {
    "youtube": "ktUvO51UnR4",
    "title": "Estudio Geotécnico NSR-10 (Parte 2)",
    "topic": "intro"
   },
   {
    "youtube": "k2WqEKg-nPM",
    "title": "Estudio Geotécnico NSR-10 (Parte 3)",
    "topic": "intro"
   },
   {
    "youtube": "dGmxTtRFUQk",
    "title": "Práctica perforación y toma de muestras",
    "topic": "intro"
   },
   {
    "youtube": "uIml9leDDfI",
    "title": "1 Introduccion Parte 1",
    "topic": "intro"
   },
   {
    "youtube": "w_kB1GyeuUQ",
    "title": "Introducción Práctica de laboratorio",
    "topic": "intro"
   },
   {
    "youtube": "zNHFta0-NZ0",
    "title": "CAPACIDAD DE CARGA TERZAGHI",
    "topic": "capacidad"
   },
   {
    "youtube": "Rwqcfr6Vy6g",
    "title": "Ejemplo cimentación superficial",
    "topic": "capacidad"
   },
   {
    "youtube": "ZOsJziJ9VV8",
    "title": "EJEMPLO MEYERHOF DRENADO CARGA INCLINADA",
    "topic": "capacidad"
   },
   {
    "youtube": "9QF3qNpMrK4",
    "title": "EJEMPLO MEYERHOF DRENADO Y NO DRENADO PARTE 2",
    "topic": "capacidad"
   },
   {
    "youtube": "2DNC_VphSIg",
    "title": "EJEMPLO MEYERHOF CASO DRENADO Y NO DRENADO (PARTE 1)",
    "topic": "capacidad"
   },
   {
    "youtube": "KitfWOokJnM",
    "title": "CAPACIDAD DE CARGA TERZAGHI  (EJEMPLO)",
    "topic": "capacidad"
   },
   {
    "youtube": "d5zIqE7cVt0",
    "title": "CAPACIDAD DE CARGA MEYERHOF",
    "topic": "capacidad"
   },
   {
    "youtube": "rTq1o2kqT_k",
    "title": "CAPACIDAD DE CARGA TERZAGHI SIN EFECTO NIVEL FREATICO (EJEMPLO)",
    "topic": "capacidad"
   },
   {
    "youtube": "zRXFUVOys-I",
    "title": "Factor de seguridad zapata concéntricamente cargada",
    "topic": "capacidad"
   },
   {
    "youtube": "haXVWr9kDXs",
    "title": "CAPACIDAD DE CARGA TERZAGHI EFECTO NIVEL FREÁTICO",
    "topic": "capacidad"
   },
   {
    "youtube": "pPK2WGRWB2o",
    "title": "PRESIÓN BRUTA O PRESION NETA PARA CAPACIDAD DE CARGA CIMIENTOS SUPERFICIALES",
    "topic": "capacidad"
   },
   {
    "youtube": "agfGr92rGWY",
    "title": "MEYERHOF CON EFECTO DE NIVEL FREATICO",
    "topic": "capacidad"
   },
   {
    "youtube": "-uDz3ZFm2E4",
    "title": "CAPACIDAD DE CARGA VERTICAL TEORIA GENERAL (BRAJA DAS) VS GEO5",
    "topic": "capacidad"
   },
   {
    "youtube": "vXqQ41ENcuQ",
    "title": "EFECTO NIVEL FREATICO",
    "topic": "capacidad"
   },
   {
    "youtube": "18Uw2GD-sVM",
    "title": "CAPACIDAD DE CARGA PILOTES p1",
    "topic": "pilotes"
   },
   {
    "youtube": "IgXkT1MxPdU",
    "title": "CAPACIDAD DE CARGA PILOTES p2",
    "topic": "pilotes"
   },
   {
    "youtube": "qlBaYnPoDGs",
    "title": "CAPACIDAD DE CARGA PILOTES p3",
    "topic": "pilotes"
   },
   {
    "youtube": "XUiHCSlJJwU",
    "title": "Capacidad de carga pilote hincado",
    "topic": "pilotes"
   },
   {
    "youtube": "U-9xpqxqgm8",
    "title": "ASENTAMIENTO POR CONSOLIDACIÓN (PARTE 3)",
    "topic": "asentamientos"
   },
   {
    "youtube": "rO85SHURlEE",
    "title": "EJEMPLO ASENTAMIENTO POR CONSOLIDACIÓN",
    "topic": "asentamientos"
   },
   {
    "youtube": "Wk68l-SFGY4",
    "title": "INTRODUCCIÓN ASENTAMIENTOS (PARTE 1)",
    "topic": "asentamientos"
   },
   {
    "youtube": "cPLT_01-rpk",
    "title": "ASENTAMIENTO INMEDIATO (PARTE 2)",
    "topic": "asentamientos"
   },
   {
    "youtube": "xVFP96X1Cb8",
    "title": "ASENTAMIENTO ELASTICO Y EDOMETRICO SEGÚN GEO5 P1",
    "topic": "asentamientos"
   },
   {
    "youtube": "4vPhkRNGlng",
    "title": "ASENTAMIENTO EDOMETRICO EN GEO5 P2",
    "topic": "asentamientos"
   },
   {
    "youtube": "nZFaCdAyUO4",
    "title": "ASENTAMIENTO CONSOLIDACIÓN GEO5 [ARCILLA NORMALMENTE CONSOLIDADA]",
    "topic": "asentamientos"
   },
   {
    "youtube": "1Z1n072MoRc",
    "title": "ASENTAMIENTO CONSOLIDACIÓN GEO5 [ARCILLA SOBRECONSOLIDADA] P1",
    "topic": "asentamientos"
   },
   {
    "youtube": "aN1m9vFo9hA",
    "title": "ASENTAMIENTO CONSOLIDACIÓN GEO5 [ARCILLA SOBRECONSOLIDADA] P2",
    "topic": "asentamientos"
   },
   {
    "youtube": "xmBsxnWn8sQ",
    "title": "PRESION LATERAL 2022 01 (TEORÍA PRESIÓN EN REPOSO)",
    "topic": "presion"
   },
   {
    "youtube": "Gl9l0Rh7Mcs",
    "title": "Presion Lateral activa y pasiva (Con ejemplos)",
    "topic": "presion"
   },
   {
    "youtube": "2DN1p1iJIJE",
    "title": "Presión Lateral de Tierras Activa con GEO5",
    "topic": "presion"
   },
   {
    "youtube": "X6hB33MtQzw",
    "title": "ESTABILIDAD DE TALUDES (GEO5) PARTE 1",
    "topic": "taludes"
   },
   {
    "youtube": "zeB9dp9BOGo",
    "title": "ESTABILIDAD DE TALUDES (GEO5) PARTE 2",
    "topic": "taludes"
   },
   {
    "youtube": "6y8voYaEGoU",
    "title": "ANALISIS DE ESTABILIDAD TALUDES (Parte 1)",
    "topic": "taludes"
   },
   {
    "youtube": "PwBR_YZlSbA",
    "title": "ANALISIS DE ESTABILIDAD TALUDES (Parte 2)",
    "topic": "taludes"
   },
   {
    "youtube": "yNjHCEaNFho",
    "title": "Ejemplo 1 taludes",
    "topic": "taludes"
   },
   {
    "youtube": "xwumHM6bBGA",
    "title": "Estabilidad de taludes Método de Taylor",
    "topic": "taludes"
   },
   {
    "youtube": "RWYbqB164ug",
    "title": "Taludes (Culmann vs Geo5)",
    "topic": "taludes"
   },
   {
    "youtube": "REyTPMkWrOY",
    "title": "Talud en roca GEO5",
    "topic": "taludes"
   },
   {
    "youtube": "Tdf-ib8yPOc",
    "title": "EJEMPLO 2 ENSAYO TRIAXIAL",
    "topic": "resistencia"
   },
   {
    "youtube": "Fy831yFc0q0",
    "title": "EJEMPLO 1 ENSAYO TRIAXIAL",
    "topic": "resistencia"
   },
   {
    "youtube": "9u8kBJV77Uc",
    "title": "Resistencia al corte 2020 02 p2",
    "topic": "resistencia"
   },
   {
    "youtube": "5gvmpS8T_RE",
    "title": "Resistencia al corte 2020 02 p1",
    "topic": "resistencia"
   },
   {
    "youtube": "SCkyZgObeIM",
    "title": "EJEMPLO 3.1 TRIAXIAL UU",
    "topic": "resistencia"
   },
   {
    "youtube": "6F2iqhURIH8",
    "title": "EJEMPLO 3.1b. Triaxial UU",
    "topic": "resistencia"
   },
   {
    "youtube": "1silt523HE8",
    "title": "EJEMPLO 3.2 Ensayo triaxial UU",
    "topic": "resistencia"
   },
   {
    "youtube": "_8-4aSNoU_w",
    "title": "Ejemplo 4 Prueba Triaxial CU",
    "topic": "resistencia"
   }
  ]
 },
 {
  "id": "geotecnia-iii",
  "title": "Geotecnia III",
  "topics": [
   {
    "id": "aisladas",
    "title": "Zapatas aisladas"
   },
   {
    "id": "corridas",
    "title": "Zapatas corridas"
   },
   {
    "id": "combinadas",
    "title": "Zapatas combinadas"
   },
   {
    "id": "muros",
    "title": "Muros de contención"
   },
   {
    "id": "pilotes",
    "title": "Pilotes y cabezales"
   },
   {
    "id": "talleres",
    "title": "Talleres"
   }
  ],
  "videos": [
   {
    "youtube": "y3B2kzq_WFY",
    "title": "Zapata aislada uniaxial Parte5",
    "topic": "aisladas"
   },
   {
    "youtube": "S7lhFKd-HYA",
    "title": "Zapata aislada uniaxial Parte4",
    "topic": "aisladas"
   },
   {
    "youtube": "zRXFUVOys-I",
    "title": "Factor de seguridad zapata concéntricamente cargada",
    "topic": "aisladas"
   },
   {
    "youtube": "3UJVejUHL2U",
    "title": "Factor de seguridad zapatas excéntricas",
    "topic": "aisladas"
   },
   {
    "youtube": "CnojUuqR9Uc",
    "title": "Zapata aislada uniaxial Parte 3",
    "topic": "aisladas"
   },
   {
    "youtube": "VG5y3k-NEQg",
    "title": "Zapata aislada uniaxial Parte2",
    "topic": "aisladas"
   },
   {
    "youtube": "Fzw4rz6WNec",
    "title": "Zapata aislada uniaxial Parte 1",
    "topic": "aisladas"
   },
   {
    "youtube": "h3h7fCKUWxo",
    "title": "Zapatas Aisladas Excéntricas (Capacidad de carga)",
    "topic": "aisladas"
   },
   {
    "youtube": "HSGKPrLXzRM",
    "title": "Ejemplo Zapata aislada",
    "topic": "aisladas"
   },
   {
    "youtube": "5SFq_A3Jktg",
    "title": "Zapatas corridas  (Muro de carga)",
    "topic": "corridas"
   },
   {
    "youtube": "brrY0npqgWU",
    "title": "Zapatas corridas revisión a cortante",
    "topic": "corridas"
   },
   {
    "youtube": "6SJ3j-beR2g",
    "title": "Zapatas corridas diseño a flexión",
    "topic": "corridas"
   },
   {
    "youtube": "LnT9XX_jJJo",
    "title": "Zapatas Aisladas y corridas (Estructural)",
    "topic": "corridas"
   },
   {
    "youtube": "Vn4JSFiEgqA",
    "title": "EJEMPLO ESTRUCTURAL ZAPATA COMB RECTANGULAR [VIDEO 3]",
    "topic": "combinadas"
   },
   {
    "youtube": "SNgmkeQn068",
    "title": "ZAPATAS COMBINADAS RECTANGULARES Y TRAPEZOIDALES (VIDEO1)",
    "topic": "combinadas"
   },
   {
    "youtube": "5VS6zL0zjlo",
    "title": "TALLER ZAPATAS COMBINADAS",
    "topic": "combinadas"
   },
   {
    "youtube": "M3PjYKE-mV4",
    "title": "EJEMPLO ZAPATAS COMBINADA RECTANGULAR (VIDEO2)",
    "topic": "combinadas"
   },
   {
    "youtube": "YwUOJrNqFG8",
    "title": "ZAPATA COMBINADA VIGA DE ENLACE (VIDEO 1 )",
    "topic": "combinadas"
   },
   {
    "youtube": "ER2BYrr-v6Q",
    "title": "ZAPATA COMBINADA VIGA DE ENLACE (VIDEO 2 )",
    "topic": "combinadas"
   },
   {
    "youtube": "1LwSsFAD70w",
    "title": "ZAPATA COMBINADA VIGA DE ENLACE (VIDEO 3)",
    "topic": "combinadas"
   },
   {
    "youtube": "UqGqfZ-07qQ",
    "title": "ZAPATAS COMBINADAS REC T TRAP Virtual",
    "topic": "combinadas"
   },
   {
    "youtube": "Gd8phGBCtmQ",
    "title": "ZAPATAS COMBINADAS ESTRUCTURAL 2",
    "topic": "combinadas"
   },
   {
    "youtube": "dxJ37TuBsRw",
    "title": "ZAPATAS COMBINADAS ESTRUCTURAL 1",
    "topic": "combinadas"
   },
   {
    "youtube": "cNQhHjMF7zo",
    "title": "Introducción zapatas combinadas",
    "topic": "combinadas"
   },
   {
    "youtube": "kyBjzui7QJY",
    "title": "Dimensiones Zapata combinada con viga de enlace",
    "topic": "combinadas"
   },
   {
    "youtube": "A9ZxTn5r_uY",
    "title": "DETERMINACION DE ACCIONES [RELLENO INCLINADO]",
    "topic": "muros"
   },
   {
    "youtube": "7rvVy-qdAYM",
    "title": "Determinación de Acciones Muro de contención (Ejemplo 1)",
    "topic": "muros"
   },
   {
    "youtube": "quqRZs0wUdE",
    "title": "Predimensionamiento Muro de contención (Ejemplo 1)",
    "topic": "muros"
   },
   {
    "youtube": "nF01tKi95cs",
    "title": "Factor de seguridad por capacidad de carga [ MURO DE CONTENCIÓN EN VOLADIZO]",
    "topic": "muros"
   },
   {
    "youtube": "eHGWvpx4TH8",
    "title": "VIDEO ZAPATA MURO DE CONTENCIÓN",
    "topic": "muros"
   },
   {
    "youtube": "zopFWucukDQ",
    "title": "MUROS DE CONTENCIÓN (DISEÑO ESTRUCTURAL)",
    "topic": "muros"
   },
   {
    "youtube": "xcCPhiIKmQ8",
    "title": "1b MUROS DE CONTENCIÓN 2022 (DISEÑO DE LA PARED)",
    "topic": "muros"
   },
   {
    "youtube": "Md5Q7FYxfBM",
    "title": "Factor seguridad por Volcamiento NSR 10",
    "topic": "muros"
   },
   {
    "youtube": "2t6KlFWRgcI",
    "title": "Muro de Contención 2020 02 (Dentellón)",
    "topic": "muros"
   },
   {
    "youtube": "Pz0c48WIuVU",
    "title": "Muro de Contención 2020 02 Parte 1",
    "topic": "muros"
   },
   {
    "youtube": "mqpjDpgK8WQ",
    "title": "PILOTES EN GRUPO EN SUELO COHESIVO (PARTE 2)",
    "topic": "pilotes"
   },
   {
    "youtube": "nre_nLjQy2k",
    "title": "PILOTES EN GRUPO EN SUELO COHESIVO (PARTE 1)",
    "topic": "pilotes"
   },
   {
    "youtube": "kqeyM-uL9t0",
    "title": "PILOTES EN GRUPO EST P2",
    "topic": "pilotes"
   },
   {
    "youtube": "f5ReZ9Ia4nY",
    "title": "PILOTES EN GRUPO EST P1",
    "topic": "pilotes"
   },
   {
    "youtube": "cPj87M6Dl44",
    "title": "PILOTES EN GRUPO P1 A.GEOTECNICO",
    "topic": "pilotes"
   },
   {
    "youtube": "QbLlFcPdjaY",
    "title": "PILOTES EN GRUPO EST P3",
    "topic": "pilotes"
   },
   {
    "youtube": "pinQRFvrJTY",
    "title": "EJEMPLO DISEÑO CABEZAL",
    "topic": "pilotes"
   },
   {
    "youtube": "KlnqmuN1mOM",
    "title": "Taller 2",
    "topic": "talleres"
   }
  ]
 }
];

const videosById = new Map(playlists.flatMap((list) => list.videos.map((video) => [video.youtube, video])));

// Seguimiento de reproducción con la API de YouTube. Envía eventos al portal (si el estudiante tiene sesión).
const YT_STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2 };
const PROGRESS_EVERY_MS = 20000;
const TICK_MS = 1000;
let ytApiPromise = null;
let activePlayback = null;

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { previous?.(); resolve(window.YT); };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => reject(new Error("No se pudo cargar el reproductor de YouTube."));
      document.head.appendChild(script);
    });
  }
  return ytApiPromise;
}

function logAction(type, target) {
  window.GeoPortal?.logEvent?.(type, target);
}

function reportView(playback, payload = {}) {
  const percent = saveWatch(playback);
  window.GeoPortal?.recordVideo({ videoId: playback.video.youtube, title: playback.video.title, percent, ...payload }).catch(() => {});
}

// Suma al progreso solo el tiempo que avanzó de forma normal. Si el salto es mayor que el tiempo
// real transcurrido (el estudiante adelantó el video), ese tramo no cuenta.
function trackTick(playback) {
  const player = playback.player;
  if (!player?.getCurrentTime) return;
  const now = Date.now();
  const time = player.getCurrentTime() || 0;
  const elapsed = (now - playback.lastWall) / 1000;
  const advance = time - playback.lastTime;
  const rate = player.getPlaybackRate?.() || 1;
  if (advance > 0 && advance <= elapsed * rate + 1) {
    playback.entry.s = addRange(playback.entry.s, playback.lastTime, time);
  }
  playback.lastTime = time;
  playback.lastWall = now;
}

function startTracking(playback) {
  playback.lastTime = playback.player?.getCurrentTime?.() || 0;
  playback.lastWall = Date.now();
  playback.entry.d = playback.player?.getDuration?.() || playback.entry.d || 0;
  playback.ticks = 0;
  stopProgressTimer(playback);
  playback.timer = setInterval(() => {
    trackTick(playback);
    playback.ticks += 1;
    if (playback.ticks % (PROGRESS_EVERY_MS / TICK_MS) === 0) {
      window.GeoPortal?.markActive?.();
      reportView(playback);
    }
  }, TICK_MS);
}

function stopProgressTimer(playback) {
  if (playback.timer) clearInterval(playback.timer);
  playback.timer = null;
}

function onPlayerState(playback, state) {
  if (state === YT_STATE.PLAYING) {
    if (playback.playing) return;
    playback.playing = true;
    window.GeoPortal?.markActive?.();
    logAction("video_reproduccion", playback.video.youtube);
    startTracking(playback);
    reportView(playback, { play: true });
  } else if (state === YT_STATE.PAUSED) {
    playback.playing = false;
    trackTick(playback);
    stopProgressTimer(playback);
    logAction("video_pausa", playback.video.youtube);
    reportView(playback);
  } else if (state === YT_STATE.ENDED) {
    playback.playing = false;
    trackTick(playback);
    stopProgressTimer(playback);
    logAction("video_fin", playback.video.youtube);
    // "Terminado" solo si el estudiante vio prácticamente todo; un video adelantado no cuenta.
    reportView(playback, { ended: percentOf(playback.entry) >= 99 });
  }
}

async function mountPlayer(video) {
  const playback = { video, player: null, playing: false, timer: null, entry: getEntry(video.youtube), lastTime: 0, lastWall: 0, ticks: 0 };
  activePlayback = playback;
  try {
    const YT = await loadYouTubeApi();
    if (activePlayback !== playback || !document.getElementById("yt-player")) return;
    playback.player = new YT.Player("yt-player", {
      host: "https://www.youtube-nocookie.com",
      videoId: video.youtube,
      width: "100%",
      height: "100%",
      playerVars: { rel: 0, origin: location.origin },
      events: { onStateChange: (event) => onPlayerState(playback, event.data) },
    });
  } catch {
    // Sin la API se mantiene el reproductor normal de YouTube, sin seguimiento.
    if (activePlayback === playback && document.getElementById("yt-player")) {
      document.getElementById("dialog-player").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtube)}?rel=0" title="${escapeHtml(video.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    }
  }
}

function finishPlayback() {
  const playback = activePlayback;
  activePlayback = null;
  if (!playback) return;
  if (playback.playing) {
    trackTick(playback);
    reportView(playback);
  }
  stopProgressTimer(playback);
  try { playback.player?.destroy?.(); } catch { /* el reproductor ya no existe */ }
}



function renderPlaylists() {
  $("#index").innerHTML = playlists.map((list) => `
    <div class="index-group">
      <a class="index-playlist" href="#${escapeHtml(list.id)}">${escapeHtml(list.title)}<span>${list.videos.length}</span></a>
      <nav class="index-topics" aria-label="Temas de ${escapeHtml(list.title)}">
        ${list.topics.map((topic) => `<a href="#${escapeHtml(list.id)}-${escapeHtml(topic.id)}">${escapeHtml(topic.title)}<span>${list.videos.filter((video) => video.topic === topic.id).length}</span></a>`).join("")}
      </nav>
    </div>`).join("");
  $("#playlists").innerHTML = playlists.map((list) => `
    <section class="playlist" id="${escapeHtml(list.id)}" aria-labelledby="${escapeHtml(list.id)}-title">
      <header class="playlist-head">
        <h2 id="${escapeHtml(list.id)}-title">${escapeHtml(list.title)}</h2>
        <span class="playlist-count">${list.videos.length} videos</span>
      </header>
      ${list.topics.map((topic) => {
        const items = list.videos.filter((video) => video.topic === topic.id);
        return `
      <div class="topic" id="${escapeHtml(list.id)}-${escapeHtml(topic.id)}">
        <h3 class="topic-title">${escapeHtml(topic.title)}<span>${items.length}</span></h3>
        <ol class="playlist-grid">
          ${items.map((video, index) => `
          <li>
            <button class="video-card" type="button" data-video="${escapeHtml(video.youtube)}">
              <span class="thumb"><img src="${thumbUrl(video.youtube)}" alt="" loading="lazy" decoding="async" width="480" height="360"></span>
              <span class="video-title"><span class="num">${index + 1}</span>${escapeHtml(video.title)}</span>
            </button>
          </li>`).join("")}
        </ol>
      </div>`;
      }).join("")}
    </section>`).join("");
  $("#intro-count").textContent = `${playlists.reduce((total, list) => total + list.videos.length, 0)} videos en ${playlists.length} listas`;
}

function openVideo(youtubeId) {
  const video = videosById.get(youtubeId);
  if (!video) return;
  logAction("video_abierto", video.youtube);
  $("#dialog-player").innerHTML = '<div id="yt-player"></div>';
  $("#dialog-title").textContent = video.title;
  const list = playlists.find((item) => item.videos.some((entry) => entry.youtube === video.youtube));
  const index = list.videos.findIndex((entry) => entry.youtube === video.youtube);
  const next = list.videos[index + 1];
  $("#dialog-next").hidden = !next;
  $("#dialog-next").dataset.video = next ? next.youtube : "";
  mountPlayer(video);
  const dialog = $("#video-dialog");
  if (!dialog.open) dialog.showModal();
}

// Progreso por video: porcentaje del video que realmente se reprodujo (los saltos no cuentan).
// Se guarda en este navegador y, si hay sesión, la cuenta puede aportar valores.
const SEGMENTS_KEY = "geoflix-segmentos";
const WATCHED_ABOVE = 80; // un video se marca como visto cuando supera este porcentaje.
let progressByVideo = {};
let watchByVideo = readWatch();

function readWatch() {
  try {
    localStorage.removeItem("geoflix-progreso"); // formato anterior, que contaba los saltos
    return JSON.parse(localStorage.getItem(SEGMENTS_KEY)) || {};
  } catch {
    return {};
  }
}

// Tramos reproducidos de un video: { d: duración en segundos, s: [[inicio, fin], ...] }.
function getEntry(youtubeId) {
  if (!watchByVideo[youtubeId]) watchByVideo[youtubeId] = { d: 0, s: [] };
  return watchByVideo[youtubeId];
}

// Une un tramo reproducido con los que ya se tenían, sin contar dos veces el mismo segundo.
function addRange(ranges, from, to) {
  const sorted = [...ranges, [from, to]].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1] + 0.5) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  return merged;
}

function coverage(ranges) {
  return ranges.reduce((total, [start, end]) => total + (end - start), 0);
}

function percentOf(entry) {
  if (!entry || !entry.d) return 0;
  return Math.round(Math.min(100, (coverage(entry.s) / entry.d) * 100));
}

// Guarda el avance del video abierto y actualiza las tarjetas. Devuelve el porcentaje.
function saveWatch(playback) {
  const id = playback.video.youtube;
  const percent = percentOf(playback.entry);
  watchByVideo[id] = playback.entry;
  try {
    localStorage.setItem(SEGMENTS_KEY, JSON.stringify(watchByVideo));
  } catch {
    // Sin almacenamiento disponible (modo privado, cuota), el progreso solo dura esta visita.
  }
  progressByVideo[id] = percent;
  applyProgress();
  return percent;
}

function applyProgress() {
  document.querySelectorAll(".video-card").forEach((card) => {
    const percent = Math.round(progressByVideo[card.dataset.video] || 0);
    const watched = percent > WATCHED_ABOVE;
    const thumb = card.querySelector(".thumb");
    let bar = card.querySelector(".progress");
    let badge = card.querySelector(".progress-badge");
    card.classList.toggle("is-watched", watched);
    if (!percent) {
      bar?.remove();
      badge?.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("span");
      bar.className = "progress";
      bar.setAttribute("aria-hidden", "true");
      bar.innerHTML = "<i></i>";
      thumb.appendChild(bar);
    }
    bar.firstElementChild.style.width = `${Math.min(100, percent)}%`;
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "progress-badge";
      thumb.appendChild(badge);
    }
    badge.textContent = watched ? `✓ Visto ${percent}%` : `En proceso ${percent}%`;
  });
}

async function loadProgress() {
  let remote = {};
  try {
    remote = (await window.GeoPortal?.myProgress?.()) || {};
  } catch {
    remote = {};
  }
  progressByVideo = {};
  for (const [youtubeId, entry] of Object.entries(watchByVideo)) {
    progressByVideo[youtubeId] = percentOf(entry);
  }
  // Solo se usa el valor de la cuenta para videos que no tienen registro local.
  for (const [youtubeId, value] of Object.entries(remote)) {
    if (!(youtubeId in watchByVideo)) progressByVideo[youtubeId] = Number(value) || 0;
  }
  applyProgress();
}

function init() {
  renderPlaylists();
  loadProgress();
  window.addEventListener("geoportal-session", loadProgress);
  $("#playlists").addEventListener("click", (event) => {
    const button = event.target.closest("[data-video]");
    if (button) openVideo(button.dataset.video);
  });
  $("#dialog-close").addEventListener("click", () => $("#video-dialog").close());
  $("#dialog-next").addEventListener("click", (event) => {
    const next = event.currentTarget.dataset.video;
    if (!next) return;
    finishPlayback();
    openVideo(next);
  });
  $("#video-dialog").addEventListener("click", (event) => { if (event.target === $("#video-dialog")) $("#video-dialog").close(); });
  $("#video-dialog").addEventListener("close", () => {
    finishPlayback();
    $("#dialog-player").replaceChildren();
    // Los registros del video se guardan un momento después de cerrar.
    setTimeout(loadProgress, 2500);
  });
}

init();
