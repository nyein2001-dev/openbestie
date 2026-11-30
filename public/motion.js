"use strict";
const root = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const narrow = window.matchMedia("(max-width: 430px)");
const clips = [...document.querySelectorAll("video[data-playback]")].map((video) => ({
    video,
    mode: video.dataset.playback,
    button: video.parentElement?.querySelector(".clip-control"),
    ratio: 0,
    manual: false,
    ended: false,
    blocked: false,
    requested: false,
}));
let storyCue = false;
let heroReady = document.readyState === "complete";
function syncClips() {
    const candidates = clips.filter(({ mode, ratio, manual, ended, blocked }) => {
        if (document.hidden || ended || blocked)
            return false;
        if (mode === "story")
            return storyCue;
        if (manual)
            return ratio > 0;
        return !reduced.matches && mode !== "manual" && (mode !== "hero" || heroReady) && ratio >= 0.55;
    });
    candidates.sort((a, b) => Number(b.manual) - Number(a.manual) || b.ratio - a.ratio);
    const selected = new Set(candidates.slice(0, narrow.matches ? 1 : 2));
    for (const clip of clips) {
        if (!selected.has(clip))
            clip.video.pause();
    }
    for (const clip of selected) {
        if (clip.video.paused && !clip.requested) {
            if (clip.video.dataset.poster && !clip.video.poster)
                clip.video.poster = clip.video.dataset.poster;
            clip.requested = true;
            void clip.video
                .play()
                .catch((error) => {
                if (!(error instanceof DOMException && error.name === "AbortError"))
                    clip.blocked = true;
            })
                .finally(() => {
                clip.requested = false;
            });
        }
    }
}
if ("IntersectionObserver" in window) {
    const ambient = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
            if (entry.target.hasAttribute("data-ambient")) {
                entry.target.classList.toggle("is-in", entry.isIntersecting);
                continue;
            }
            if (!entry.isIntersecting)
                continue;
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
        }
    });
    for (const node of document.querySelectorAll(".reveal, [data-ambient]"))
        ambient.observe(node);
    const visibility = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            const clip = clips.find(({ video }) => video === entry.target);
            if (!clip)
                continue;
            clip.ratio = entry.intersectionRatio;
            if (clip.ratio === 0) {
                clip.ended = false;
                clip.manual = false;
                if (clip.video.ended)
                    clip.video.currentTime = 0;
            }
        }
        syncClips();
    }, { threshold: [0, 0.01, 0.3, 0.55, 0.75, 1] });
    for (const { video } of clips)
        visibility.observe(video);
}
else {
    for (const clip of clips)
        clip.ratio = 1;
}
window.addEventListener("load", () => {
    window.setTimeout(() => {
        heroReady = true;
        syncClips();
    }, 400);
}, { once: true });
for (const clip of clips) {
    const { video, mode, button } = clip;
    const updateLabel = () => {
        const playing = !video.paused && !video.ended;
        video.classList.toggle("is-playing", playing);
        button?.classList.toggle("is-playing", playing);
        button?.setAttribute("aria-label", `${playing ? "Pause" : "Play"}: ${video.getAttribute("aria-label")}`);
    };
    const toggle = () => {
        clip.blocked = false;
        if (!video.paused && !video.ended) {
            clip.manual = false;
            clip.ended = true;
            video.pause();
        }
        else {
            clip.ended = false;
            clip.manual = true;
            clip.ratio = Math.max(clip.ratio, 0.01);
        }
        syncClips();
    };
    button?.addEventListener("click", toggle);
    if (button)
        button.hidden = false;
    video.addEventListener("playing", () => {
        video.classList.add("has-played");
        updateLabel();
    });
    video.addEventListener("pause", updateLabel);
    video.addEventListener("ended", () => {
        clip.ended = true;
        clip.manual = false;
        updateLabel();
    });
    if (mode === "manual") {
        video.addEventListener("keydown", (event) => {
            if (event.key !== " " && event.key !== "Enter")
                return;
            event.preventDefault();
            toggle();
        });
        video.closest("details")?.addEventListener("toggle", (event) => {
            if (event.currentTarget instanceof HTMLDetailsElement && !event.currentTarget.open)
                video.pause();
        });
    }
}
for (const item of document.querySelectorAll(".explode button")) {
    item.addEventListener("click", () => item.focus({ preventScroll: true }));
    item.addEventListener("keydown", (event) => {
        if (event.key === "Escape")
            item.blur();
    });
}
const story = document.querySelector(".story");
const control = story?.querySelector(".story-control");
const stage = story?.querySelector(".story-stage");
if (story instanceof HTMLElement && control instanceof HTMLButtonElement && stage instanceof HTMLElement) {
    const video = clips.find((clip) => clip.mode === "story");
    let runs = 0;
    let visible = false;
    let activated = false;
    let manual = false;
    let userPaused = false;
    let cueReached = false;
    const limit = () => (narrow.matches ? 1 : 3);
    const active = () => story.classList.contains("is-run");
    const resetVideo = () => {
        cueReached = false;
        storyCue = false;
        if (video) {
            video.video.pause();
            if (video.video.readyState > 0)
                video.video.currentTime = 0;
            video.ended = false;
        }
    };
    const update = () => {
        const play = !document.hidden &&
            !userPaused &&
            (manual || !reduced.matches) &&
            (active() ? visible || manual : activated && runs < limit());
        if (play && !active())
            story.classList.add("is-run");
        story.classList.toggle("is-paused", !play && active());
        storyCue = play && cueReached;
        control.textContent = play ? "Pause" : runs >= limit() ? "Replay" : "Play";
        syncClips();
    };
    control.hidden = false;
    control.addEventListener("click", () => {
        if (active() && !story.classList.contains("is-paused")) {
            userPaused = true;
        }
        else {
            if (runs >= limit())
                runs = 0;
            activated = true;
            manual = true;
            userPaused = false;
        }
        update();
    });
    stage.addEventListener("animationstart", (event) => {
        if (event.animationName !== "cue-video")
            return;
        cueReached = true;
        update();
    });
    stage.addEventListener("animationend", (event) => {
        if (event.target !== stage || event.animationName !== "story-clock")
            return;
        runs += 1;
        resetVideo();
        story.classList.remove("is-run", "is-paused");
        void stage.offsetWidth;
        if (reduced.matches) {
            manual = false;
            activated = false;
        }
        update();
    });
    if ("IntersectionObserver" in window) {
        const watch = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting && entry.intersectionRatio > 0;
            if (entry.intersectionRatio >= 0.4)
                activated = true;
            if (!visible) {
                manual = false;
                activated = false;
            }
            update();
        }, { threshold: [0, 0.01, 0.4] });
        watch.observe(stage);
    }
    for (const query of [reduced, narrow])
        query.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
}
document.addEventListener("visibilitychange", () => {
    root.classList.toggle("tab-hidden", document.hidden);
    syncClips();
});
