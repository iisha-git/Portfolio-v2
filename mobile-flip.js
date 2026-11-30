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
    function init() { build(); projectsDesk(); tweakRibbon(); ballHint(); aboutPhone(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
