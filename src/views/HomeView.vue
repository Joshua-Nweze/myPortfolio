<template>
    <div ref="spot" class="spot" aria-hidden="true"></div>
    <a class="skip" href="#about">Skip to content</a>

    <div class="page">
        <div class="grid">
            <header class="left">
                <div>
                    <h1>
                        <RouterLink to="/">{{ profile.name }}</RouterLink>
                    </h1>
                    <p class="title">{{ profile.title }}</p>
                    <p class="tag">{{ profile.tagline }}</p>
                    <!-- <span class="avail"><i></i>{{ profile.availability }}</span> -->
                    <nav aria-label="In-page">
                        <p class="tree-root" aria-hidden="true">~/joshua-nweze</p>
                        <ul class="tree">
                            <li v-for="s in navSections" :key="s.id">
                                <RouterLink
                                    :to="{ hash: `#${s.id}` }"
                                    :class="{ on: active === s.id }"
                                    :aria-current="
                                        active === s.id ? 'true' : undefined
                                    "
                                    ><span class="sr">{{ s.label }}</span
                                    ><span aria-hidden="true"
                                        >{{ s.label.toLowerCase() }}/</span
                                    ></RouterLink
                                >
                            </li>
                            <li>
                                <a
                                    class="ext"
                                    :href="profile.resume"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    >résumé ↗</a
                                >
                            </li>
                        </ul>
                    </nav>
                </div>
                <SocialLinks />
            </header>

            <main id="main">
                <section id="about" aria-label="About me">
                    <h2 class="tab" data-reveal>
                        <span class="tab-label">about<i>/</i></span>
                    </h2>
                    <div data-reveal style="--d: 80ms">
                        <p>
                            Hi, I'm Joshua, a full-stack developer who enjoys
                            turning creative ideas into robust, scalable websites
                            and web apps. I like products that feel considered and work for everyone, and I pay close attention to the details that lift a good one to exceptional. My favourite work sits between design and engineering, where a great user experience rests on a clean, scalable code.
                        </p>
                        <p>
                            Right now, I'm a full-stack developer at
                            <span class="hl">Hi Medicare</span>, where I architect the front and back end of a
                            healthcare platform and design the schemas and
                            serverless workflows that keep patient and clinical data
                            in sync in real time.
                        </p>
                        <p>
                            I'm still learning something new every week. Away from
                            the keyboard you'll find me reading, playing computer
                            games, or deep in a film or an album.
                        </p>
                    </div>
                </section>

                <section id="stack" aria-label="Stack">
                    <h2 class="tab" data-reveal>
                        <span class="tab-label">stack<i>/</i></span>
                    </h2>
                    <div class="stackgrid">
                        <div
                            v-for="(s, i) in stack"
                            :key="s.group"
                            data-reveal
                            :style="{ '--d': `${i * 60}ms` }"
                        >
                            <h3>{{ s.group }}</h3>
                            <ChipList :items="s.items" />
                        </div>
                    </div>
                </section>

                <section id="experience" aria-label="Experience">
                    <h2 class="tab" data-reveal>
                        <span class="tab-label">experience<i>/</i></span>
                    </h2>
                    <ol
                        ref="timeline"
                        class="timeline"
                        :style="{ '--p': progress }"
                    >
                        <li
                            v-for="(job, i) in jobs"
                            :key="job.title"
                            class="job"
                            :class="{ lit: i < litCount }"
                            data-reveal
                        >
                            <div class="date">{{ job.date }}</div>
                            <div>
                                <h3>{{ job.title }}</h3>
                                <div v-if="job.sub" class="sub">
                                    {{ job.sub }}
                                </div>
                                <ul v-if="job.points.length > 1" class="pts">
                                    <li v-for="p in job.points" :key="p">
                                        {{ p }}
                                    </li>
                                </ul>
                                <p v-else>{{ job.points[0] }}</p>
                                <ChipList :items="job.tech" />
                            </div>
                        </li>
                    </ol>
                    <a
                        class="more"
                        :href="profile.resume"
                        target="_blank"
                        rel="noopener noreferrer"
                        >View full résumé <span class="arr">↗</span></a
                    >
                </section>

                <section id="projects" aria-label="Selected projects">
                    <h2 class="tab" data-reveal>
                        <span class="tab-label">projects<i>/</i></span>
                    </h2>
                    <ol class="files">
                        <li
                            v-for="p in projects"
                            :key="p.title"
                            class="file"
                            data-reveal
                        >
                            <!-- Makes the whole card clickable; the title link stays the one keyboard/screen-reader target. -->
                            <a
                                class="file-hit"
                                :href="p.link"
                                target="_blank"
                                rel="noopener noreferrer"
                                tabindex="-1"
                                aria-hidden="true"
                            ></a>
                            <div class="file-back" aria-hidden="true">
                                <span class="file-tab">{{ host(p.link) }}</span>
                            </div>
                            <div class="sheet" aria-hidden="true">
                                <div class="chrome">
                                    <i></i><i></i><i></i>
                                    <span>{{ host(p.link) }}</span>
                                </div>
                                <img
                                    :src="p.image"
                                    alt=""
                                    loading="lazy"
                                    width="1280"
                                    height="720"
                                />
                            </div>
                            <div class="file-front">
                                <h3>
                                    <a
                                        :href="p.link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        >{{ p.title
                                        }}<span class="arr" aria-hidden="true"
                                            >↗</span
                                        ></a
                                    >
                                </h3>
                                <p>{{ p.about }}</p>
                                <ChipList :items="p.tech" />
                            </div>
                        </li>
                    </ol>
                    <RouterLink class="more" to="/archive"
                        >View full project archive
                        <span class="arr">→</span></RouterLink
                    >
                </section>

                <section id="case" aria-label="Case study">
                    <h2 class="tab" data-reveal>
                        <span class="tab-label">case-study<i>/</i></span>
                    </h2>
                    <div data-reveal style="--d: 80ms">
                        <p class="date case-label">{{ caseStudy.label }}</p>
                        <h3 class="case-title">{{ caseStudy.title }}</h3>
                        <p>{{ caseStudy.intro }}</p>
                    </div>
                    <ol class="flow">
                        <li
                            v-for="(s, i) in caseStudy.steps"
                            :key="s.name"
                            data-reveal
                            :style="{ '--d': `${i * 90}ms` }"
                        >
                            <span
                                ><b>{{ s.name }}</b> {{ s.text }}</span
                            >
                        </li>
                    </ol>
                </section>

                <section id="certs" aria-label="Certifications">
                    <h2 class="tab" data-reveal>
                        <span class="tab-label">certifications<i>/</i></span>
                    </h2>
                    <ol class="list">
                        <li
                            v-for="c in certifications"
                            :key="c.title"
                            class="item"
                            data-reveal
                        >
                            <div class="date">{{ c.date }}</div>
                            <div>
                                <h3>
                                    <a
                                        v-if="c.link"
                                        :href="c.link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        >{{ c.title
                                        }}<span class="arr" aria-hidden="true"
                                            >↗</span
                                        ></a
                                    >
                                    <template v-else>{{ c.title }}</template>
                                </h3>
                                <div class="sub">{{ c.issuer }}</div>
                            </div>
                        </li>
                    </ol>
                </section>

                <p class="foot">
                    © {{ year }} Joshua Nweze. Designed and built by me. Layout
                    inspired by <a href="https://brittanychiang.com/" target="_blank" rel="noopener noreferrer">Brittany Chiang</a>.
                </p>
            </main>
        </div>
    </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import ChipList from "@/components/ChipList.vue";
import SocialLinks from "@/components/SocialLinks.vue";
import {
    profile,
    navSections,
    stack,
    jobs,
    projects,
    caseStudy,
    certifications,
} from "@/data/portfolio";

const year = new Date().getFullYear();
const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

/* Cursor spotlight */
const spot = ref(null);
function onPointerMove(e) {
    spot.value?.style.setProperty("--x", `${e.clientX}px`);
    spot.value?.style.setProperty("--y", `${e.clientY}px`);
}

/* Scroll spy: highlight the nav item for the section currently at the top. */
const active = ref(navSections[0].id);
function spy() {
    const ids = navSections.map((s) => s.id);
    let cur = null;
    for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
    }
    const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
    if (atBottom) {
        // Short final sections never reach the top; prefer the one the user jumped to, else the last visible.
        const hashId = location.hash.slice(1);
        const hashEl = document.getElementById(hashId);
        if (
            ids.includes(hashId) &&
            hashEl &&
            hashEl.getBoundingClientRect().top < window.innerHeight
        )
            cur = hashId;
        else
            cur =
                [...ids]
                    .reverse()
                    .find(
                        (id) =>
                            document.getElementById(id)?.getBoundingClientRect()
                                .top < window.innerHeight,
                    ) || cur;
    }
    active.value = cur || ids[0];
}

/* Experience timeline: the line fills as the middle of the screen passes through it. */
const timeline = ref(null);
const progress = ref(0);
const litCount = ref(0);
function trackTimeline() {
    const list = timeline.value;
    if (!list) return;
    const mid = window.innerHeight * 0.6;
    const r = list.getBoundingClientRect();
    progress.value = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    litCount.value = [...list.querySelectorAll(".job")].filter(
        (el) => el.getBoundingClientRect().top + 12 < mid,
    ).length;
}

let ticking = false;
function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
        spy();
        trackTimeline();
        ticking = false;
    });
}

/* Scroll reveal: fade items up the first time they enter the viewport. */
let observer;
function setupReveal() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(
        (entries) => {
            for (const e of entries) {
                if (!e.isIntersecting) continue;
                e.target.dataset.in = "";
                observer.unobserve(e.target);
            }
        },
        { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    document.documentElement.classList.add("reveal-on");
}

onMounted(() => {
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    setupReveal();
    spy();
    trackTimeline();
});
onBeforeUnmount(() => {
    document.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    observer?.disconnect();
    document.documentElement.classList.remove("reveal-on");
});
</script>

<style scoped>
.spot {
    pointer-events: none;
    position: fixed;
    inset: 0;
    z-index: 0;
    background: radial-gradient(
        600px at var(--x, 30%) var(--y, 20%),
        var(--glow),
        transparent 80%
    );
}
.page {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 clamp(24px, 6vw, 96px);
}
.grid {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: clamp(40px, 5vw, 72px);
}
.sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}

/* ---------- Left column ---------- */
.left {
    position: sticky;
    top: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 48px;
    padding: 96px 0;
    overflow-y: auto;
    scrollbar-width: none;
}
/* Short screens: tighten the column so the nav and icons keep their gap. */
@media (min-width: 1024px) and (max-height: 820px) {
    .left {
        padding: 56px 0;
    }
    .left nav {
        margin-top: 32px;
    }
}

h1 {
    font-size: clamp(42px, 5.2vw, 56px);
    line-height: 1;
    letter-spacing: -0.035em;
    color: var(--ink);
    margin: 0;
    font-weight: 700;
}
.title {
    font: 500 19px/1.3 var(--f-display);
    color: var(--ink);
    margin: 14px 0 0;
}
.tag {
    max-width: 22rem;
    margin: 16px 0 0;
}
.avail {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 20px;
    font-size: 13px;
    font-weight: 500;
    color: var(--a);
    border: 1px solid color-mix(in srgb, var(--a) 40%, transparent);
    border-radius: 999px;
    padding: 4px 12px;
}
.avail i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--a);
}

/* File-tree nav */
nav {
    margin-top: 52px;
    font-family: var(--f-mono);
}
.tree-root {
    margin: 0 0 6px;
    font-size: 13px;
    color: var(--dim);
}
.tree {
    list-style: none;
    margin: 0;
    padding: 0;
}
.tree a {
    position: relative;
    display: flex;
    align-items: center;
    padding: 7px 0;
    font-size: 14px;
    color: var(--dim);
    transition: color 0.2s;
}
.tree a::before {
    content: "├─";
    margin-right: 10px;
    color: var(--fold-edge);
    transition: color 0.2s;
}
.tree li:last-child a::before {
    content: "└─";
}
.tree a:hover,
.tree a.on {
    color: var(--ink);
}
.tree a.on::before,
.tree a:hover::before {
    color: var(--a);
}
/* Blinking cursor after the open folder */
.tree a.on::after {
    content: "";
    width: 8px;
    height: 16px;
    margin-left: 6px;
    background: var(--a);
    animation: blink 1.1s steps(1) infinite;
}
.tree a.ext {
    color: var(--a);
}
@keyframes blink {
    50% {
        opacity: 0;
    }
}

/* ---------- Right column ---------- */
main {
    padding: 96px 0;
}
section {
    scroll-margin-top: 72px;
    margin-bottom: 136px;
}
main p {
    margin: 0 0 16px;
}
main p b,
.hl {
    color: var(--ink);
    font-weight: 500;
}

/* Section headings as folder tabs */
.tab {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    margin: 0 0 32px;
    font: 500 13px/1 var(--f-mono);
    color: var(--ink);
}
.tab::after {
    content: "";
    order: 1;
    flex: 1;
    border-bottom: 1px solid var(--fold-edge);
}
.tab-label {
    position: relative;
    padding: 9px 16px 8px 14px;
    background: var(--fold-back);
    border: 1px solid var(--fold-edge);
    border-bottom: 0;
    border-radius: 8px 8px 0 0;
    margin-bottom: -1px;
    margin-right: -12px;
}
.tab-label::before {
    content: "";
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 8px;
    border-radius: 2px;
    background: var(--a);
    vertical-align: 1px;
}
.tab-label i {
    font-style: normal;
    color: var(--dim);
}

/* Shared item bits */
.date {
    font: 500 12px/1.5 var(--f-mono);
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: var(--dim);
    padding-top: 3px;
}
.sub {
    color: var(--dim);
    font-size: 15px;
}
.pts {
    margin: 8px 0 0;
    padding-left: 18px;
    font-size: 14px;
}
.more {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 48px;
    font-weight: 600;
    color: var(--ink);
}
.more:hover {
    color: var(--a);
}
.more:hover .arr {
    transform: translateX(4px);
}

/* Stack */
.stackgrid {
    display: grid;
    gap: 22px;
}
.stackgrid h3 {
    margin: 0 0 2px;
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
}

/* ---------- Experience timeline ---------- */
.timeline {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0 0 0 36px;
    display: grid;
    gap: 44px;
}
.timeline::before,
.timeline::after {
    content: "";
    position: absolute;
    left: 6px;
    top: 8px;
    bottom: 0;
    width: 2px;
    border-radius: 2px;
}
.timeline::before {
    background: var(--line);
}
.timeline::after {
    background: linear-gradient(var(--a), color-mix(in srgb, var(--a) 40%, transparent));
    transform-origin: top;
    transform: scaleY(var(--p, 0));
    transition: transform 0.15s linear;
}
.job {
    position: relative;
    display: grid;
    grid-template-columns: 128px minmax(0, 1fr);
    gap: 8px 24px;
}
.job::before {
    content: "";
    position: absolute;
    left: -36px;
    top: 4px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid var(--fold-edge);
    background: var(--bg);
    transition:
        border-color 0.3s,
        background 0.3s,
        box-shadow 0.3s;
}
.job.lit::before {
    border-color: var(--a);
    background: var(--a);
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--a) 18%, transparent);
}
.job h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--ink);
}
.job p {
    font-size: 14px;
    margin: 8px 0 0;
}

/* ---------- Projects as files in a folder ---------- */
.files {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 56px;
}
.file {
    position: relative;
    display: grid;
    padding-top: 30px;
    isolation: isolate;
}
.file-back {
    position: absolute;
    inset: 30px 0 40px;
    z-index: -1;
    background: var(--fold-back);
    border: 1px solid var(--fold-edge);
    border-radius: 0 12px 12px 12px;
}
.file-tab {
    position: absolute;
    left: -1px;
    bottom: 100%;
    max-width: 70%;
    padding: 7px 18px 6px 14px;
    background: var(--fold-back);
    border: 1px solid var(--fold-edge);
    border-bottom: 0;
    border-radius: 8px 10px 0 0;
    font: 500 12px/1.2 var(--f-mono);
    color: var(--dim);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color 0.3s;
}
.sheet {
    margin: 18px 18px 0;
    border-radius: 8px 8px 0 0;
    overflow: hidden;
    background: var(--fold-front);
    box-shadow: 0 10px 30px -12px rgba(2, 6, 23, 0.45);
    transition: transform 0.5s var(--ease-out);
}
.chrome {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 26px;
    padding: 0 10px;
    background: var(--chrome);
}
.chrome i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--fold-edge);
}
.chrome span {
    margin-left: 8px;
    font: 11px/1 var(--f-mono);
    color: var(--dim);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.sheet img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: top;
    background: var(--chrome);
}
.file-front {
    position: relative;
    margin-top: -64px;
    padding: 22px 24px 24px;
    background: var(--fold-front);
    border: 1px solid var(--fold-edge);
    border-radius: 12px;
    box-shadow:
        inset 0 1.5px 0 rgba(255, 255, 255, 0.06),
        0 -14px 30px -12px rgba(2, 6, 23, 0.5);
    transform-origin: bottom center;
    transition: transform 0.5s var(--ease-out);
}
.file-front h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.25;
    color: var(--ink);
    transition: color 0.2s;
}
.file-hit {
    position: absolute;
    inset: 0;
    z-index: 3;
    border-radius: 12px;
}
.file-front p {
    font-size: 14px;
    margin: 8px 0 0;
}
.file:hover .sheet,
.file:focus-within .sheet {
    transform: translateY(-18px) rotate(-0.8deg);
}
.file:hover .file-front,
.file:focus-within .file-front {
    transform: perspective(900px) rotateX(6deg);
}
.file:hover h3,
.file:focus-within h3,
.file:hover .file-tab,
.file:focus-within .file-tab {
    color: var(--a);
}
.file:hover .arr {
    transform: translate(3px, -3px);
}

/* ---------- Case study, certifications ---------- */
.case-label {
    margin-bottom: 6px;
}
.case-title {
    color: var(--ink);
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.2;
    margin: 0 0 12px;
}
.flow {
    list-style: none;
    margin: 20px 0 0;
    padding: 0;
    counter-reset: s;
    display: grid;
    gap: 12px;
}
.flow li {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    gap: 12px;
    font-size: 14px;
}
.flow li::before {
    counter-increment: s;
    content: counter(s, decimal-leading-zero);
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 1px solid var(--a);
    color: var(--a);
    font: 600 11px/1 var(--f-mono);
    display: grid;
    place-items: center;
}
.flow b {
    color: var(--ink);
    font-weight: 500;
}

.list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 48px;
}
.item {
    position: relative;
    display: grid;
    grid-template-columns: 128px minmax(0, 1fr);
    gap: 16px 24px;
}
.item::before {
    content: "";
    position: absolute;
    inset: -16px -24px;
    border-radius: 8px;
    transition: background 0.2s;
    z-index: -1;
}
.item h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.35;
    color: var(--ink);
}
.item h3 a::after {
    content: "";
    position: absolute;
    inset: -16px -24px;
}
.item:hover::before {
    background: var(--card);
}
.item:hover h3,
.item:focus-within h3 {
    color: var(--a);
}
.item:hover .arr {
    transform: translate(3px, -3px);
}

/* Footer */
.foot {
    font-size: 13px;
    color: var(--dim);
    max-width: 28rem;
}
.foot a {
    color: var(--mute);
    text-decoration: underline;
    text-underline-offset: 3px;
}
.foot a:hover {
    color: var(--a);
}

/* ---------- Responsive ---------- */
@media (max-width: 1023px) {
    .grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
    }
    .left {
        position: static;
        height: auto;
        padding: 64px 0 0;
    }
    nav {
        display: none;
    }
    .left :deep(.social) {
        margin-top: 32px;
    }
    main {
        padding: 64px 0;
    }
    section {
        margin-bottom: 96px;
    }
    /* Tabs stick to the top while you scroll their section */
    .tab {
        position: sticky;
        top: 0;
        z-index: 5;
        margin: 0 -24px 28px;
        padding: 14px 24px 0;
        background: color-mix(in srgb, var(--bg) 94%, transparent);
        backdrop-filter: blur(8px);
    }
    .spot {
        display: none;
    }
}
@media (max-width: 600px) {
    .job,
    .item {
        grid-template-columns: minmax(0, 1fr);
        gap: 6px;
    }
    .timeline {
        padding-left: 30px;
    }
    .job::before {
        left: -30px;
    }
    .sheet {
        margin: 14px 12px 0;
    }
    .file-front {
        margin-top: -40px;
        padding: 18px;
    }
    .file-back {
        bottom: 30px;
    }
}
@media (prefers-reduced-motion: reduce) {
    .tree a.on::after {
        animation: none;
    }
    .file:hover .sheet,
    .file:focus-within .sheet,
    .file:hover .file-front,
    .file:focus-within .file-front {
        transform: none;
    }
}
</style>
