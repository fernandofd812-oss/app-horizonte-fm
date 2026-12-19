(() => {
  "use strict";

  const config = window.RADIO_CONFIG;
  const audio = document.querySelector("#radio-audio");
  const playButton = document.querySelector("#play-button");
  const playLabel = document.querySelector("#play-label");
  const volume = document.querySelector("#volume");
  const volumeValue = document.querySelector("#volume-value");
  const status = document.querySelector("#playback-status");
  const trackTitle = document.querySelector("#track-title");
  const liveLabel = document.querySelector("#live-label");
  const signalLabel = document.querySelector("#signal-label");
  const stationSubtitle = document.querySelector("#station-subtitle");
  const currentProgramTitle = document.querySelector("#current-program-title");
  const currentProgramDescription = document.querySelector("#current-program-description");
  const programLiveLabel = document.querySelector("#program-live-label");
  const programClock = document.querySelector("#program-clock");
  const stationName = document.querySelector("#station-name");
  const stationTagline = document.querySelector("#station-tagline");
  const footerText = document.querySelector(".footer-note span:last-child");
  const trackLabel = document.querySelector("#track-label");
  const scheduleOpenLabel = document.querySelector("#schedule-open-label");
  const scheduleOpenButton = document.querySelector("#schedule-open");
  const scheduleDialog = document.querySelector("#schedule-dialog");
  const scheduleCloseButton = document.querySelector("#schedule-close");
  const scheduleBrand = document.querySelector("#schedule-brand");
  const scheduleTitle = document.querySelector("#schedule-title");
  const scheduleFootnote = document.querySelector("#schedule-footnote");
  const scheduleTabs = document.querySelector("#schedule-tabs");
  const scheduleList = document.querySelector("#schedule-list");
  const autoplayHint = document.querySelector("#autoplay-hint");
  const volumeLabel = document.querySelector("#volume-label");
  const logo = document.querySelector("#station-logo");
  const logoFallback = document.querySelector("#logo-fallback");
  const whatsappButton = document.querySelector("#whatsapp-button");
  const whatsappLabel = document.querySelector("#whatsapp-label");
  const installButton = document.querySelector("#install-button");
  const installLabel = document.querySelector("#install-label");

  let playbackWanted = false;
  let autoplayPending = false;
  let autoplayGestureArmed = false;
  let autoplayGestureStartedOnPlay = false;
  let autoplayGestureTimestamp = 0;
  let reconnectTimer;
  let reconnectAttempts = 0;
  let installPrompt;
  let currentTrack = "";
  let streamRequestSequence = 0;

  const uiText = config.textos && typeof config.textos === "object" ? config.textos : {};
  const streamUrl = typeof config.streamUrl === "string" ? config.streamUrl.trim() : "";
  const metadataUrl = typeof config.metadataUrl === "string" ? config.metadataUrl.trim() : "";
  const metadataField = typeof config.metadataField === "string" ? config.metadataField : "songtitle";
  const programming = config.programacao && typeof config.programacao === "object" ? config.programacao : {};
  const weekDays = [
    { id: 1, label: "Segunda-feira", short: "SEG" },
    { id: 2, label: "Terça-feira", short: "TER" },
    { id: 3, label: "Quarta-feira", short: "QUA" },
    { id: 4, label: "Quinta-feira", short: "QUI" },
    { id: 5, label: "Sexta-feira", short: "SEX" },
    { id: 6, label: "Sábado", short: "SÁB" },
    { id: 0, label: "Domingo", short: "DOM" }
  ].map(day => {
    const configuredDay = uiText.diasSemana && uiText.diasSemana[day.id];
    return {
      id: day.id,
      label: configuredDay && configuredDay.nome ? configuredDay.nome : day.label,
      short: configuredDay && configuredDay.curto ? configuredDay.curto : day.short
    };
  });
  let selectedScheduleDay = new Date().getDay();

  function getText(key, fallback) {
    return typeof uiText[key] === "string" && uiText[key] ? uiText[key] : fallback;
  }

  function applyAppearance() {
    const appearance = config.aparencia && typeof config.aparencia === "object" ? config.aparencia : {};
    const rootStyle = document.documentElement.style;
    const variables = [
      ["--accent", appearance.corPrincipal],
      ["--accent-secondary", appearance.corSecundaria],
      ["--text-color", appearance.corTexto],
      ["--card-background", appearance.corFundoCartao],
      ["--title-size", appearance.tamanhoTitulo]
    ];
    variables.forEach(([name, value]) => {
      if (typeof value === "string" && value.trim()) rootStyle.setProperty(name, value);
    });

    const fontName = typeof appearance.fontePrincipal === "string" ? appearance.fontePrincipal.trim() : "";
    if (!fontName) return;
    const safeFontName = fontName.replace(/["'\\\r\n]/g, "");
    rootStyle.setProperty("--font-principal", `"${safeFontName}", sans-serif`);
    const query = new URLSearchParams({
      family: `${safeFontName}:wght@400;500;600;700;800`,
      display: "swap"
    });
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = `https://fonts.googleapis.com/css2?${query.toString()}`;
    fontLink.addEventListener("error", () => {
      console.warn(`Não foi possível carregar a fonte ${safeFontName} do Google Fonts.`);
    });
    document.head.append(fontLink);
  }

  applyAppearance();
  stationName.textContent = config.nomeRadio || "Rádio Online";
  stationTagline.textContent = config.slogan || "";
  footerText.textContent = config.rodape || "Feito para ouvir. Onde você estiver.";
  signalLabel.textContent = config.topoDireita || "TRANSMISSÃO DIGITAL";
  stationSubtitle.textContent = config.subtituloTopo || "SUA ESTAÇÃO, EM QUALQUER LUGAR";
  liveLabel.textContent = getText("noAr", "NO AR");
  programLiveLabel.textContent = getText("programaNoAr", "PROGRAMA NO AR");
  trackLabel.textContent = getText("tocandoAgora", "TOCANDO AGORA");
  trackTitle.textContent = getText("faixaPlaceholder", "Acompanhe nossa programação");
  playLabel.textContent = getText("botaoPlay", "OUVIR AGORA");
  playButton.setAttribute("aria-label", getText("botaoTocarAria", "Tocar rádio"));
  scheduleOpenLabel.textContent = getText("botaoProgramacao", "Ver Programação");
  volumeLabel.textContent = getText("volume", "VOLUME");
  scheduleBrand.textContent = stationName.textContent;
  scheduleTitle.textContent = getText("tituloProgramacao", "Programação semanal");
  scheduleCloseButton.setAttribute("aria-label", getText("fecharProgramacao", "Fechar programação"));
  scheduleTabs.setAttribute("aria-label", getText("diasProgramacao", "Dias da programação"));
  scheduleFootnote.textContent = getText("horarioLocal", "Os horários seguem a hora local do dispositivo.");
  installLabel.textContent = getText("botaoInstalar", "Instalar App no Celular");
  whatsappLabel.textContent = getText("botaoWhatsapp", "Pedir Música no WhatsApp");
  logo.alt = getText("ariaLogo", "Logo da rádio");
  volume.setAttribute("aria-label", getText("ariaVolume", "Volume"));
  whatsappButton.setAttribute("aria-label", getText("ariaWhatsapp", "Fale com a rádio pelo WhatsApp"));
  document.querySelector("#player-section").setAttribute("aria-label", getText("ariaPlayer", "Player da rádio"));
  document.querySelector("#current-program-panel").setAttribute("aria-label", getText("programaNoAr", "Programa no ar"));
  document.title = `${stationName.textContent}${getText("tituloAbaSufixo", " | Ao vivo")}`;

  function showLogoFallback() {
    logo.hidden = true;
    logoFallback.hidden = false;
    logoFallback.textContent = stationName.textContent.trim().charAt(0).toUpperCase() || "R";
  }
  logo.addEventListener("load", () => {
    logo.hidden = false;
    logoFallback.hidden = true;
  });
  logo.addEventListener("error", showLogoFallback);
  if (logo.complete) {
    if (logo.naturalWidth > 0) {
      logo.hidden = false;
      logoFallback.hidden = true;
    } else {
      showLogoFallback();
    }
  }

  const phone = String(config.whatsapp || "").replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(config.whatsappMessage || "");
  whatsappButton.href = phone
    ? `https://wa.me/${phone}?text=${whatsappMessage}`
    : `https://wa.me/?text=${whatsappMessage}`;

  function setStatus(message) {
    status.textContent = message;
  }

  function parseScheduleTime(value) {
    if (typeof value !== "string") return null;
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
    return match ? Number(match[1]) * 60 + Number(match[2]) : null;
  }

  function findCurrentProgram(date) {
    const entries = programming[String(date.getDay())];
    if (!Array.isArray(entries)) return null;

    const currentMinute = date.getHours() * 60 + date.getMinutes();
    for (let index = 0; index < entries.length; index += 1) {
      const entry = entries[index];
      if (!entry || typeof entry !== "object") continue;
      const start = parseScheduleTime(entry.inicio);
      let end = parseScheduleTime(entry.fim);
      if (start === null || end === null) continue;
      if (end === 0 && start > 0) end = 24 * 60;
      if (end > start && currentMinute >= start && currentMinute < end) {
        return { entry, index };
      }
    }
    return null;
  }

  function formatLocalTime(date) {
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }

  function updateCurrentProgram(date = new Date()) {
    const current = findCurrentProgram(date);
    const day = weekDays.find(item => item.id === date.getDay());
    programClock.textContent = `${day ? day.short : ""} • ${formatLocalTime(date)}`;
    if (!current) {
      currentProgramTitle.textContent = getText("programaIndisponivel", "Programação indisponível");
      currentProgramDescription.textContent = getText("descricaoIndisponivel", "Confira a grade semanal.");
      return;
    }
    currentProgramTitle.textContent = current.entry.programa || getText("programaAoVivo", "Programa ao vivo");
    currentProgramDescription.textContent = current.entry.descricao || "";
  }

  function renderScheduleDay(dayId, date = new Date()) {
    selectedScheduleDay = dayId;
    const selectedDay = weekDays.find(day => day.id === dayId);
    const tabs = scheduleTabs.querySelectorAll('[role="tab"]');
    let selectedTab;
    tabs.forEach(tab => {
      const isSelected = Number(tab.dataset.day) === dayId;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      if (isSelected) selectedTab = tab;
    });
    if (selectedTab) scheduleList.setAttribute("aria-labelledby", selectedTab.id);

    scheduleList.replaceChildren();
    const entries = programming[String(dayId)];
    if (!selectedDay || !Array.isArray(entries) || entries.length === 0) {
      const empty = document.createElement("li");
      empty.className = "schedule-empty";
      empty.textContent = getText("diaIndisponivel", "Programação indisponível para este dia.");
      scheduleList.append(empty);
      return;
    }

    const current = date.getDay() === dayId ? findCurrentProgram(date) : null;
    entries.forEach((entry, index) => {
      if (!entry || typeof entry !== "object") return;
      const item = document.createElement("li");
      item.className = "schedule-item";
      if (current && current.index === index) item.classList.add("is-current");

      const time = document.createElement("span");
      time.className = "schedule-time";
      time.textContent = `${entry.inicio || getText("horarioFallback", "--:--")} – ${entry.fim || getText("horarioFallback", "--:--")}`;

      const details = document.createElement("div");
      const name = document.createElement("p");
      name.className = "schedule-program-name";
      name.textContent = entry.programa || getText("nomeProgramaFallback", "Programa");
      if (current && current.index === index) {
        const liveMark = document.createElement("span");
        liveMark.className = "schedule-live-mark";
        liveMark.textContent = getText("noAr", "NO AR");
        name.append(liveMark);
      }

      const description = document.createElement("p");
      description.className = "schedule-program-description";
      description.textContent = entry.descricao || "";
      details.append(name, description);
      item.append(time, details);
      scheduleList.append(item);
    });
  }

  weekDays.forEach(day => {
    const tab = document.createElement("button");
    tab.id = `schedule-tab-${day.id}`;
    tab.className = "schedule-tab";
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.dataset.day = String(day.id);
    tab.textContent = day.short;
    tab.setAttribute("aria-label", day.label);
    tab.setAttribute("aria-selected", "false");
    tab.tabIndex = -1;
    tab.addEventListener("click", () => renderScheduleDay(day.id));
    tab.addEventListener("keydown", event => {
      const currentIndex = weekDays.findIndex(item => item.id === day.id);
      let nextIndex = currentIndex;
      if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % weekDays.length;
      else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + weekDays.length) % weekDays.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = weekDays.length - 1;
      else return;
      event.preventDefault();
      const nextDay = weekDays[nextIndex];
      renderScheduleDay(nextDay.id);
      scheduleTabs.querySelector(`#schedule-tab-${nextDay.id}`).focus();
    });
    scheduleTabs.append(tab);
  });

  scheduleOpenButton.addEventListener("click", () => {
    renderScheduleDay(new Date().getDay());
    if (typeof scheduleDialog.showModal === "function") {
      scheduleDialog.showModal();
      scheduleTabs.querySelector('[aria-selected="true"]').focus();
    } else {
      scheduleDialog.setAttribute("open", "");
    }
  });
  scheduleCloseButton.addEventListener("click", () => {
    if (typeof scheduleDialog.close === "function") scheduleDialog.close();
    else scheduleDialog.removeAttribute("open");
  });
  scheduleDialog.addEventListener("click", event => {
    if (event.target === scheduleDialog && typeof scheduleDialog.close === "function") {
      scheduleDialog.close();
    }
  });

  function disarmAutoplayGesture() {
    if (!autoplayGestureArmed) return;
    for (const eventName of ["touchstart", "touchend", "pointerdown", "click"]) {
      document.removeEventListener(eventName, startFromFirstInteraction, true);
    }
    autoplayGestureArmed = false;
  }

  function startFromFirstInteraction(event) {
    if (!autoplayPending) return;
    disarmAutoplayGesture();
    autoplayPending = false;
    autoplayGestureStartedOnPlay = playButton.contains(event.target);
    autoplayGestureTimestamp = event.timeStamp;
    startPlayback();
  }

  function armAutoplayGesture() {
    if (autoplayGestureArmed) return;
    autoplayPending = true;
    autoplayGestureArmed = true;
    const options = { capture: true, passive: true, once: true };
    for (const eventName of ["touchstart", "touchend", "pointerdown", "click"]) {
      document.addEventListener(eventName, startFromFirstInteraction, options);
    }
    autoplayHint.textContent = getText("avisoAutoplay", "Toque em qualquer lugar da tela para iniciar o áudio ao vivo");
    autoplayHint.hidden = false;
  }

  function setPlaying(playing) {
    document.body.classList.toggle("is-playing", playing);
    playButton.setAttribute("aria-pressed", String(playing));
    playButton.setAttribute("aria-label", playing ? getText("botaoPausarAria", "Pausar rádio") : getText("botaoTocarAria", "Tocar rádio"));
    playLabel.textContent = playing ? getText("botaoPause", "PAUSAR") : getText("botaoPlay", "OUVIR AGORA");
  }

  function getFreshStreamUrl() {
    const url = new URL(streamUrl);
    url.searchParams.set("t", `${Date.now()}-${++streamRequestSequence}`);
    return url.href;
  }

  function stopPlayback() {
    playbackWanted = false;
    autoplayPending = false;
    disarmAutoplayGesture();
    clearTimeout(reconnectTimer);
    reconnectTimer = undefined;
    audio.pause();
    audio.src = "";
    audio.load();
  }

  function updateMediaSession() {
    if (!("mediaSession" in navigator) || typeof window.MediaMetadata !== "function") return;
    navigator.mediaSession.metadata = new window.MediaMetadata({
      title: currentTrack || getText("aoVivo", "Ao vivo"),
      artist: stationName.textContent,
      album: getText("albumMediaSession", "Rádio online")
    });
  }

  async function startPlayback() {
    if (!streamUrl) {
      playbackWanted = false;
      autoplayPending = false;
      setStatus(getText("statusConfigurarStream", "Configure o endereço HTTPS do streaming em config.js."));
      return;
    }

    playbackWanted = true;
    clearTimeout(reconnectTimer);
    try {
      audio.src = getFreshStreamUrl();
      audio.load();
      await audio.play();
      if (!playbackWanted) return;
      autoplayPending = false;
      disarmAutoplayGesture();
      autoplayHint.hidden = true;
      setStatus(getText("statusConectado", "Conectado • transmissão ao vivo"));
    } catch (error) {
      if (!playbackWanted) return;
      setPlaying(false);
      if (error.name === "NotAllowedError") {
        playbackWanted = false;
        armAutoplayGesture();
        setStatus(getText("statusToque", "Toque na tela ou em Ouvir Agora para sintonizar."));
      } else {
        setStatus(getText("statusErroStream", "Não foi possível iniciar a transmissão. Tentando novamente..."));
        scheduleReconnect();
      }
    }
  }

  function scheduleReconnect() {
    if (!playbackWanted || reconnectTimer || !streamUrl) return;
    const delay = Math.min(2000 * (2 ** reconnectAttempts), 30000);
    reconnectAttempts += 1;
    reconnectTimer = window.setTimeout(() => {
      reconnectTimer = undefined;
      if (!playbackWanted) return;
      startPlayback();
    }, delay);
    setStatus(getText("statusReconectando", "Conexão instável • reconectando..."));
  }

  playButton.addEventListener("click", event => {
    if (autoplayGestureStartedOnPlay) {
      const elapsed = event.timeStamp - autoplayGestureTimestamp;
      const sameGesture = elapsed === 0 || (event.detail > 0 && elapsed > 0 && elapsed < 1000);
      autoplayGestureStartedOnPlay = false;
      if (sameGesture) return;
    }
    if (autoplayPending) {
      autoplayPending = false;
      disarmAutoplayGesture();
    }
    if (playbackWanted && !audio.paused) {
      stopPlayback();
      setStatus(getText("statusPausada", "Rádio pausada."));
      return;
    }
    startPlayback();
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
    volumeValue.textContent = `${Math.round(audio.volume * 100)}%`;
  });
  audio.volume = Number(volume.value);

  audio.addEventListener("playing", () => {
    reconnectAttempts = 0;
    autoplayPending = false;
    disarmAutoplayGesture();
    autoplayHint.hidden = true;
    setPlaying(true);
    setStatus(getText("statusConectado", "Conectado • transmissão ao vivo"));
  });
  audio.addEventListener("pause", () => {
    setPlaying(false);
  });
  audio.addEventListener("waiting", () => {
    if (playbackWanted) setStatus(getText("statusCarregando", "Carregando transmissão..."));
  });
  audio.addEventListener("error", scheduleReconnect);
  audio.addEventListener("stalled", scheduleReconnect);

  function findTrack(data) {
    if (!data || typeof data !== "object") return "";
    const keys = [...new Set([metadataField, "songtitle", "song_title", "title", "streamtitle", "currenttrack", "current_track"])];
    for (const key of keys) {
      if (typeof data[key] === "string" && data[key].trim()) return data[key].trim();
    }
    for (const value of Object.values(data)) {
      if (value && typeof value === "object") {
        const found = findTrack(value);
        if (found) return found;
      }
    }
    return "";
  }

  async function pollMetadata() {
    if (metadataUrl) {
      try {
        const response = await fetch(metadataUrl, { cache: "no-store" });
        if (!response.ok) throw new Error(`Metadata request failed: ${response.status}`);
        const data = await response.json();
        const title = findTrack(data);
        if (title && title !== currentTrack) {
          currentTrack = title;
          trackTitle.textContent = title;
          updateMediaSession();
        }
      } catch (error) {
        console.warn(`Não foi possível atualizar os metadados da rádio (${metadataField}).`, error);
      }
    }
    window.setTimeout(pollMetadata, 15000);
  }

  if ("mediaSession" in navigator) {
    for (const [action, handler] of [
      ["play", () => startPlayback()],
      ["pause", () => stopPlayback()]
    ]) {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch (error) {
        console.warn(`Controle de mídia "${action}" não disponível.`, error);
      }
    }
    updateMediaSession();
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(error => {
        console.error("Não foi possível registrar o service worker.", error);
      });
    });
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
    document.body.classList.add("installation-available");
  });

  installButton.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = undefined;
    installButton.hidden = true;
    document.body.classList.remove("installation-available");
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = undefined;
    installButton.hidden = true;
    document.body.classList.remove("installation-available");
  });

  updateCurrentProgram();
  window.setInterval(() => {
    const now = new Date();
    updateCurrentProgram(now);
    if (scheduleDialog.open && selectedScheduleDay === now.getDay()) {
      renderScheduleDay(selectedScheduleDay, now);
    }
  }, 30000);

  if (!streamUrl) {
    setStatus(getText("statusConfigurarStream", "Configure o endereço HTTPS do streaming em config.js."));
  } else {
    setStatus(getText("statusPreparando", "Preparando a transmissão..."));
    startPlayback();
  }
  pollMetadata();
})();
