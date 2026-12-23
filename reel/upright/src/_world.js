        // ---------- u0 the hook: the footage owns the frame, over a dim globe behind the words ----------
        S({ gX: 300, gY: 470, gR: 560, gA: 0.24, gCell: 11, gTilt: -HK_LAT, gRot: HK_LON - 0.5, rI: 0.3, rX: 300, rY: 470, rOcc: 1, rLen: 700, rFreq: 0.7, rSoft: 2.0, glow: 0.35, vig: 0.45, dust: 0.6 }, 0);
        T({ gRot: HK_LON, gR: 600 }, 0, 2.0, "power1.inOut");
        T({ camZ: -80 }, 1.4, 0.6, "power3.in");

        // ---------- u1 the offer: the planet rises under the example post, a flare on the hit ----------
        S({ gX: 540, gY: 2560, gR: 1040, gA: 0.55, gCell: 12, gTilt: 0.1, gRot: HK_LON - 0.25, rX: 540, rY: 1560, rI: 2.4, rLen: 1100, rOcc: 1, rFreq: 0.6, rSoft: 1.7, camZ: 60, vig: 0.45, glow: 0.5, rPk: 0 }, H[0]);
        T({ rI: 0.4 }, H[0], 0.8, "expo.out");
        T({ camZ: 0 }, H[0], 1.2, "expo.out");
        T({ gY: 2500 }, H[0], 4.4, "power1.inOut");
        [3, 4, 5].forEach(function (k) { T({ rI: 0.8 }, e8(0, k) - 0.02, 0.06, "none"); T({ rI: 0.4 }, e8(0, k) + 0.05, k === 5 ? 0.4 : 0.2, "power2.out"); });

        // ---------- u2 films for brands: stage beams over the planet ----------
        S({ gX: 540, gY: 2620, gR: 1060, gA: 0.42, gCell: 12, gTilt: 0.1, gRot: face(HK_LON - 0.1, H[1]), rI: 0, rPk: 0, bI: 1.0, bAng: -0.2, dust: 1, vig: 0.55 }, H[1]);
        T({ gY: 2560 }, H[1], 8.4, "power1.inOut");
        [0, 2, 4, 6, 8, 10, 12].forEach(function (k, i) { T({ bAng: i % 2 ? -0.2 : 0.2 }, e8(1, k) - 0.05, 0.42, "power3.inOut"); });
        T({ bI: 0.6 }, e8(1, 7), 1.0, "power2.inOut");

        // ---------- u3 the jersey: lower beams, the same planet ----------
        S({ bI: 0.6, bAng: 0.16, dust: 0.8, vig: 0.55 }, H[2]);
        T({ bAng: -0.16, bI: 0.4 }, H[2], 4.2, "power1.inOut");

        // ---------- u4 packages: over the planet's horizon, a flare per price ----------
        S({ bI: 0, gX: 540, gY: 2560, gR: 1180, gA: 0.6, gCell: 12, gTilt: 0.1, gRot: face(HK_LON, H[3]), rX: 540, rY: 1500, rI: 2.0, rLen: 900, rOcc: 1, rFreq: 1.0, rSoft: 1.9, rPk: 0, vig: 0.5, dust: 0.7, glow: 0.55 }, H[3]);
        T({ rI: 0.6 }, H[3], 0.7, "expo.out");
        T({ gY: 2480, gRot: "+=0.3" }, H[3], 5.3, "power1.inOut");
        S({ rPk: 0.7, rI: 2.0 }, H[4]);
        T({ rI: 0.5 }, H[4], 0.9, "expo.out");

        // ---------- u5 approval: Asia, low on the right ----------
        S({ gX: 760, gY: 1330, gR: 620, gA: 0.3, gCell: 11, gTilt: -0.3, gRot: face(HK_LON - 0.15, H[5]), rX: 760, rY: 1330, rI: 1.2, rLen: 900, rOcc: 1, rFreq: 0.7, rSoft: 1.8, rPk: 0, vig: 0.5 }, H[5]);
        T({ rI: 0.4 }, H[5], 0.8, "expo.out");
        T({ gR: 670 }, H[5], 4.4, "power1.inOut");

        // ---------- u6 end card: the planet again, turning to Asia under the card ----------
        S({ gX: 540, gY: 2440, gR: 940, gA: 0.55, gCell: 12, gTilt: 0.2, gRot: face(HK_LON - 1.1, H[6]), rX: 540, rY: 1480, rI: 2.6, rLen: 1200, rOcc: 1, rFreq: 0.7, rSoft: 1.5, rPk: 0, vig: 0.45, camZ: 120, glow: 0.6, dust: 0.8 }, H[6]);
        T({ rI: 0.6 }, H[6], 1.2, "expo.out");
        T({ camZ: 0 }, H[6], 1.5, "expo.out");
        T({ gY: 2400 }, H[6], 7.5, "power1.out");
        T({ gRot: face(HK_LON - 0.35, H[6]) }, H[6], 1.6, "expo.out");
        T({ rI: 1.5 }, H[7] - 0.02, 0.05, "none");
        T({ rI: 0.55 }, H[7] + 0.04, 0.9, "expo.out");

