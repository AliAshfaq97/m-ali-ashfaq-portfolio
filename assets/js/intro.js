(() => {
    const root = document.documentElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = matchMedia('(min-width: 901px)');
    if (calm || !desktop.matches) {
        clearTimeout(window.__introBoot);
        root.classList.remove('intro-lock', 'intro-active');
        return;
    }
    const home = document.getElementById('home');
    const cluster = document.querySelector('.code-cluster');
    const controls = document.getElementById('introControls');
    const skip = document.getElementById('introSkip');
    const hint = document.getElementById('introHint');
    const bar = document.getElementById('introProgress');
    const fx = document.getElementById('introFx');
    if (!home || !cluster || !controls || !skip || !hint || !bar || !fx) {
        clearTimeout(window.__introBoot); root.classList.remove('intro-lock', 'intro-active'); return;
    }

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const NG = 10, LEN = 2600, RATE = .12, FALL = .95, TOT = 1.95;
    const GAP = [.8, 1, .7, 1.5, .7, .8, 1.1, .8, 2, 0];
    const thr = g => .10 + g / NG * .80;
    const go = Array(NG).fill(0), items = [], counts = Array(NG).fill(0);
    let aim = 0, pos = 0, free = false, gid = 0, lastIn = 0, endG = -1, endT = 0, upG = -1, rew = false;
    let prev = 0, typed = 0, cam = 0, done = false, gestureTouchY = 0, touchFresh = true;
    let photoFrame = null, tiles = [], image = null;
    let watchdog;
    let cx;
    try { cx = fx.getContext('2d'); } catch (_) { /* Canvas may be unavailable. */ }
    if (!cx) { clearTimeout(window.__introBoot); root.classList.remove('intro-lock', 'intro-active'); return; }
    const dust = [], CH = ['{', '}', '<', '>', '/', ';', '(', ')', '0', '1', '='];
    const sizeFx = () => { const d = Math.min(devicePixelRatio || 1, 2); fx.width = innerWidth * d; fx.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    const burst = (x, y, w, n) => { for (let i = 0; i < n && dust.length < 260; i++) dust.push({ x: x + Math.random() * w, y, vx: (Math.random() - .5) * 150, vy: -40 - Math.random() * 130, life: 1, char: CH[Math.random() * CH.length | 0], purple: Math.random() < .5 }); };

    const add = (el, g, delay) => {
        if (!el) return;
        const i = counts[g]++;
        const o = { el, g, delay: delay ?? i * (g === 3 ? .085 : .24), t: 0, hit: false, last: -1,
            dx: (Math.random() - .5) * 35, rz: (Math.random() - .5) * 12, rx: (Math.random() - .5) * 35 };
        el.classList.add('intro-part', 'intro-hidden');
        items.push(o);
        return o;
    };

    const unlockSafely = () => {
        root.classList.remove('intro-lock', 'intro-active');
        root.classList.add('intro-complete');
        document.querySelector('main').style.transform = '';
        items.forEach(o => { o.el.classList.remove('intro-hidden'); o.el.style.transform = ''; });
        if (photoFrame) { photoFrame.classList.remove('intro-photo-frame', 'intro-hidden'); tiles.forEach(t => t.remove()); }
        controls.hidden = true;
        fx.style.display = 'none';
        document.querySelectorAll('.intro-wait').forEach(el => el.classList.remove('intro-wait'));
        const cw = home.querySelector('.contact-widget'); if (cw) cw.style.visibility = '';
        cluster.style.left = '';
        cluster.style.top = '';
        cluster.style.transform = '';
        document.querySelector('.code-stage').style.opacity = '';
        free = true;
        clearTimeout(watchdog);
        clearTimeout(window.__introBoot);
    };

    try {
        if (typeof handleScreenLayout === 'function') handleScreenLayout();
        const brand = home.querySelector('.home-brand');
        const name = home.querySelector('.hero-content h1');
        const fullName = name.textContent.trim();
        brand.setAttribute('aria-label', brand.textContent.replace(/\s+/g, ' ').trim());
        brand.textContent = '';
        brand.classList.add('intro-split');
        ['Pak', 'Byte', 'Technology'].forEach((word, i) => {
            if (i === 1) brand.append(' ');
            if (i === 2) { const br = document.createElement('br'); br.className = 'brand-mobile-break'; brand.append(' ', br); }
            const span = document.createElement('span'); span.textContent = word; span.setAttribute('aria-hidden', 'true');
            brand.append(span); add(span, 1, i * .3);
        });
        name.setAttribute('aria-label', fullName);
        name.textContent = '';
        name.classList.add('intro-split');
        // letters stay grouped per word so the name still wraps between words, not inside one
        let li = 0;
        fullName.split(' ').forEach((word, wi) => {
            if (wi) name.append(' ');
            const wrap = document.createElement('span'); wrap.style.whiteSpace = 'nowrap'; wrap.style.display = 'inline-block'; wrap.setAttribute('aria-hidden', 'true');
            for (const letter of word) {
                const span = document.createElement('span'); span.textContent = letter;
                span.className = 'intro-letter';
                span.style.setProperty('--mix', Math.round(clamp((li - 5) / 12, 0, 1) * 100) + '%');
                wrap.append(span); add(span, 3, li * .085); li++;
            }
            name.append(wrap);
        });
        add(document.querySelector('header'), 0, 0);
        add(home.querySelector('.status-badge'), 2, 0);
        add(home.querySelector('.role'), 4, 0);
        add(home.querySelector('.description'), 5, 0);
        home.querySelectorAll('.stat-item').forEach(el => add(el, 6));
        const statsBox = home.querySelector('.hero-stats');
        statsBox?.classList.add('intro-wait');
        add(home.querySelector('.support-banner-247'), 7, 0);
        const mobile = innerWidth <= 900;
        photoFrame = home.querySelector(mobile ? '.mobile-direct-img .img-container' : '.desktop-img-side .img-container');
        image = photoFrame?.querySelector('.profile-image-base');
        if (photoFrame && image) {
            photoFrame.classList.add('intro-photo-frame', 'intro-hidden');
            for (let r = 6; r >= 0; r--) for (let c = 0; c < 6; c++) {
                const tile = document.createElement('span'); tile.className = 'intro-photo-tile'; tile.setAttribute('aria-hidden', 'true');
                Object.assign(tile.style, { left: `${c / 6 * 100}%`, top: `${r / 7 * 100}%`, width: `${100 / 6 + .2}%`, height: `${100 / 7 + .2}%`,
                    backgroundImage: `url("${image.getAttribute('src')}")`, backgroundSize: '600% 700%', backgroundPosition: `${c / 5 * 100}% ${r / 6 * 100}%` });
                tile.dataset.c = c; tile.dataset.r = r;
                photoFrame.append(tile); tiles.push(tile);
                add(tile, 8, (6 - r) * .2 + c * .055);
            }
            // match the photo's object-fit: cover / object-position: top so the tiles land exactly on the real picture
            const fitTiles = () => {
                const W = photoFrame.clientWidth, H = photoFrame.clientHeight, iw = image.naturalWidth, ih = image.naturalHeight;
                if (!W || !H || !iw || !ih) return;
                const s = Math.max(W / iw, H / ih), bw = iw * s, bh = ih * s, ox = (bw - W) / 2;
                tiles.forEach(t => {
                    t.style.backgroundSize = `${bw}px ${bh}px`;
                    t.style.backgroundPosition = `${-(t.dataset.c * W / 6) - ox}px ${-(t.dataset.r * H / 7)}px`;
                });
            };
            if (image.complete) fitTiles(); else image.addEventListener('load', fitTiles, { once: true });
            addEventListener('resize', fitTiles);
        }
        home.querySelectorAll('.contact-widget .contact-item, .contact-widget .social-panel').forEach(el => add(el, 9));
        const contactWidget = home.querySelector('.contact-widget');
        if (contactWidget) contactWidget.style.visibility = 'hidden';

        const lines = [...cluster.querySelectorAll('.code-line')].map(el => {
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
            let node; while ((node = walker.nextNode())) nodes.push([node, node.data]);
            return { el, nodes, count: nodes.reduce((n, pair) => n + pair[1].length, 0) };
        });
        let codeN = 22;
        lines.forEach(line => { line.at = codeN; codeN += line.count + 13; line.el.style.visibility = 'hidden'; });
        const type = n => {
            for (const line of lines) {
                let left = clamp(Math.floor(n) - line.at, 0, line.count);
                line.el.style.visibility = n >= line.at ? 'visible' : 'hidden';
                for (const [node, text] of line.nodes) { const take = Math.min(left, text.length); node.data = text.slice(0, take); left -= take; }
            }
        };
        type(0);

        const lock = v => { free = !v; root.classList.toggle('intro-lock', v); root.classList.toggle('intro-active', v); };
        const release = () => {
            if (free) return;
            const y = cam;
            unlockSafely();
            endG = gid; endT = performance.now();
            if (y > 2) scrollTo({ top: y, behavior: 'instant' });
        };
        const finish = () => {
            if (free) return;
            aim = pos = 1; rew = false; typed = codeN; type(typed);
            go.fill(9); items.forEach(o => { o.t = o.delay + TOT; o.el.classList.remove('intro-hidden'); o.el.style.transform = ''; });
            if (contactWidget) contactWidget.style.visibility = '';
            release();
        };
        const feed = (d, e, fresh) => {
            const now = performance.now();
            if (fresh ?? now - lastIn > 200) { gid++; fresh = true; }
            lastIn = now;
            if (!free) { e.preventDefault(); rew = d < 0; aim = clamp(aim + clamp(d, -140, 140) / LEN, 0, 1); return; }
            if (now - endT < 700 || gid === endG && now - endT < 2500) { e.preventDefault(); return; }
            if (d < 0 && scrollY <= 1 && innerWidth > 900) {
                if (fresh) upG = gid;
                if (upG === gid) { e.preventDefault(); lock(true); controls.hidden = false; rew = true; aim = pos = .9; cam = 0; scrollTo(0, 0); }
            }
        };
        addEventListener('wheel', e => { if (!e.ctrlKey) feed(e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 300 : 1), e); }, { passive: false });
        addEventListener('touchstart', e => { gestureTouchY = e.touches[0].clientY; touchFresh = true; }, { passive: true });
        addEventListener('touchmove', e => { if (e.touches.length > 1) return; const y = e.touches[0].clientY, d = (gestureTouchY - y) * 1.8; gestureTouchY = y; if (Math.abs(d) < .5 && touchFresh) return; feed(d, e, touchFresh); touchFresh = false; }, { passive: false });
        addEventListener('keydown', e => { if (free || e.target.closest('button,input,textarea,select,[contenteditable]')) return; const d = { ArrowDown: 130, PageDown: 140, ' ': 140, End: 140, ArrowUp: -130, PageUp: -140, Home: -140 }[e.key]; if (d) feed(d, e, true); });
        addEventListener('focusin', e => { if (!free && !e.target.closest('#introControls, header')) finish(); });
        document.addEventListener('click', e => {
            const a = e.target.closest('a[href^="#"]');
            if (a) { const id = a.getAttribute('href').slice(1); if (!free) finish(); if (document.getElementById(id) && typeof switchTab === 'function') { e.preventDefault(); switchTab(id); } return; }
            if (free) return;
            if (e.target.closest('[onclick*="switchTab"], [onclick*="navigateToSection"]')) finish();
        }, true);
        addEventListener('hashchange', () => { const id = location.hash.slice(1); if (!document.getElementById(id)) return; if (!free) finish(); if (typeof switchTab === 'function') switchTab(id); });
        skip.addEventListener('click', finish);
        desktop.addEventListener('change', event => { if (!event.matches) finish(); });
        addEventListener('error', finish);
        addEventListener('unhandledrejection', finish);

        const main = document.querySelector('main');
        const bounds = items.map(o => { const r = o.el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
        sizeFx(); addEventListener('resize', sizeFx);
        function frame(now) {
            requestAnimationFrame(frame);
            const dt = Math.min(.04, (now - prev) / 1000 || 0); prev = now;
            if (!free) {
                if (scrollY !== 0) scrollTo(0, 0);
                let n = -1; for (let j = 0; j < NG; j++) if (go[j] > 0) n = j;
                if (!rew && n === NG - 1 && aim >= thr(NG - 1)) aim = 1;
                else if (aim > pos) aim = Math.min(aim, n + 1 < NG ? thr(n + 1) + .012 : 1);
                const top = typed < codeN ? .004 : 1;
                pos += clamp((Math.min(aim, top) - pos) * (1 - Math.exp(-7 * dt)), -RATE * 1.5 * dt, RATE * dt);
                if (aim - pos < .0015 && aim > pos) pos = aim;
            }
            if (typed < codeN) { typed += dt * 24 * (aim > .01 ? 3.2 : 1); type(typed); }
            hint.classList.toggle('ready', !free && typed >= codeN - 13 && pos < .06);
            bar.style.transform = `scaleX(${free ? 0 : clamp(pos / .93, 0, 1)})`;
            const opening = clamp(pos / .13, 0, 1), eased = opening * opening * (3 - 2 * opening);
            if (!free) {
                const scale = (innerWidth < 700 ? 1 : 1.55) + (1 - (innerWidth < 700 ? 1 : 1.55)) * eased;
                cluster.style.left = `${50 + 9 * eased}%`; cluster.style.top = `${50 + 4 * eased}%`;
                cluster.style.transform = `translate(-50%,-50%) scale(${scale})`;
                if (innerWidth <= 1050) document.querySelector('.code-stage').style.opacity = String(1 - eased * .92);
            }
            for (let j = 0; j < NG; j++) go[j] = free ? 9 : pos >= thr(j) && (j === 0 || go[j - 1] > GAP[j - 1]) ? go[j] + dt : 0;
            const active = items.filter(o => go[o.g] > 0);
            if (!free && active.length) {
                const bottom = Math.max(...active.map(o => bounds[items.indexOf(o)].y + bounds[items.indexOf(o)].h));
                const target = clamp(bottom - innerHeight + 100, 0, Math.max(0, home.offsetHeight + 130 - innerHeight));
                cam += (target - cam) * (1 - Math.exp(-8 * dt));
                main.style.transform = `translateY(${-cam}px)`;
            }
            if (contactWidget && !free) contactWidget.style.visibility = go[9] > 0 ? '' : 'hidden';
            if (statsBox && !free) statsBox.classList.toggle('intro-started', go[6] > 0);
            if (statsBox) statsBox.classList.toggle('intro-wait', !free && !(go[6] > 0));
            let allTiles = 0;
            for (const o of items) {
                const on = free || go[o.g] > 0;
                const max = o.delay + TOT;
                o.t = free ? max : clamp(o.t + (on ? dt : -dt * 1.7), 0, max);
                const t = clamp(o.t - o.delay, 0, TOT);
                if (o.g === 8 && t >= TOT) allTiles++;
                if (t === o.last) continue;
                o.last = t;
                if (t <= 0) { o.el.classList.add('intro-hidden'); o.el.style.transform = ''; o.hit = false; continue; }
                o.el.classList.remove('intro-hidden');
                if (o.g === 8 && photoFrame) photoFrame.classList.remove('intro-hidden');
                if (t >= FALL && !o.hit && !free) { o.hit = true; const b = bounds[items.indexOf(o)]; burst(b.x, b.y + b.h - cam, b.w, o.g === 8 ? 1 : o.g === 3 ? 2 : Math.min(12, 4 + (b.w / 70 | 0))); }
                if (t >= TOT) { o.el.style.transform = ''; o.hit = true; }
                else {
                    const p = t < FALL ? t / FALL : 1;
                    const dy = t < FALL ? -Math.max(160, bounds[items.indexOf(o)].y - cam + 80) * (1 - p * p) : -12 * Math.abs(Math.sin((t - FALL) / (TOT - FALL) * Math.PI * 2)) * Math.pow(1 - (t - FALL) / (TOT - FALL), 2);
                    const r = 1 - p * p;
                    o.el.style.transform = `translate3d(${o.dx * r}px,${dy}px,0) rotateX(${o.rx * r}deg) rotateZ(${o.rz * r}deg)`;
                }
                if (o.g === 6) {
                    const h = o.el.querySelector('h4');
                    if (h && /\d/.test(h.dataset.final || h.textContent)) {
                        if (!h.dataset.final) h.dataset.final = h.textContent;
                        const number = parseInt(h.dataset.final, 10);
                        if (Number.isFinite(number)) h.textContent = Math.round(number * clamp((t - FALL * .6) / (TOT - FALL * .6), 0, 1)) + h.dataset.final.slice(String(number).length);
                    }
                }
            }
            if (photoFrame && allTiles === tiles.length && tiles.length) { photoFrame.classList.remove('intro-photo-frame'); tiles.forEach(t => t.style.visibility = 'hidden'); }
            cx.clearRect(0, 0, innerWidth, innerHeight);
            if (dust.length) { const css = getComputedStyle(root); cx.font = '600 15px Consolas,monospace'; for (let i = dust.length - 1; i >= 0; i--) { const p = dust[i]; p.life -= dt * 1.05; if (p.life <= 0) { dust.splice(i, 1); continue; } p.vy += 300 * dt; p.x += p.vx * dt; p.y += p.vy * dt; cx.globalAlpha = p.life; cx.fillStyle = css.getPropertyValue(p.purple ? '--accent-purple' : '--accent-blue'); cx.fillText(p.char, p.x, p.y); } cx.globalAlpha = 1; }
            if (!free && pos >= 1 && go[9] > counts[9] * .24 + TOT + .25) release();
        }
        controls.hidden = false;
        clearTimeout(window.__introBoot);
        root.classList.remove('intro-complete'); lock(true);
        history.scrollRestoration = 'manual'; scrollTo(0, 0);
        watchdog = setTimeout(finish, 120000);
        if (location.hash.length > 1) { const id = location.hash.slice(1); finish(); if (document.getElementById(id) && typeof switchTab === 'function') switchTab(id); }
        requestAnimationFrame(frame);
    } catch (error) { console.error('Intro failed; restoring page', error); unlockSafely(); }
})();
