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
        var hero = document.querySelector('.hero');
        var view = document.querySelector('.projects-view');
        ball.addEventListener('click', function () { used = true; });
        (function loop() {
            // once the ball is tapped the hint never comes back, so the loop stops too
            if (used) { hint.classList.remove('show'); return; }
            var on = view && !view.querySelector('.proj-card.flipped') && view.classList.contains('projects-active') && ball.classList.contains('perched') && hero && !hero.classList.contains('sheet-open') && !hero.classList.contains('phone-cinema-active');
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
        var order = [1, 2, 3, 4, 5], wrap = document.createElement('div');
        var story = {
            1: ['The sketchbook years', 'Design was the plan. A design background, and a NIFT rank to back it: AIR 1342.'],
            2: ['First lines of code', "Designing wasn't enough anymore. I needed to build what I was designing."],
            3: ['Where design met code', "I don't ship a screen until it feels right, and I build it myself."],
            4: ['Things people actually use', 'Farmers, legal teams, people choosing crop products. I like seeing things work for them.'],
            5: ["What's next on the pinboard", 'Deeper into AI, DevOps and open source, and a paid internship where I can keep building.']
        };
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
            var card = document.createElement('div'), h = document.createElement('h4'), p = document.createElement('p');
            card.className = 'ap-card ap-' + kinds[i] + ' ' + (i % 2 ? 'ap-r' : 'ap-l');
            h.className = 'ap-h'; p.className = 'ap-p';
            h.textContent = story[n][0];
            var t = story[n][1];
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
        storyCrawler(stage, hero);
        window.addEventListener('scroll', function () {
            var s = hero.clientHeight || window.innerHeight, y = window.scrollY;
            var o = 1 - Math.max(0, Math.min(1, (y - s * 2.45) / (s * .7)));
            wrap.style.setProperty('--ap-o', o.toFixed(3));
        }, { passive: true });
    }
    // The About cards and the caterpillar: it starts at the top middle of the first card, crawls right while the card sags under its weight,
    // tips over the edge, tumbles onto the next card and crawls back the other way, zigzagging down to the last card.
    function storyCrawler(stage, hero) {
        var cards = [].slice.call(stage.querySelectorAll('.ap-card'));
        var proto = document.querySelector('.cat-head');
        if (!cards.length || !proto || stage.querySelector('.sc-fall')) return;
        var N = 9, SP = 12, SEGW = 17, HEADW = 20, R2D = 180 / Math.PI, LEXT = (N - 1) * SP, i;
        var AMP = 21, GC = 4.6, GS = 1.55, G = [], BEND = 6.5, T = 1700, GRAV = 520;
        for (i = 0; i < N; i++) G[i] = Math.exp(-((i - GC) * (i - GC)) / (2 * GS * GS));
        function lifts(h) { var o = [], k; for (k = 0; k < N; k++) o[k] = h * AMP * G[k]; return o; }
        function spanOf(L) { var s = 0, k, d; for (k = 0; k < N - 1; k++) { d = L[k + 1] - L[k]; s += Math.sqrt(Math.max(1, SP * SP - d * d)); } return s; }
        var STR = LEXT - spanOf(lifts(1)), D = STR;
        var body = document.createElement('div'); body.className = 'cat-body sc-body';
        var segs = [], s, head;
        for (i = 0; i < N; i++) { s = document.createElement('span'); s.className = 'cat-seg'; s.innerHTML = '<i class="cat-leg"></i><i class="cat-leg b"></i>'; body.appendChild(s); segs.push(s); }
        head = proto.cloneNode(true); body.appendChild(head);
        var fall = document.createElement('div'); fall.className = 'sc-fall'; stage.appendChild(fall);
        var rampSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), rampEls = [];
        rampSvg.setAttribute('class', 'sc-ramps'); stage.appendChild(rampSvg);
        cards.forEach(function () {
            var a = document.createElementNS('http://www.w3.org/2000/svg', 'path'), b = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            a.setAttribute('class', 'sc-ramp-sh'); b.setAttribute('class', 'sc-ramp'); rampSvg.appendChild(a); rampSvg.appendChild(b); var c = document.createElementNS('http://www.w3.org/2000/svg', 'path'); c.setAttribute('class', 'sc-ramp-hi'); rampSvg.appendChild(c); rampEls.push({ a: a, b: b, c: c });
        });
        var lanes = cards.map(function () { var l = document.createElement('div'); l.className = 'sc-lane'; stage.appendChild(l); return l; });
        function syncLane(k) {
            var f = info(cards[k]), l = lanes[k];
            l.style.left = cards[k].offsetLeft + 'px'; l.style.top = cards[k].offsetTop + 'px'; l.style.width = f.cw + 'px';
            l.style.transformOrigin = (f.cw / 2) + 'px ' + (f.ch / 2) + 'px'; l.style.transform = 'rotate(' + (f.th * R2D).toFixed(3) + 'deg)';
        }
        var bend = cards.map(function () { return 0; }), bvel = cards.map(function () { return 0; });
        function ease(x) { return x * x * (3 - 2 * x); }
        function place(el, w, h, cx, up, rot, sx, sy) {
            el.style.transform = 'translate(' + (cx - w / 2).toFixed(1) + 'px,' + (-(up - h / 2)).toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg) scale(' + sx + ',' + sy.toFixed(2) + ')';
        }
        function info(c) {
            var cw = c.offsetWidth, ch = c.offsetHeight, m = new DOMMatrix(getComputedStyle(c).transform);
            return { cw: cw, ch: ch, th: Math.atan2(m.b, m.a), cx: c.offsetLeft + cw / 2, cy: c.offsetTop + ch / 2 };
        }
        function groundY(f, x) {
            var co = Math.cos(f.th), si = Math.sin(f.th), px = f.cx - co * f.cw / 2 + si * f.ch / 2, py = f.cy - si * f.cw / 2 - co * f.ch / 2;
            return py + (x - px) * Math.tan(f.th);
        }
        function toLocal(f, x, y) { var dx = x - f.cx, dy = y - f.cy, co = Math.cos(f.th), si = Math.sin(f.th); return { x: f.cw / 2 + co * dx + si * dy, y: f.ch / 2 - si * dx + co * dy }; }
        var ph = 'curl', cen = { x: 0, up: 0 }, cv = { x: 0, up: 0 }, spin = 0, spinRate = 0, landed = false, landT = 0, ci = 0, mode = 'wait', dir = 1, tb = 0, hb = 0, sd = D, wt = 0, ct = 0, waitT = 0, SH = 0, P = [], V = [], DIST = [], heap = null, simT = 0, src = null, tgt = null, bottomY = 0, Wx = 0, fadeT = 0;
        function hbLim() { var w = cards[ci].offsetWidth; return dir > 0 ? w - 7 : 7; }
        function geom(h, sdv) {
            var L = lifts(h), hz = [], S = 0, k, d;
            for (k = 0; k < N - 1; k++) { d = L[k + 1] - L[k]; hz[k] = Math.sqrt(Math.max(1, SP * SP - d * d)); S += hz[k]; }
            return { L: L, hz: hz, f: (LEXT - sdv * (LEXT - S) / STR) / S };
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
                place(segs[k], SEGW, 15, xs[k], 7.5 + ls[k], -dir * Math.atan2(ls[b] - ls[a], (xs[b] - xs[a]) * dir) * R2D, 1, 1);
            }
            place(head, HEADW, 17, xs[N - 1] + dir * 13, 8.5 + headLift, 0, dir > 0 ? 1 : -1, 1);
        }
        function draw(pts, roll, hop) {
            for (var k = 0; k <= N; k++) {
                var a = pts[Math.max(k - 1, 0)], b = pts[Math.min(k + 1, N)];
                var rot = -dir * Math.atan2(b.up - a.up, (b.x - a.x) * dir) * R2D;
                if (k < N) place(segs[k], SEGW, 15, pts[k].x, pts[k].up + hop, rot, 1, roll);
                else place(head, HEADW, 17, pts[k].x, pts[k].up + hop, rot, dir > 0 ? 1 : -1, roll);
            }
        }
        // the front half leans out over the edge and curls down while the card dips under it
        function tipPts(c, E) {
            var slide = .86 * (LEXT + 13), tailX = tb + dir * c * slide, Gd = (E - tailX) * dir, Lr = Math.max(1, LEXT + 13 - Gd), kk = c * 1.9 / Lr, pts = [], k;
            for (k = 0; k <= N; k++) {
                var sa = k < N ? k * SP : LEXT + 13, base = k < N ? 7.5 : 8.5;
                if (sa <= Gd || kk < 1e-4) pts.push({ x: tailX + dir * sa, up: base });
                else { var u = sa - Gd; pts.push({ x: E + dir * Math.sin(kk * u) / kk, up: base - (1 - Math.cos(kk * u)) / kk }); }
            }
            return pts;
        }
        function upOf(y) { return SH - y + 7.5; }
        function floorAt(x, up) {
            var f = tgt ? upOf(groundY(info(tgt), x)) : upOf(bottomY);
            if (src && (dir > 0 ? x < src.edge : x > src.edge)) { var sf = upOf(groundY(src.f, x)); if (up === undefined || up > sf - 4) f = Math.max(f, sf); }
            return f;
        }
        function step(dt) {
            var k, it, old = [], vy0 = [];
            for (k = 0; k <= N; k++) { old[k] = { x: P[k].x, up: P[k].up }; vy0[k] = V[k].up; V[k].up -= GRAV * dt; P[k].x += V[k].x * dt; P[k].up += V[k].up * dt; }
            for (it = 0; it < 10; it++) {
                for (k = 0; k < N; k++) {
                    var a = P[k], b = P[k + 1], dx = b.x - a.x, du = b.up - a.up, d = Math.sqrt(dx * dx + du * du) || .001, diff = (d - DIST[k]) / d * .5;
                    a.x += dx * diff; a.up += du * diff; b.x -= dx * diff; b.up -= du * diff;
                }
                for (k = 0; k <= N; k++) { var fl = floorAt(P[k].x, P[k].up); if (P[k].up < fl) P[k].up = fl; }
            }
            for (k = 0; k <= N; k++) {
                V[k].x = (P[k].x - old[k].x) / dt; V[k].up = (P[k].up - old[k].up) / dt;
                if (P[k].up <= floorAt(P[k].x, P[k].up) + .01) {
                    if (vy0[k] - GRAV * dt < -50) { V[k].up = -(vy0[k] - GRAV * dt) * .45; if (tgt && Math.abs(vy0[k]) > 200) bvel[ci + 1] += (dir > 0 ? -1 : 1) * 3; }
                    else V[k].up = Math.max(0, V[k].up);
                    V[k].x *= .86;
                }
                V[k].x *= .998; V[k].x = Math.max(-420, Math.min(420, V[k].x)); V[k].up = Math.max(-700, Math.min(500, V[k].up));
            }
        }
        function pts0(k) { return P[k]; }
        function spinAngle() { return spin; }
        // Leaving a card: the caterpillar curls into a loose coil, rolls over the card's edge and down a small paper slide
        // that joins the cards, always in contact with a surface, then uncurls on the next card and crawls back the other way.
        var RC = 19, CHT = RC;
        function loc2w(f, lx, ly) { var co = Math.cos(f.th), si = Math.sin(f.th); return { x: f.cx + co * (lx - f.cw / 2) - si * (ly - f.ch / 2), y: f.cy + si * (lx - f.cw / 2) + co * (ly - f.ch / 2) }; }
        function rampGeom(k) {
            var f = info(cards[k]), dr = k % 2 === 0 ? 1 : -1, E0 = loc2w(f, dr > 0 ? f.cw : 0, 0), tf = cards[k + 1] ? info(cards[k + 1]) : null, xL = E0.x + dr * 12, yL;
            if (tf) { xL = Math.max(tf.cx - tf.cw / 2 + 16, Math.min(tf.cx + tf.cw / 2 - 16, xL)); yL = groundY(tf, xL); }
            else yL = window.innerHeight - 40 - stage.getBoundingClientRect().top;
            return { P0: E0, P3: { x: xL, y: yL }, dr: dr };
        }
        function bez(g, t) {
            var u = 1 - t, p1x = g.P0.x + g.dr * 12, p1y = g.P0.y + 1, p2x = g.P3.x, p2y = g.P3.y - 22;
            return { x: u * u * u * g.P0.x + 3 * u * u * t * p1x + 3 * u * t * t * p2x + t * t * t * g.P3.x, y: u * u * u * g.P0.y + 3 * u * u * t * p1y + 3 * u * t * t * p2y + t * t * t * g.P3.y };
        }
        function updRamps() {
            for (var k = 0; k < cards.length; k++) {
                var g = rampGeom(k), o = 8, d = 'M' + g.P0.x.toFixed(1) + ' ' + (g.P0.y + o).toFixed(1) + ' C' + (g.P0.x + g.dr * 26).toFixed(1) + ' ' + (g.P0.y + 1 + o).toFixed(1) + ' ' + (g.P3.x - g.dr * 26).toFixed(1) + ' ' + (g.P3.y - 1 + o).toFixed(1) + ' ' + g.P3.x.toFixed(1) + ' ' + (g.P3.y + o).toFixed(1), dh = d.replace(/(\d+\.\d) (-?\d+\.\d)/g, function (m, x, y) { return x + ' ' + (parseFloat(y) - 5).toFixed(1); });
                rampEls[k].a.setAttribute('d', d); rampEls[k].b.setAttribute('d', d); rampEls[k].c.setAttribute('d', dh);
            }
        }
        function spiral(a0) {
            var out = [], th = 0, r = RC, bb = (RC - 5) / (4 * Math.PI), q, sl, ph2;
            for (q = 0; q <= N; q++) {
                sl = q < N ? q * SP : LEXT + 14;
                if (q > 0) { var tgs = sl - (q < N ? (q - 1) * SP : (N - 1) * SP), acc = 0; while (acc < tgs && r > 3) { acc += .06 * Math.sqrt(r * r + bb * bb); th += .06; r = RC - bb * th; } }
                ph2 = -dir * th + a0;
                out.push({ x: r * Math.cos(ph2), up: r * Math.sin(ph2) });
            }
            return out;
        }
        var PX = [], PY = [], PS = [], sR = 0, vR = 0, rollA = 0, tR = 0, tU = 0, tL = 0, sLand = 0, flat = [], coilCen = { x: 0, y: 0 }, slideNext = null, uW = 0, uStart = null;
        function addPt(x, y) { PX.push(x); PY.push(y); }
        function atS(s) {
            var n = PS.length - 1;
            if (s <= 0) return { x: PX[0], y: PY[0] };
            if (s >= PS[n]) return { x: PX[n], y: PY[n] };
            var lo = 0, hi = n; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (PS[m] <= s) lo = m; else hi = m; }
            var u = (s - PS[lo]) / (PS[hi] - PS[lo] || 1); return { x: PX[lo] + (PX[hi] - PX[lo]) * u, y: PY[lo] + (PY[hi] - PY[lo]) * u };
        }
        function startSlide() {
            var f = info(cards[ci]), g = rampGeom(ci), q, w, edgeX = dir > 0 ? f.cw : 0;
            slideNext = cards[ci + 1] || null;
            PX = []; PY = [];
            var c0 = hb, n1 = Math.max(2, Math.ceil(Math.abs(edgeX - c0) / 3));
            for (q = 0; q <= n1; q++) { w = loc2w(f, c0 + (edgeX - c0) * q / n1, 0); addPt(w.x, w.y); }
            for (q = 1; q <= 40; q++) { w = bez(g, q / 40); addPt(w.x, w.y); }
            var iL = PX.length - 1, tf = slideNext ? info(slideNext) : null, sr = stage.getBoundingClientRect();
            for (q = 1; q <= 30; q++) { var xx = g.P3.x + dir * q * 3; addPt(xx, tf ? groundY(tf, xx) : window.innerHeight - 40 - sr.top); }
            PS = [0]; for (q = 1; q < PX.length; q++) PS.push(PS[q - 1] + Math.hypot(PX[q] - PX[q - 1], PY[q] - PY[q - 1]));
            sLand = PS[iL]; sR = 0; vR = 12; rollA = 0; tR = 0; tU = 0; tL = 0; uStart = null;
            flat = [];
            for (q = 0; q <= N; q++) {
                var lx = q < N ? tb + dir * q * SP : hb + dir * 13, w2 = loc2w(f, lx, q < N ? -7.5 : -8.5);
                flat.push({ x: w2.x, y: w2.y });
            }
            fall.appendChild(body); mode = 'slide';
        }
        function slideFrame(dt) {
            var k, T, p0 = atS(sR - 1.5), p1 = atS(sR + 1.5), tl = Math.hypot(p1.x - p0.x, p1.y - p0.y) || 1;
            T = { x: (p1.x - p0.x) / tl, y: (p1.y - p0.y) / tl };
            var landed = sR >= sLand, acc = landed ? -3.4 * vR : (40 + 190 * Math.max(0, T.y) - 2.0 * vR);
            vR = Math.max(0, vR + acc * dt); sR = Math.min(PS[PS.length - 1], sR + vR * dt); rollA += vR * dt / RC; tR += dt;
            var gp = atS(sR), nx = dir * T.y, ny = -dir * T.x;
            coilCen = { x: gp.x + nx * CHT, y: gp.y + ny * CHT };
            var sp = spiral(-dir * rollA), pts = [], e1 = ease(Math.min(1, tR / .7));
            for (k = 0; k <= N; k++) {
                var cx = coilCen.x + sp[k].x, cy = coilCen.y - sp[k].up;
                pts.push({ x: flat[k].x + (cx - flat[k].x) * e1, y: flat[k].y + (cy - flat[k].y) * e1 });
            }
            if (landed) {
                tL += dt; var hop = 7 * Math.sin(Math.PI * Math.min(1, tL / .42));
                for (k = 0; k <= N; k++) pts[k].y -= hop;
                if (tL > .3) tU += dt;
                if (!uStart) { uStart = 1; uW = coilCen.x; if (slideNext) { var tfu = info(slideNext); uW = Math.max(tfu.cx - tfu.cw / 2 + 16 + (-dir < 0 ? LEXT + 13 : 0), Math.min(tfu.cx + tfu.cw / 2 - 16 - (-dir > 0 ? LEXT + 13 : 0), uW)); } }
                var tfc = slideNext ? info(slideNext) : null, u = Math.min(1, tU / 1.1), sr2 = stage.getBoundingClientRect();
                for (k = 0; k <= N; k++) {
                    var sa = k < N ? k * SP : LEXT + 13, base = k < N ? 7.5 : 8.5, tx = uW - dir * sa, ty = (tfc ? groundY(tfc, tx) : window.innerHeight - 40 - sr2.top) - base;
                    var pk = ease(Math.max(0, Math.min(1, u * 1.5 - (1 - k / N) * .5)));
                    pts[k] = { x: pts[k].x + (tx - pts[k].x) * pk, y: pts[k].y + (ty - pts[k].y) * pk };
                }
                if (!slideNext) body.style.opacity = String(Math.max(0, 1 - u * 1.1));
                if (u >= 1) {
                    if (slideNext) {
                        var l0 = toLocal(tfc, pts[0].x, pts[0].y), l1 = toLocal(tfc, pts[N - 1].x, pts[N - 1].y);
                        dir = -dir; startCard(ci + 1); tb = l0.x; hb = l1.x; sd = Math.min(D, Math.max(.5, Math.abs(hbLim() - hb))); renderWalk(0);
                        return;
                    }
                    mode = 'done'; waitT = 0; return;
                }
            }
            draw(pts.map(function (q) { return { x: q.x, up: SH - q.y }; }), 1, 0);
        }
        function startCard(k) {
            ci = k; mode = 'walk'; wt = 0;
            cards[k].classList.add('sc-live'); syncLane(k); lanes[k].appendChild(body);
        }
        function begin() {
            dir = 1; var w = cards[0].offsetWidth;
            startCard(0); tb = w / 2 - LEXT / 2; hb = tb + LEXT; sd = Math.min(D, Math.abs(hbLim() - hb)); body.style.opacity = '1'; renderWalk(0);
        }
        function reset() {
            mode = 'wait'; waitT = 0; body.style.opacity = '0'; heap = null; src = null; tgt = null;
            cards.forEach(function (c) { c.classList.remove('sc-live'); });
        }
        var last = performance.now();
        var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function frame(now) {
            requestAnimationFrame(frame);
            var on = hero.classList.contains('about-view');
            // reduced motion: park the caterpillar on the first card and skip the physics
            if (still) { if (on && mode === 'wait') begin(); last = now; return; }
            if (!on) { if (mode !== 'wait' || body.style.opacity !== '0') reset(); last = now; return; }
            var dt = Math.min(.05, (now - last) / 1000) * 2; last = now;
            if (!SH) SH = stage.offsetHeight; // layout read once per stage, not every frame
            if (mode === 'walk') syncLane(ci);
            updRamps();
            if (mode === 'wait') { if (on) { waitT += dt; if (waitT > 1.4) begin(); } }
            else if (mode === 'walk') {
                wt += dt * 1000;
                if (wt >= T) {
                    tb += dir * sd; hb += dir * sd; wt -= T;
                    var left = Math.abs(hbLim() - hb);
                    if (left < .5) { startSlide(); }
                    else sd = Math.min(D, left);
                }
                if (mode === 'walk') renderWalk(wt / T);
            }
            if (mode === 'slide') slideFrame(dt);
            else if (mode === 'done') { waitT += dt; if (waitT > 2.5) { reset(); waitT = 1; } }
            // each card tilts toward whichever side the caterpillar's weight is on, with a little spring
            for (var q = 0; q < cards.length; q++) {
                var tg = 0;
                if (q === ci && mode === 'walk') { var w2 = cards[q].offsetWidth; tg = Math.max(-1, Math.min(1, ((tb + hb) / 2 - w2 / 2) / (w2 / 2))) * BEND; }
                if (mode === 'slide' && (q === ci || q === ci + 1)) continue;
                bvel[q] += ((tg - bend[q]) * 55 - bvel[q] * 7) * dt; bend[q] += bvel[q] * dt;
                if (cards[q].classList.contains('sc-live') || Math.abs(bend[q]) > .02) cards[q].style.setProperty('--bend', bend[q].toFixed(2) + 'deg');
            }
        }
        body.style.opacity = '0'; lanes[0].appendChild(body);
        // re-measure the stage only when the viewport changes
        window.addEventListener('resize', function () { SH = 0; }, { passive: true });
        requestAnimationFrame(frame);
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
        // the yarn only shows on the Projects screen, so skip the layout reads and rewrites while it is off-screen
        var view = document.querySelector('.projects-view');
        // the pins only move when the layout does, so redraw when the geometry changes instead of every frame
        var dirty = true;
        function mark() { dirty = true; }
        if (window.ResizeObserver) {
            var ro = new ResizeObserver(mark);
            ro.observe(stage);
            cards.forEach(function (c) { ro.observe(c); });
        } else {
            window.addEventListener('resize', mark, { passive: true });
            if (document.fonts && document.fonts.ready) document.fonts.ready.then(mark);
        }
        function draw() {
            requestAnimationFrame(draw);
            if (!view || !view.classList.contains('projects-active')) { dirty = true; return; }
            if (!dirty) return;
            dirty = false;
            var s = { width: deco.offsetWidth, height: deco.offsetHeight };
            if (s.width && pins.length > 2) {
                svg.setAttribute('viewBox', '0 0 ' + s.width + ' ' + s.height);
                var a = pt(0), b = pt(1), c = pt(2);
                function bow(m, n, cx) { return 'M' + m[0] + ' ' + m[1] + ' C' + cx + ' ' + (m[1] + 40) + ' ' + cx + ' ' + (n[1] - 40) + ' ' + n[0] + ' ' + n[1]; }
                p1.setAttribute('d', bow(a, b, s.width * 1.02)); p2.setAttribute('d', bow(b, c, -s.width * .04));
            }
        }
        requestAnimationFrame(draw);
        // tilt the polaroids a little with the finger / pointer, like they are hanging on pins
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
                V[k].x *= .998; V[k].x = Math.max(-420, Math.min(420, V[k].x)); V[k].up = Math.max(-700, Math.min(500, V[k].up));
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
