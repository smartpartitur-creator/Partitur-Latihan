(function () {
  var s = window.SONG;
  var $ = function (id) { return document.getElementById(id); };
  var audio = $("audio"), pilih = $("pilih"), img = $("gambar");

  document.title = s.title + (s.subtitle ? " " + s.subtitle : "");
  $("judul").textContent = s.title;
  $("sub").textContent = s.subtitle || "";
  img.src = s.image;
  img.alt = "Partitur " + s.title;
  $("tautan").href = s.image;

  s.audios.forEach(function (a, i) {
    var o = document.createElement("option");
    o.value = i;
    o.textContent = a.label;
    pilih.appendChild(o);
  });
  pilih.hidden = s.audios.length < 2;
  audio.src = s.audios[0].src;

  // Ganti audio tanpa kehilangan posisi: lanjut dari detik yang sama,
  // dan otomatis diputar kalau sebelumnya sedang diputar.
  pilih.addEventListener("change", function () {
    var t = audio.currentTime, sedangMain = !audio.paused;
    audio.src = s.audios[pilih.value].src;
    audio.addEventListener("loadedmetadata", function () {
      audio.currentTime = t;
      if (sedangMain) audio.play().catch(function () {});
    }, { once: true });
  });
})();
