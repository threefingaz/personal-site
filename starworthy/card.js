// The memory card of the workflow as a 3D object: under the mouse it turns after the pointer and its
// foil sticker shimmers. At rest it is posed exactly like the still image it replaces. Built only where
// there is a real pointer and motion is welcome; everywhere else the still image stays.
// It also needs container units for its size, and its layers do not survive forced colors.
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference) and (forced-colors: none)").matches && CSS.supports("width", "1cqw")) {
    const card = document.querySelector(".step-card .card");
    const still = card.querySelector("img");
    const outline = "M236 6 H640 C672 6 690 20 708 38 L988 318 C1006 336 1018 354 1018 386 V424 Q1018 431 1011 431 H1000 Q993 431 993 438 V484 Q993 491 1000 491 H1011 Q1018 491 1018 498 V788 C1018 926 926 1018 788 1018 H236 C98 1018 6 926 6 788 V564 Q6 557 13 557 H27 Q34 557 34 550 V354 Q34 347 27 347 H13 Q6 347 6 340 V236 C6 98 98 6 236 6 Z";
    const groove = "M286.5 913 H737.5 A25.5 25.5 0 0 1 737.5 964 H286.5 A25.5 25.5 0 0 1 286.5 913 Z";
    const cutOutline = `${outline} ${groove}`;

    // Plastic grain: a tiling random height map, lit from one direction.
    const grit = (dx, dy) => {
        const S = 384, at = (a, x, y) => a[((y + S) % S) * S + ((x + S) % S)];
        const raw = Float32Array.from({ length: S * S }, Math.random), h = new Float32Array(S * S);
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
            let sum = 0;
            for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) sum += at(raw, x + u, y + v);
            h[y * S + x] = sum / 9;
        }
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = S;
        const g = canvas.getContext("2d"), img = g.createImageData(S, S);
        for (let i = 0; i < S * S; i++) {
            const x = i % S, y = (i / S) | 0, slope = at(h, x + dx, y + dy) - at(h, x - dx, y - dy);
            img.data.fill(slope > 0 ? 255 : 0, i * 4, i * 4 + 3);
            img.data[i * 4 + 3] = Math.min(255, Math.abs(slope) ** 1.4 * (slope > 0 ? 330 : 480));
        }
        g.putImageData(img, 0, 0);
        return canvas.toDataURL();
    };
    const gritA = grit(1, 1), gritB = grit(-1, 1);

    // The body: the outline repeated through the thickness. The stroke width rounds the edges,
    // the darker step in the middle is the moulding seam.
    const N = 22;
    let body = "";
    for (let i = 0; i < N; i++) {
        const z = i / (N - 1), edge = Math.min(z, 1 - z) / 0.14;
        const bevel = edge >= 1 ? 12 : 12 * Math.sqrt(1 - (1 - edge) ** 2);
        const cut = z > 0.85, lit = Math.abs(z - 0.5) < 0.03 ? 0.7 : 1;
        const grey = (v) => `rgb(${Array(3).fill(Math.round(v * lit))})`;
        const shape = cut ? cutOutline : outline;
        body += `<svg class="card-slice" style="--z:${z * 0.995}" viewBox="0 0 1024 1024">
            <linearGradient id="card-g${i}" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="760" y2="1024"><stop offset="0" stop-color="${grey(46)}"/><stop offset=".45" stop-color="${grey(33)}"/><stop offset="1" stop-color="${grey(22)}"/></linearGradient>
            <path d="${shape}" fill-rule="evenodd" fill="url(#card-g${i})" stroke="url(#card-g${i})" stroke-width="${bevel}" stroke-linejoin="round"/>
            ${cut ? `<path d="${groove}" fill="none" stroke="url(#card-wall)" stroke-width="${bevel}"/>` : ""}</svg>`;
    }
    for (let i = 0; i < 8; i++) {
        body += `<div class="card-switch" style="--z:${0.22 + (i / 7) * 0.5};background:${i === 7 ? "linear-gradient(100deg,#d2d2d4,#97979b)" : "#77777b"}"></div>`;
    }

    const built = document.createElement("div");
    built.className = "card-live";
    built.setAttribute("aria-hidden", "true");
    built.innerHTML = `
        <svg width="0" height="0" style="position:absolute"><defs>
            <linearGradient id="card-wall" gradientUnits="userSpaceOnUse" x1="0" y1="913" x2="0" y2="964"><stop offset="0" stop-color="#0b0b0b"/><stop offset=".55" stop-color="#191919"/><stop offset="1" stop-color="#252525"/></linearGradient>
            <clipPath id="card-clip" clipPathUnits="objectBoundingBox"><path d="${cutOutline}" clip-rule="evenodd" transform="scale(0.0009765625)"/></clipPath>
        </defs></svg>
        <div class="card-body">${body}
            <div class="card-floor"><div class="card-grit a"></div></div>
            <div class="card-face">
                <div class="card-plain"></div>
                <div class="card-plastic"></div>
                <svg class="card-chamfer" viewBox="0 0 1024 1024">
                    <linearGradient id="card-chamfer-light" gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="640" y2="1024"><stop offset="0" stop-color="#fff" stop-opacity=".11"/><stop offset=".45" stop-color="#fff" stop-opacity=".04"/><stop offset=".6" stop-opacity=".12"/><stop offset="1" stop-opacity=".38"/></linearGradient>
                    <path d="${outline}" fill="none" stroke="url(#card-chamfer-light)" stroke-width="30"/></svg>
                <div class="card-grit a"></div><div class="card-grit b"></div>
                <div class="card-dish"></div><div class="card-well"></div>
                <div class="card-sticker">
                    <div class="card-art card-base"></div><div class="card-art card-foil"></div>
                    <div class="card-sheen"></div>
                    <div class="card-art card-stars mid"></div><div class="card-art card-stars"></div>
                    <div class="card-glare"></div>
                </div>
            </div>
        </div>`;
    built.querySelectorAll(".card-grit").forEach((el) => (el.style.backgroundImage = `url(${el.classList.contains("a") ? gritA : gritB})`));
    const turning = built.querySelector(".card-body");
    const pose = (x, y) => {
        turning.style.setProperty("--mx", x.toFixed(4));
        turning.style.setProperty("--my", y.toFixed(4));
    };
    const rest = [0.45, -0.3]; // the pose of the still image
    let now = [...rest], pointer = null, running = 0;

    // Runs until the card has reached the pointer, or is back at rest once the pointer has left.
    const frame = () => {
        const target = pointer ?? rest;
        now = now.map((v, i) => v + (target[i] - v) * 0.09);
        const settled = now.every((v, i) => Math.abs(v - target[i]) < 0.001);
        if (settled) now = [...target];
        pose(...now);
        running = settled ? 0 : requestAnimationFrame(frame);
    };
    card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || !("ready" in card.dataset)) return;
        const r = built.getBoundingClientRect(), part = (v, size) => Math.max(-1, Math.min(1, (v / size) * 2 - 1));
        pointer = [part(e.clientX - r.left, r.width), part(e.clientY - r.top, r.height)];
        running ||= requestAnimationFrame(frame);
    });
    card.addEventListener("pointerleave", () => {
        pointer = null;
        running ||= requestAnimationFrame(frame);
    });

    // Swap the still image for the live card once its images are here, so nothing pops in late.
    // They go into the CSS as data: a mask would otherwise download its image a second time.
    const load = async (name) => {
        const response = await fetch(`/starworthy/img/card/${name}.webp`);
        if (!response.ok) throw new Error(name);
        const blob = await response.blob();
        const url = await new Promise((done, fail) => {
            const reader = new FileReader();
            reader.onload = () => done(reader.result);
            reader.onerror = fail;
            reader.readAsDataURL(blob);
        });
        built.style.setProperty(`--${name}`, `url(${url})`);
    };
    Promise.all([...["pattern", "stars-front", "stars-mid"].map(load), Object.assign(new Image(), { src: "/starworthy/img/card/card.webp" }).decode(), still.decode()]).then(() => {
        pose(...rest);
        built.style.opacity = 0;
        card.append(built);
        setTimeout(() => {
            built.style.opacity = "";
            still.style.opacity = 0; // stays for its size and its alt text
            card.dataset.ready = "";
        }, 300); // time to decode and paint once
    }, () => {}); // on failure the still image stays
}
