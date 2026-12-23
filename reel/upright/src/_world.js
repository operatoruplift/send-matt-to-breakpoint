        // ---------- u0 cold open: the reel's, on a tall page. The globe locks onto Hong Kong on the song's first hit and the camera dives on the second ----------
        const LOCK = 0.877, DIVE = 1.713;
        S({ gX: 540, gY: 1000, gR: 372, gA: 0.95, rI: 0.3, rX: 540, rY: 1000, rOcc: 1, rLen: 480, gCell: 11, gTilt: -0.12, gRot: -1.35, glow: 0.35 }, 0);   // lit from the first frame
        T({ gRot: HK_LON, gTilt: -HK_LAT }, 0, LOCK + 0.06, "power2.inOut");
        T({ gR: 408 }, 0, LOCK, "power1.in");
        T({ gR: 456 }, LOCK, 0.4, "expo.out");
        T({ gR: 470 }, LOCK + 0.4, DIVE - LOCK - 0.4, "none");
        T({ pin: 1 }, LOCK - 0.03, 0.08, "power2.out");
        [0, 0.28, 0.56].forEach(function (d) { tl.fromTo(P, { pinP: 0 }, { pinP: 1, duration: d > 0.5 ? 0.26 : 0.42, ease: "power2.out", immediateRender: false }, LOCK + d); });
        T({ rI: 1.7 }, LOCK - 0.02, 0.05, "none");
        T({ rI: 0.55 }, LOCK + 0.04, 0.5, "power2.out");
        T({ rI: 1.9, rLen: 760 }, DIVE, 0.28, "power2.in");
        T({ rSpin: 0.4 }, 0, 2.0, "none");
        T({ gR: 1500, gA: 0.2, pin: 0 }, DIVE, H[0] - DIVE, "power3.in");
        T({ camZ: -80 }, DIVE - 0.2, 0.48, "power3.in");

        // ---------- u1 the title between two screens: a flare on every drum. Then, under the show floor, a dim globe behind the words ----------
        S({ gX: 540, gY: 968, gR: 560, gA: 0.3, gCell: 11, gTilt: -0.3, gRot: HK_LON - 0.25, rX: 540, rY: 968, rI: 2.4, rLen: 1100, rOcc: 1, rFreq: 0.6, rSoft: 1.7, camZ: 0, vig: 0.4, glow: 0.5, rPk: 0, pin: 0 }, H[0]);
        T({ rI: 0.4 }, H[0], 0.5, "expo.out");
        [2, 4].forEach(function (k) { T({ rI: 1.0 }, e8(0, k) - 0.02, 0.05, "none"); T({ rI: 0.4 }, e8(0, k) + 0.04, 0.35, "power2.out"); });
        S({ gX: 300, gY: 470, gR: 560, gA: 0.24, gCell: 11, gTilt: -HK_LAT, gRot: face(HK_LON - 0.35, e8(0, 8)), rI: 1.1, rX: 300, rY: 470, rOcc: 1, rLen: 700, rFreq: 0.7, rSoft: 2.0, glow: 0.35, vig: 0.45, dust: 0.6 }, e8(0, 8));
        T({ rI: 0.3 }, e8(0, 8), 0.5, "expo.out");
        T({ gRot: "+=0.35", gR: 600 }, e8(0, 8), 1.9, "power1.out");

        // ---------- u2 the offer: the planet rises under the example post, a flare on every drum ----------
        S({ gX: 540, gY: 2560, gR: 1040, gA: 0.55, gCell: 12, gTilt: 0.1, gRot: face(HK_LON - 0.25, H[1]), rX: 540, rY: 1560, rI: 2.0, rLen: 1100, rOcc: 1, rFreq: 0.6, rSoft: 1.7, camZ: 60, vig: 0.45, glow: 0.5, rPk: 0 }, H[1]);
        T({ rI: 0.4 }, H[1], 0.24, "expo.out");
        T({ camZ: 0 }, H[1], 1.2, "expo.out");
        T({ gY: 2500 }, H[1], 4.1, "power1.inOut");
        [1, 3, 5, 9, 13].forEach(function (k) { T({ rI: 0.85 }, e8(1, k) - 0.02, 0.05, "none"); T({ rI: 0.4 }, e8(1, k) + 0.04, 0.35, "power2.out"); });

        // ---------- u3 films for brands: stage beams over the planet, swinging on the drums ----------
        S({ gX: 540, gY: 2620, gR: 1060, gA: 0.42, gCell: 12, gTilt: 0.1, gRot: face(HK_LON - 0.1, H[2]), rI: 0, rPk: 0, bI: 1.0, bAng: -0.2, dust: 1, vig: 0.55 }, H[2]);
        T({ gY: 2560 }, H[2], 9.4, "power1.inOut");
        [0, 2, 4, 6, 10, 14].forEach(function (k, i) { T({ bAng: i % 2 ? -0.2 : 0.2 }, e8(2, k) - 0.05, 0.42, "power3.inOut"); });
        T({ bI: 0.6 }, e8(2, 6), 1.0, "power2.inOut");

        // ---------- u4 the jersey: lower beams, the same planet ----------
        S({ bI: 0.6, bAng: 0.16, dust: 0.8, vig: 0.55 }, H[3]);
        T({ bAng: -0.16, bI: 0.4 }, H[3], 4.4, "power1.inOut");

        // ---------- u5 packages: over the planet's horizon, a flare per price ----------
        S({ bI: 0, gX: 540, gY: 2560, gR: 1180, gA: 0.6, gCell: 12, gTilt: 0.1, gRot: face(HK_LON, H[4]), rX: 540, rY: 1500, rI: 2.0, rLen: 900, rOcc: 1, rFreq: 1.0, rSoft: 1.9, rPk: 0, vig: 0.5, dust: 0.7, glow: 0.55 }, H[4]);
        T({ rI: 0.6 }, H[4], 0.7, "expo.out");
        T({ gY: 2480, gRot: "+=0.3" }, H[4], 5.0, "power1.inOut");
        S({ rPk: 0.7, rI: 2.0 }, e8(4, 4));
        T({ rI: 0.5 }, e8(4, 4), 0.9, "expo.out");

        // ---------- u6 approval: Asia, low on the right ----------
        S({ gX: 760, gY: 1330, gR: 620, gA: 0.3, gCell: 11, gTilt: -0.3, gRot: face(HK_LON - 0.15, H[5]), rX: 760, rY: 1330, rI: 1.2, rLen: 900, rOcc: 1, rFreq: 0.7, rSoft: 1.8, rPk: 0, vig: 0.5 }, H[5]);
        T({ rI: 0.4 }, H[5], 0.8, "expo.out");
        T({ gR: 670 }, H[5], 3.8, "power1.inOut");

        // ---------- u7 end card: the planet again, turning to Asia under the card ----------
        S({ gX: 540, gY: 2440, gR: 940, gA: 0.55, gCell: 12, gTilt: 0.2, gRot: face(HK_LON - 1.1, H[6]), rX: 540, rY: 1480, rI: 2.6, rLen: 1200, rOcc: 1, rFreq: 0.7, rSoft: 1.5, rPk: 0, vig: 0.45, camZ: 120, glow: 0.6, dust: 0.8 }, H[6]);
        T({ rI: 0.6 }, H[6], 1.2, "expo.out");
        T({ camZ: 0 }, H[6], 1.5, "expo.out");
        T({ gY: 2400 }, H[6], 6.4, "power1.out");
        T({ gRot: face(HK_LON - 0.35, H[6]) }, H[6], 1.6, "expo.out");
        T({ rI: 1.3 }, H[7] - 0.02, 0.05, "none");
        T({ rI: 0.6 }, H[7] + 0.04, 0.6, "expo.out");
        T({ rI: 1.5 }, H[8] - 0.02, 0.05, "none");
        T({ rI: 0.55 }, H[8] + 0.04, 0.9, "expo.out");

