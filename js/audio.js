window.AliceApp = window.AliceApp || {};

window.AliceApp.createAudioEngine = function (state, tracks, onSyncUI) {
  let audioCtx = null;
  let masterGain = null;
  let filterNode = null;
  let synthTimer = null;
  let step = 0;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = state.volume * 0.25;
      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = "lowpass";
      filterNode.frequency.value = state.cutoff;
      filterNode.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function playKeyClick() {
    ensureAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520 + Math.random() * 140, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(160, audioCtx.currentTime + 0.035);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.045);
  }

  function playNote(freq) {
    if (!audioCtx || !state.playing) return;
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    env.gain.setValueAtTime(0.001, audioCtx.currentTime);
    env.gain.exponentialRampToValueAtTime(0.28, audioCtx.currentTime + 0.08);
    env.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.15);
    osc.connect(env);
    env.connect(filterNode);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
  }

  function togglePlay() {
    ensureAudio();
    state.playing = !state.playing;
    clearInterval(synthTimer);
    if (state.playing) {
      const loop = () => {
        const chord = tracks[state.trackIndex].freqs;
        playNote(chord[step % chord.length]);
        step += 1;
      };
      loop();
      synthTimer = setInterval(loop, 650);
    }
    onSyncUI();
  }

  function changeTrack(dir) {
    state.trackIndex = (state.trackIndex + dir + tracks.length) % tracks.length;
    step = 0;
    onSyncUI();
  }

  function setVolume(val) {
    state.volume = val;
    if (masterGain) masterGain.gain.value = state.volume * 0.25;
  }

  function setCutoff(val) {
    state.cutoff = val;
    if (filterNode) filterNode.frequency.value = state.cutoff;
  }

  return { playKeyClick, togglePlay, changeTrack, setVolume, setCutoff };
};
