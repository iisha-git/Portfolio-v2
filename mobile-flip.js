/* Phone only: tap a polaroid to flip it over and read the story behind the project. */
(function () {
    if (!window.matchMedia('(max-width: 768px)').matches) return;
    var backs = {
        krishi: {
            kicker: 'the problem',
            title: 'Yield, field by field',
            body: 'Farm-level yield estimation and insurance settlement for PMFBY. Field boundaries on a map, a yield view and an analytics screen. A working prototype on demo data.',
            tag: 'SIH 2025 Grand Finale winners'
        },
        nyay: {
            kicker: 'how it works',
            title: 'Drop in a case file, meet its twins',
            body: 'Upload case PDFs and it finds similar past cases with their legal sections, evidence gaps and recorded outcomes. Decision support, not an AI judge.',
            tag: 'FastAPI + FAISS + MiniLM'
        },
        bio: {
            kicker: 'the idea',
            title: 'Will these two sprays get along?',
            body: 'Scan two product labels and it checks for documented mixing conflicts, with the source cited. Not enough evidence? It says so.',
            tag: 'Runner-up, AI competition by ACES'
        }
    };
    function build() {
        var cards = document.querySelectorAll('.proj-card');
        if (!cards.length) return;
        cards.forEach(function (card, i) {
            var d = backs[card.getAttribute('data-proj')];
            if (!d || card.querySelector('.proj-back')) return;
            var b = document.createElement('div');
            b.className = 'proj-back';
            b.innerHTML = '<span class="pb-kicker"></span><h4 class="pb-title"></h4><p class="pb-body"></p><span class="pb-tag"></span><span class="pb-hint">tap to flip back</span>';
            b.querySelector('.pb-kicker').textContent = d.kicker;
            b.querySelector('.pb-title').textContent = d.title;
            b.querySelector('.pb-body').textContent = d.body;
            b.querySelector('.pb-tag').textContent = d.tag;
            card.appendChild(b);
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            function flip() {
                var on = card.classList.toggle('flipped');
                cards.forEach(function (c) { if (c !== card) c.classList.remove('flipped'); });
                document.documentElement.classList.add('flip-used');
                card.setAttribute('aria-pressed', on ? 'true' : 'false');
            }
            card.addEventListener('click', flip);
            card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
        });
        var first = cards[0];
        if (first && !first.querySelector('.proj-hint')) {
            var h = document.createElement('span');
            h.className = 'proj-hint';
            h.textContent = 'tap me!';
            first.appendChild(h);
        }
    }
    function tweakRibbon() {
        var cap = document.querySelector('.ribbon-cap');
        if (cap) cap.textContent = 'Runner-up, AI competition by ACES';
    }
    function ballHint() {
        var ball = document.getElementById('interactivePaperBall');
        if (!ball) return;
        var hint = document.createElement('div');
        hint.className = 'ball-hint';
        hint.innerHTML = '<span>tap the paper!</span><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M4 4 C 24 2, 44 12, 52 32" fill="none" stroke="#b39df5" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 5"/><path d="M42 28 L53 35 L56 22" fill="none" stroke="#b39df5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        document.body.appendChild(hint);
        var used = false;
        ball.addEventListener('click', function () { used = true; });
        (function loop() {
            var view = document.querySelector('.projects-view.projects-active');
            var hero = document.querySelector('.hero');
            var on = !used && !document.querySelector('.proj-card.flipped') && view && ball.classList.contains('perched') && hero && !hero.classList.contains('sheet-open') && !hero.classList.contains('phone-cinema-active');
            if (on) {
                var r = ball.getBoundingClientRect();
                if (r.width > 0 && r.top > 0 && r.top < window.innerHeight - 40) {
                    hint.style.left = Math.max(8, r.left - 118) + 'px';
                    hint.style.top = (r.top - 46) + 'px';
                    hint.classList.add('show');
                } else hint.classList.remove('show');
            } else hint.classList.remove('show');
            requestAnimationFrame(loop);
        })();
    }
    function aboutPhone() {
        var hero = document.querySelector('.hero');
        if (!hero || document.querySelector('.about-phone')) return;
        var order = [5, 4, 3, 2, 1], wrap = document.createElement('div');
        var kinds = ['paper', 'sticky', 'ticket', 'polaroid', 'finale'];
        wrap.className = 'about-phone';
        wrap.setAttribute('aria-hidden', 'true');
        var title = document.createElement('h3');
        title.className = 'ap-title';
        title.textContent = 'the story so far';
        var stage = document.createElement('div');
        stage.className = 'ap-stage';
        var NS = 'http://www.w3.org/2000/svg';
        order.forEach(function (n, i) {
            var src = document.querySelector('.stamp-' + n + ' .stamp-content');
            if (!src) return;
            var card = document.createElement('div'), h = document.createElement('h4'), p = document.createElement('p');
            card.className = 'ap-card ap-' + kinds[i] + ' ' + (i % 2 ? 'ap-r' : 'ap-l');
            h.className = 'ap-h'; p.className = 'ap-p';
            h.textContent = (src.querySelector('h4') || {}).textContent || '';
            var t = ((src.querySelector('p') || {}).textContent || '').replace(/\s+/g, ' ').trim();
            t.split(/(AIR 1342|NIFT)/).forEach(function (seg) {
                if (seg === 'AIR 1342' || seg === 'NIFT') { var b = document.createElement('b'); b.textContent = seg; p.appendChild(b); }
                else p.appendChild(document.createTextNode(seg));
            });
            card.style.setProperty('--d', (0.25 + i * 0.55) + 's');
            card.appendChild(h); card.appendChild(p); stage.appendChild(card);
        });
        wrap.appendChild(title); wrap.appendChild(stage);
        hero.appendChild(wrap);
        // hand-drawn arrows between the scraps, so the eye follows the story down the page
        var arrows = stage.querySelectorAll('.ap-card');
        for (var k = 0; k < arrows.length - 1; k++) {
            var ar = document.createElement('span');
            ar.className = 'ap-arrow ' + (k % 2 ? 'ap-arrow-l' : 'ap-arrow-r');
            ar.style.setProperty('--d', (0.25 + k * 0.55 + 0.35) + 's');
            ar.innerHTML = '<svg viewBox="0 0 70 50"><path d="M4 6 C 40 2, 62 16, 52 40" fill="none" stroke="#f0e8ff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 6"/><path d="M44 34 L52 44 L62 34" fill="none" stroke="#f0e8ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            arrows[k].after(ar);
        }
        window.addEventListener('scroll', function () {
            var s = hero.clientHeight || window.innerHeight, y = window.scrollY;
            var o = 1 - Math.max(0, Math.min(1, (y - s * 2.45) / (s * .7)));
            wrap.style.setProperty('--ap-o', o.toFixed(3));
        }, { passive: true });
    }
    function projectsDesk() {
        var cards = document.querySelectorAll('.proj-card');
        if (!cards.length) return;
        var stage = cards[0].parentElement;
        if (!stage || stage.querySelector('.pj-deco')) return;
        var NS = 'http://www.w3.org/2000/svg';
        var deco = document.createElement('div');
        deco.className = 'pj-deco';
        deco.setAttribute('aria-hidden', 'true');
        var svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'pj-string');
        var p1 = document.createElementNS(NS, 'path'), p2 = document.createElementNS(NS, 'path');
        svg.appendChild(p1); svg.appendChild(p2);
        deco.appendChild(svg);
        var bits = [
            ['pj-star', 'sparkle', '78%', '13%', '26px', '12deg'],
            ['pj-star s2', 'sparkle', '8%', '41%', '20px', '-10deg'],
            ['pj-star s3', 'sparkle', '86%', '63%', '22px', '8deg'],
            ['pj-squig', 'squiggle', '6%', '56%', '74px', '-8deg'],
            ['pj-squig q2', 'squiggle', '58%', '9%', '66px', '6deg'],
            ['pj-heart', 'heart', '72%', '86%', '24px', '-12deg'],
            ['pj-loop', 'loop', '70%', '29%', '58px', '14deg']
        ];
        var shapes = {
            sparkle: '<svg viewBox="0 0 40 40"><path d="M20 2 C21 14 26 19 38 20 C26 21 21 26 20 38 C19 26 14 21 2 20 C14 19 19 14 20 2Z" fill="#b39df5"/></svg>',
            squiggle: '<svg viewBox="0 0 80 24"><path d="M3 14 C10 2 16 2 20 12 S30 22 36 12 S48 2 54 12 S66 22 77 8" fill="none" stroke="#b39df5" stroke-width="3" stroke-linecap="round"/></svg>',
            heart: '<svg viewBox="0 0 40 40"><path d="M20 35 C4 24 4 10 13 8 C17 7 20 10 20 13 C20 10 23 7 27 8 C36 10 36 24 20 35Z" fill="none" stroke="#f0e8ff" stroke-width="3" stroke-linejoin="round"/></svg>',
            loop: '<svg viewBox="0 0 60 60"><path d="M6 50 C 8 20 30 8 40 20 C 50 34 28 44 24 30 C 22 20 40 6 56 10" fill="none" stroke="#f0e8ff" stroke-width="2.4" stroke-dasharray="5 6" stroke-linecap="round"/><path d="M46 4 L57 10 L48 19" fill="none" stroke="#f0e8ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        };
        bits.forEach(function (b) {
            var e = document.createElement('span');
            e.className = 'pj-bit ' + b[0];
            e.innerHTML = shapes[b[1]];
            e.style.left = b[2]; e.style.top = b[3]; e.style.width = b[4]; e.style.setProperty('--br', b[5]);
            deco.appendChild(e);
        });
        stage.insertBefore(deco, stage.firstChild);
        var pins = [];
        cards.forEach(function (c) {
            var pin = document.createElement('i');
            pin.className = 'pj-pin';
            c.appendChild(pin); pins.push(pin);
        });
        function pt(i) { var c = cards[i]; return [c.offsetLeft + c.offsetWidth / 2, c.offsetTop + 2]; }
        function draw() {
            var s = { width: deco.offsetWidth, height: deco.offsetHeight };
            if (s.width && pins.length > 2) {
                svg.setAttribute('viewBox', '0 0 ' + s.width + ' ' + s.height);
                var a = pt(0), b = pt(1), c = pt(2);
                function bow(m, n, cx) { return 'M' + m[0] + ' ' + m[1] + ' C' + cx + ' ' + (m[1] + 40) + ' ' + cx + ' ' + (n[1] - 40) + ' ' + n[0] + ' ' + n[1]; }
                p1.setAttribute('d', bow(a, b, s.width * 1.02)); p2.setAttribute('d', bow(b, c, -s.width * .04));
            }
            requestAnimationFrame(draw);
        }
        requestAnimationFrame(draw);
        // tilt the polaroids a little with the finger / pointer, like they are hanging on pins
        var view = document.querySelector('.projects-view');
        function tilt(x, y) {
            var nx = (x / window.innerWidth - .5), ny = (y / window.innerHeight - .5);
            cards.forEach(function (c, i) { c.style.setProperty('--tx', (nx * (i % 2 ? -10 : 10)).toFixed(1) + 'px'); c.style.setProperty('--ty', (ny * 6).toFixed(1) + 'px'); });
        }
        window.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) tilt(t.clientX, t.clientY); }, { passive: true });
        window.addEventListener('pointermove', function (e) { tilt(e.clientX, e.clientY); }, { passive: true });
    }
    function caterpillar() {
        if (document.querySelector('.cat-lane')) return;
        var N = 9, SP = 12, D = 30, T = 4200, SEGW = 17, HEADW = 20;
        var lane = document.createElement('div');
        lane.className = 'cat-lane';
        lane.setAttribute('aria-hidden', 'true');
        var body = document.createElement('div'); body.className = 'cat-body';
        var segs = [], i, s;
        for (i = 0; i < N; i++) {
            s = document.createElement('span'); s.className = 'cat-seg';
            s.innerHTML = '<i class="cat-leg"></i><i class="cat-leg b"></i>';
            body.appendChild(s); segs.push(s);
        }
        var head = document.createElement('span'); head.className = 'cat-head';
        head.innerHTML = '<svg viewBox="0 0 30 26"><path d="M17 8 C16 3 19 0.8 23 0.8" fill="none" stroke="#4b2f93" stroke-width="1.1" stroke-linecap="round"/><path d="M22 10 C23 5 26 3.4 29 4" fill="none" stroke="#4b2f93" stroke-width="1.1" stroke-linecap="round"/><path d="M4 22 C2 14 7 7 16 6.5 C24 6.2 29 11 28.5 17.5 C28 22 25 24.5 19 24.5 L9 24.5 C6.5 24.5 4.6 23.7 4 22 Z" fill="#6c4cc9"/><path d="M8 11 C11 8 17 7.5 22 9" fill="none" stroke="#a48be8" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><circle cx="24" cy="15" r="1.2" fill="#20103f"/></svg>';
        body.appendChild(head);
        lane.appendChild(body);
        document.body.appendChild(lane);
        function check() { lane.classList.toggle('show', window.scrollY > 24); }
        window.addEventListener('scroll', check, { passive: true });
        check();

        var LEXT = (N - 1) * SP, R2D = 180 / Math.PI;
        var AMP = 21, GC = 4.6, GS = 1.55, G = [];
        for (i = 0; i < N; i++) G[i] = Math.exp(-((i - GC) * (i - GC)) / (2 * GS * GS));
        // Only a narrow bell in the middle lifts; the tail and head segments stay flat on the ground.
        function lifts(h) { var o = [], k; for (k = 0; k < N; k++) o[k] = h * AMP * G[k]; return o; }
        function spanOf(L) { var s = 0, k, d; for (k = 0; k < N - 1; k++) { d = L[k + 1] - L[k]; s += Math.sqrt(Math.max(1, SP * SP - d * d)); } return s; }
        var STR = (N - 1) * SP - spanOf(lifts(1));
                D = STR; T = 3800;
        var dir = -1, tb, hb, t0 = performance.now(), sd = D, mode = 'walk', te = 0;
        function wallX(d) { var W = window.innerWidth; return d < 0 ? 24 : W - 24; }
        function reset() { dir = -1; hb = window.innerWidth - 70; tb = hb + LEXT; sd = Math.min(D, Math.abs(hb - wallX(dir))); t0 = performance.now(); mode = 'walk'; }
        reset();
        function ease(x) { return x * x * (3 - 2 * x); }
        function place(el, w, h, cx, up, rot, sx, sy) {
            el.style.transform = 'translate(' + (cx - w / 2).toFixed(1) + 'px,' + (-(up - h / 2)).toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg) scale(' + sx + ',' + sy.toFixed(2) + ')';
        }
        // One gait cycle: the tail catches up while the middle humps up into a narrow rounded arch (head and tail stay flat on the ground),
        // then the head reaches forward while the body stretches flat (tail stays planted). Segment spacing stays constant along the arc.
        function geom(h, sdv) {
            var L = lifts(h), hz = [], S = 0, k, d;
            for (k = 0; k < N - 1; k++) { d = L[k + 1] - L[k]; hz[k] = Math.sqrt(Math.max(1, SP * SP - d * d)); S += hz[k]; }
            var shortening = sdv * (LEXT - S) / STR, f = (LEXT - shortening) / S;
            return { L: L, hz: hz, f: f };
        }
        function renderWalk(p) {
            var h, e, tailLift = 0, headLift = 0, xs = [], k, g, anchorTail = p >= .5;
            if (p < .35) { e = ease(p / .35); h = e; tailLift = Math.sin(Math.PI * e) * 3; }
            else if (p < .5) h = 1;
            else if (p < .85) { e = ease((p - .5) / .35); h = 1 - e; headLift = Math.sin(Math.PI * e) * 3; }
            else h = 0;
            g = geom(h, sd);
            if (!anchorTail) { xs[N - 1] = hb; for (k = N - 2; k >= 0; k--) xs[k] = xs[k + 1] - dir * g.hz[k] * g.f; }
            else { xs[0] = tb + dir * sd; for (k = 0; k < N - 1; k++) xs[k + 1] = xs[k] + dir * g.hz[k] * g.f; }
            var ls = g.L.slice(); ls[0] += tailLift;
            for (k = 0; k < N; k++) {
                var a = Math.max(k - 1, 0), b = Math.min(k + 1, N - 1);
                var dx = (xs[b] - xs[a]) * dir, du = ls[b] - ls[a];
                place(segs[k], SEGW, 15, xs[k], 7.5 + ls[k], -dir * Math.atan2(du, dx) * R2D, 1, 1);
            }
            place(head, HEADW, 17, xs[N - 1] + dir * 13, 8.5 + headLift, 0, dir > 0 ? 1 : -1, 1);
        }
        // ---- edge event: climb the edge, lose grip, flop and tumble as a chain, bounce, settle, roll upright ----
        var E1 = 1800, E2 = 500, PH = 2400, E5 = 1500, GRAV = 520;
        var P = [], V = [], DIST = [], phys = null, heap = null, simT = 0;
        function hinge(theta, Wx) {
            var c = theta / 90, G = LEXT * (1 - .5 * Math.min(1, c)), Lr = LEXT / 2 + 13;
            var px = Wx - dir * Math.min(1, c) * 20, tailX = px - dir * G, kk = c * 2.1 / Lr, pts = [];
            for (var k = 0; k <= N; k++) {
                var s = k < N ? k * SP : LEXT + 13, base = k < N ? 7.5 : 8.5;
                if (s <= G) pts.push({ x: tailX + dir * s, up: base });
                else {
                    var u = s - G;
                    if (kk < 1e-4) pts.push({ x: px + dir * u, up: base });
                    else pts.push({ x: px + dir * Math.sin(kk * u) / kk, up: base + (1 - Math.cos(kk * u)) / kk });
                }
            }
            return pts;
        }
        function draw(pts, roll, hop) {
            for (var k = 0; k <= N; k++) {
                var a = pts[Math.max(k - 1, 0)], b = pts[Math.min(k + 1, N)];
                var th = Math.atan2(b.up - a.up, (b.x - a.x) * dir) * R2D, rot = -dir * th;
                if (k < N) place(segs[k], SEGW, 15, pts[k].x, pts[k].up + hop, rot, 1, roll);
                else place(head, HEADW, 17, pts[k].x, pts[k].up + hop, rot, dir > 0 ? 1 : -1, roll);
            }
        }
        function initPhys(Wx) {
            P = hinge(90, Wx); V = []; DIST = [];
            for (var k = 0; k <= N; k++) {
                P[k] = { x: P[k].x - dir * Math.max(0, k - 3) * 1.2, up: P[k].up };
                V[k] = { x: -dir * Math.max(0, k - 3) * 45, up: 0 };
                DIST[k] = k === N ? 14 : SP;
            }
            simT = 0;
        }
        function step(dt, Wx) {
            var k, it, FL = 7.5, old = [], vy0 = [];
            for (k = 0; k <= N; k++) { old[k] = { x: P[k].x, up: P[k].up }; vy0[k] = V[k].up; V[k].up -= GRAV * dt; P[k].x += V[k].x * dt; P[k].up += V[k].up * dt; }
            for (it = 0; it < 10; it++) {
                for (k = 0; k < N; k++) {
                    var a = P[k], b = P[k + 1], dx = b.x - a.x, du = b.up - a.up, d = Math.sqrt(dx * dx + du * du) || .001, diff = (d - (k + 1 === N ? 14 : SP)) / d * .5;
                    a.x += dx * diff; a.up += du * diff; b.x -= dx * diff; b.up -= du * diff;
                }
                for (k = 0; k <= N; k++) { if (P[k].up < FL) P[k].up = FL; var lim = dir < 0 ? 10 : window.innerWidth - 10; if ((dir < 0 && P[k].x < lim) || (dir > 0 && P[k].x > lim)) P[k].x = lim; }
            }
            for (k = 0; k <= N; k++) {
                V[k].x = (P[k].x - old[k].x) / dt; V[k].up = (P[k].up - old[k].up) / dt;
                if (P[k].up <= FL + .01) {
                    if (vy0[k] - GRAV * dt < -50) V[k].up = -(vy0[k] - GRAV * dt) * .45; else V[k].up = Math.max(0, V[k].up);
                    V[k].x *= .86;
                }
                V[k].x *= .998;
            }
        }
        function renderEdge(t) {
            var Wx = wallX(dir), tp;
            lane.classList.toggle('cat-wig', t > E1 + E2 + 1500 && t < E1 + E2 + PH + 500);
            if (t < E1) { draw(hinge(90 * ease(t / E1), Wx), 1, 0); return false; }
            if (t < E1 + E2) { draw(hinge(90 + 3 * Math.sin((t - E1) / E2 * Math.PI * 2), Wx), 1, 0); return false; }
            tp = (t - E1 - E2) / 1000;
            if (!phys) { initPhys(Wx); phys = true; }
            if (tp * 1000 < PH) {
                while (simT < tp) { step(1 / 240, Wx); simT += 1 / 240; }
                draw(P, 1, 0); return false;
            }
            if (!heap) { heap = P.map(function (q) { return { x: q.x, up: q.up }; }); }
            var r = Math.min(1, (tp * 1000 - PH) / E5), e = ease(Math.min(1, r / .55)), pts = [], k;
            for (k = 0; k <= N; k++) {
                var s = k < N ? k * SP : LEXT + 13, base = k < N ? 7.5 : 8.5;
                pts.push({ x: heap[k].x + (Wx - dir * s - heap[k].x) * e, up: heap[k].up + (base - heap[k].up) * e });
            }
            // roll over: a wave of half-turns from tail to head (each segment rotates onto its belly and hops a little);
            // the head flips over last, so there is no snap, the position never jumps.
            for (k = 0; k <= N; k++) {
                var a = pts[Math.max(k - 1, 0)], b = pts[Math.min(k + 1, N)];
                var th = Math.atan2(b.up - a.up, (b.x - a.x) * dir) * R2D;
                var pk = Math.max(0, Math.min(1, (r - .3) / .7 * 1.5 - (k / (N + 1)) * .5)), pe = ease(pk);
                if (k < N) place(segs[k], SEGW, 15, pts[k].x, pts[k].up + 9 * Math.sin(Math.PI * pk), -dir * th - dir * 180 * pe, 1, 1);
                else place(head, HEADW, 17, pts[k].x, pts[k].up + 9 * Math.sin(Math.PI * pk), -dir * th, dir > 0 ? 1 : -1, Math.cos(Math.PI * pe));
            }
            return r >= 1;
        }
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { renderWalk((0)); return; }
        function frame(now) {
            requestAnimationFrame(frame);
            if (mode === 'edge') {
                if (renderEdge(now - te)) {
                    var Wx = wallX(dir);
                    dir = -dir; tb = Wx; hb = Wx + dir * LEXT; sd = Math.min(D, Math.abs(wallX(dir) - hb));
                    lane.classList.remove('cat-wig'); mode = 'walk'; t0 = now; phys = null; heap = null; renderWalk((0));
                }
                return;
            }
            var el = now - t0;
            if (el >= T) {
                tb += dir * sd; hb += dir * sd; t0 += T; el -= T;
                var left = Math.abs(wallX(dir) - hb);
                if (left < .5) { mode = 'edge'; te = now; renderWalk((0)); return; }
                sd = Math.min(D, left);
            }
            renderWalk((el / T));
        }
        renderWalk((0));
        requestAnimationFrame(frame);
    }
    function init() { caterpillar(); build(); projectsDesk(); tweakRibbon(); ballHint(); aboutPhone(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
