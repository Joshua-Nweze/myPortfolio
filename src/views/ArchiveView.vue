<template>
    <div class="archive-page" aria-label="Project archive">
        <RouterLink class="ahome" to="/">← {{ profile.name }}</RouterLink>

        <div class="astage">
            <div class="folder" role="img" aria-label="Folder labelled Archive">
                <div class="f-back"></div>
                <div class="f-tab"></div>
                <svg
                    class="f-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    aria-hidden="true"
                >
                    <path d="M6 6l12 12M18 8v10H8" />
                </svg>
                <div class="f-front">
                    <p class="f-word">Archive</p>
                </div>
            </div>
        </div>

        <div class="alist">
            <h1>All projects</h1>
            <table>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Project</th>
                        <th class="hide-m">Built with</th>
                        <th>Link</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="r in archive" :key="r.title">
                        <td class="y">{{ r.year }}</td>
                        <td class="n">{{ r.title }}</td>
                        <td class="hide-m"><ChipList :items="r.tech" /></td>
                        <td>
                            <a
                                v-if="r.link"
                                :href="r.link"
                                target="_blank"
                                rel="noopener noreferrer"
                                >{{ host(r.link) }} ↗</a
                            >
                            <span v-else>—</span>
                        </td>
                    </tr>
                </tbody>
            </table>
            <RouterLink class="back" :to="{ path: '/', hash: '#projects' }"
                >← Back to selected projects</RouterLink
            >
        </div>

        <footer class="afoot">
            <SocialLinks />
            <span>© {{ year }}</span>
        </footer>
    </div>
</template>

<script setup>
import ChipList from "@/components/ChipList.vue";
import SocialLinks from "@/components/SocialLinks.vue";
import { profile, archive } from "@/data/portfolio";

const year = new Date().getFullYear();
const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
</script>

<style scoped>
.archive-page {
    --gl: light-dark(rgba(15, 23, 42, 0.07), rgba(148, 163, 184, 0.08));
    min-height: 100vh;
    background-color: var(--bg);
    color: var(--mute);
    background-image:
        linear-gradient(var(--gl) 1px, transparent 1px),
        linear-gradient(90deg, var(--gl) 1px, transparent 1px);
    background-size: 64px 64px;
    background-position: center top;
}
.ahome {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin: 40px 0 0 clamp(16px, 5vw, 48px);
    min-height: 44px;
    font-weight: 600;
    font-size: 15px;
    color: var(--a);
}
.ahome:hover {
    text-decoration: underline;
}

/* Folder hero */
.astage {
    display: grid;
    place-items: center;
    padding: clamp(56px, 10vh, 110px) 16px clamp(48px, 8vh, 90px);
}
.folder {
    position: relative;
    width: min(560px, 88vw);
    aspect-ratio: 1.5;
    container-type: inline-size;
    animation: fin 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.folder:hover .f-front {
    transform: translateY(-4%) rotate(-1deg);
}
.f-back,
.f-tab,
.f-front,
.f-front::before {
    background: linear-gradient(160deg, #3b4a63, #1e293b 55%, #162033);
    box-shadow:
        inset 0 1.5px 0 rgba(255, 255, 255, 0.35),
        inset 1px 0 0 rgba(255, 255, 255, 0.12);
}
.f-back {
    position: absolute;
    left: 0;
    right: 0;
    top: 8%;
    bottom: 0;
    border-radius: 14px 0 14px 14px;
}
.f-tab {
    position: absolute;
    right: 0;
    top: 0;
    width: 34%;
    height: 14%;
    border-radius: 12px 14px 0 0;
    clip-path: inset(0 0 -2px 0);
}
.f-tab::before {
    content: "";
    position: absolute;
    left: -26px;
    bottom: 0;
    width: 30px;
    height: 60%;
    background: linear-gradient(160deg, #3b4a63, #2b3850);
    clip-path: polygon(0 100%, 100% 0, 100% 100%);
}
.f-arrow {
    position: absolute;
    left: 4%;
    top: 13%;
    width: 3.4cqw;
    color: #64748b;
}
.f-front {
    z-index: 1;
    position: absolute;
    left: 1.2%;
    right: 1.2%;
    top: 23%;
    bottom: 0;
    border-radius: 12px;
    padding: 0 6.5cqw;
    display: flex;
    align-items: center;
    transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
    box-shadow:
        inset 0 1.5px 0 rgba(255, 255, 255, 0.3),
        0 -10px 30px rgba(0, 0, 0, 0.45);
}
.f-front::before {
    content: "";
    position: absolute;
    left: 40%;
    right: 0;
    top: -6.5cqw;
    height: 7.5cqw;
    border-radius: 12px 12px 0 0;
    box-shadow: inset 0 1.5px 0 rgba(255, 255, 255, 0.3);
    z-index: -1;
}
.f-front::after {
    content: "";
    position: absolute;
    left: 34%;
    top: -6.5cqw;
    width: 7cqw;
    height: 6.6cqw;
    background: #2b3850;
    clip-path: polygon(0 100%, 100% 0, 100% 100%);
}
.f-word {
    font:
        700 18cqw/1 var(--f-display),
        sans-serif;
    letter-spacing: -0.055em;
    color: #e2e8f0;
    margin: 0;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.1);
}
@keyframes fin {
    from {
        opacity: 0;
        transform: translateY(40px) rotate(2deg);
    }
}

/* Table */
.alist {
    max-width: 960px;
    margin: 0 auto;
    padding: 0 clamp(16px, 5vw, 48px) 64px;
}
.alist h1 {
    color: var(--ink);
    font-size: clamp(24px, 3vw, 32px);
    margin: 0 0 4px;
    letter-spacing: -0.02em;
}
.alist .s {
    margin: 0 0 24px;
    color: var(--mute);
}
table {
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    border-radius: 12px;
}
th,
td {
    padding-left: 16px;
}
td a {
    color: var(--ink);
    overflow-wrap: anywhere;
}
td a:hover {
    color: var(--a);
}
.back {
    display: inline-flex;
    gap: 6px;
    color: var(--ink);
    font-weight: 600;
    font-size: 14px;
    margin-top: 20px;
}
.back:hover {
    color: var(--a);
}

.afoot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    padding: 24px clamp(16px, 5vw, 48px) 32px;
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--dim);
}
.afoot :deep(.social) {
    gap: 18px;
}

@media (max-width: 600px) {
    .f-front {
        padding-top: 10cqw;
    }
}
</style>
