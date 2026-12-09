(() => {
  const { DATA, createAudioEngine, createOS, initDesk } = window.AliceApp;

  const state = {
    lang: "pt",
    lampColorIndex: 0,
    cherryIndex: 0,
    monitorAwake: false,
    loggedIn: false,
    visitor: "",
    zIndex: 20,
    openWindows: new Map(),
    activeWin: null,
    trackIndex: 0,
    playing: false,
    volume: 0.45,
    cutoff: 900,
    galIndex: 0
  };

  let desk = null;
  let os = null;

  const audio = createAudioEngine(state, DATA.tracks, () => {
    if (os) os.syncMusicUI();
  });

  os = createOS({
    state,
    data: DATA,
    audio,
    getDesk: () => desk
  });

  desk = initDesk({
    state,
    data: DATA,
    audio,
    os
  });

  os.syncMusicUI();
})();
