/* The upright film's own hits. Its sound is the reel's opening joined to the reel's bar 15 on, where the song comes back to
   bar 3 (build/upright-sound.py), so it keeps the reel's beat and has its own list of loud bar entries, in seconds:
   0, 15, 30, 48, 64, 82, 96, 111, 114 eighths after 2.0. Load it after lib/fx.js. */
(function () {
  "use strict";
  var H = [2.0, 6.2056, 10.4112, 15.4579, 19.9439, 24.9907, 28.9159, 33.1215, 33.9626];   // 7 and 8 are a double hit
  FX.H = H;
  FX.END = 35.4;
  FX.hit = function (i) { return H[i]; };
  FX.e8 = function (i, k) { return H[i] + k * FX.U; };
})();
