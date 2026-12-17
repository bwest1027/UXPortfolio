(function () {
  var recentList = document.getElementById("recent");
  var savedList = document.getElementById("saved");
  var status = document.getElementById("compare-status");
  var playButton = document.getElementById("play-map");
  var resetButton = document.getElementById("reset-maps");
  var mine = "Box Fights";
  var others = ["Tycoon", "Deathrun", "Zone Wars", "Only Up", "Prop Hunt", "Racing", "The Pit", "Escape Room"];
  var spots = 6;
  var recent;
  var played;

  function draw(list, games) {
    list.textContent = "";
    for (var index = 0; index < spots; index += 1) {
      var item = document.createElement("li");
      item.textContent = games[index] || "";
      item.className = !games[index] ? "empty" : games[index] === mine ? "mine" : "";
      if (!games[index]) {
        item.setAttribute("aria-hidden", "true");
      }
      list.appendChild(item);
    }
  }

  function update() {
    draw(recentList, recent);
    draw(savedList, [mine]);
    if (played === 0) {
      status.textContent = "You love Box Fights. You just played it and saved it. Now play some other maps.";
    } else if (recent.indexOf(mine) > -1) {
      status.textContent = "Box Fights is still in both lists, but it's sliding toward the end of Recently Played.";
    } else {
      status.textContent = "Box Fights is gone from Recently Played. It's still in Favorites.";
    }
  }

  function reset() {
    recent = [mine];
    played = 0;
    update();
  }

  playButton.addEventListener("click", function () {
    var next = others[played % others.length];
    played += 1;
    recent = [next].concat(recent.filter(function (game) {
      return game !== next;
    })).slice(0, spots);
    update();
  });
  resetButton.addEventListener("click", reset);
  reset();
})();
