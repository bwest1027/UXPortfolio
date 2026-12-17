(function () {
  var fill = document.getElementById("run-fill");
  var mark = document.getElementById("run-mark");
  var slider = document.getElementById("run-percent");
  var label = document.getElementById("run-label");
  var start = document.getElementById("run-start");
  var status = document.getElementById("run-status");
  var frame = null;

  function placeMark() {
    mark.style.left = slider.value + "%";
    label.textContent = "Deafen at " + slider.value + "%";
  }

  function attempt() {
    var target = Number(slider.value);
    var end = Math.random() < 0.25 ? 100 : Math.floor(30 + Math.random() * 70);
    var pressed = false;
    var began = performance.now();
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cancelAnimationFrame(frame);
    slider.disabled = true;
    status.textContent = "Attempt running. Hotkey not pressed yet.";

    function step(now) {
      var percent = calm ? end : Math.min(end, (now - began) / 35);
      fill.style.width = percent + "%";
      if (!pressed && percent >= target) {
        pressed = true;
        status.textContent = "Hotkey pressed at " + target + "%. You are deafened.";
      }
      if (percent < end) {
        frame = requestAnimationFrame(step);
        return;
      }
      var result = end === 100 ? "Level complete." : "Died at " + end + "%.";
      status.textContent = result + (pressed ? " Hotkey was pressed at " + target + "%." : " Never reached " + target + "%, so no hotkey.");
      slider.disabled = false;
    }

    frame = requestAnimationFrame(step);
  }

  slider.addEventListener("input", placeMark);
  start.addEventListener("click", attempt);
  placeMark();

  var unlock = document.getElementById("unlock");
  var unlockStatus = document.getElementById("unlock-status");
  var shotOff = document.getElementById("shot-off");
  var shotOn = document.getElementById("shot-on");

  function showColors() {
    var on = unlock.getAttribute("aria-pressed") === "true";
    shotOff.hidden = on;
    shotOn.hidden = !on;
    unlockStatus.textContent = on ? "Every color is open." : "Padlocked colors still have to be earned.";
  }

  function makeToggle(button, update) {
    var name = button.textContent;

    function showState() {
      button.textContent = name + (button.getAttribute("aria-pressed") === "true" ? ": on" : ": off");
    }

    showState();
    button.addEventListener("click", function () {
      var on = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!on));
      showState();
      update();
    });
  }

  makeToggle(unlock, showColors);
  showColors();

  var practice = document.getElementById("practice");
  var bypass = document.getElementById("bypass");
  var track = document.getElementById("track");
  var play = document.getElementById("play");
  var volume = document.getElementById("volume");
  var levelSong = document.getElementById("song-level");
  var practiceSong = document.getElementById("song-practice");
  var playing = false;

  function pickSong() {
    var inPractice = practice.getAttribute("aria-pressed") === "true";
    var modOn = bypass.getAttribute("aria-pressed") === "true";
    return inPractice && !modOn ? practiceSong : levelSong;
  }

  function updateMusic() {
    var song = pickSong();
    var other = song === levelSong ? practiceSong : levelSong;
    var name = song === levelSong ? "Club Step, the level song" : "Stay Inside Me, the practice music";
    other.pause();
    play.textContent = playing ? "Pause" : "Play";
    track.textContent = (playing ? "Now playing: " : "Press play to hear: ") + name;
    if (!playing) {
      song.pause();
      return;
    }
    song.play().catch(function (error) {
      if (error.name === "AbortError") {
        return;
      }
      playing = false;
      play.textContent = "Play";
      track.textContent = "The song could not play. Check that the audio folder is next to index.html.";
    });
  }

  function setVolume() {
    levelSong.volume = volume.value / 100;
    practiceSong.volume = volume.value / 100;
  }

  play.addEventListener("click", function () {
    playing = !playing;
    updateMusic();
  });
  volume.addEventListener("input", setVolume);
  makeToggle(practice, updateMusic);
  makeToggle(bypass, updateMusic);
  setVolume();
  updateMusic();
})();
