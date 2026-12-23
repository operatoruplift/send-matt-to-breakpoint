/* The upright film's own hits. Its sound is the reel's first three bars joined to its last ones (build/upright-sound.py),
   so it keeps the reel's beat and has its own list of loud bar entries, in seconds. Load it after lib/fx.js. */
(function () {
  "use strict";
  var H = [2.0, 6.4867, 10.6931, 14.8994, 15.7406, 20.2274, 24.7141, 28.64];   // 3 and 4 are a double hit
  FX.H = H;
  FX.END = 32.2667;
  FX.hit = function (i) { return H[i]; };
  FX.e8 = function (i, k) { return H[i] + k * FX.U; };
})();
