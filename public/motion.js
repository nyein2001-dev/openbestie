"use strict";
const root = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = window.matchMedia("(max-width: 430px)").matches;
if ("IntersectionObserver" in window) {
    root.classList.add("js");
    const reveals = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting)
                continue;
            entry.target.classList.add("is-in");
            reveals.unobserve(entry.target);
        }
    }, { threshold: 0.18 });
    for (const node of document.querySelectorAll(".reveal"))
        reveals.observe(node);
}
document.addEventListener("visibilitychange", () => {
    root.classList.toggle("tab-hidden", document.hidden);
});
const story = document.querySelector(".story");
const control = story?.querySelector(".story-control");
const stage = story?.querySelector(".story-stage");
if (story instanceof HTMLElement && control instanceof HTMLButtonElement && stage instanceof HTMLElement) {
    const limit = narrow ? 1 : 3;
    let runs = 0;
    const label = (text, pressed) => {
        control.textContent = text;
        control.setAttribute("aria-pressed", pressed ? "true" : "false");
    };
    const running = () => story.classList.contains("is-run") && !story.classList.contains("is-paused");
    const pause = () => {
        if (!story.classList.contains("is-run"))
            return;
        story.classList.add("is-paused");
        label("Play", false);
    };
    const play = () => {
        if (runs >= limit)
            runs = 0;
        story.classList.remove("is-run");
        void story.offsetWidth;
        story.classList.remove("is-paused");
        story.classList.add("is-run");
        label("Pause", true);
    };
    stage.addEventListener("animationend", (event) => {
        if (event.target !== stage || event.animationName !== "story-clock")
            return;
        runs += 1;
        story.classList.remove("is-run", "is-paused");
        const again = !reduced && runs < limit && story.classList.contains("is-visible") && !document.hidden;
        label(runs >= limit ? "Replay" : "Play", false);
        if (again)
            play();
    });
    control.addEventListener("click", () => {
        if (running())
            pause();
        else
            play();
    });
    const watch = new IntersectionObserver((entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        story.classList.toggle("is-visible", visible);
        if (!visible)
            pause();
        else if (!reduced && runs < limit && !running())
            play();
    }, { threshold: 0.4 });
    watch.observe(story);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden)
            pause();
    });
}
const videos = [...document.querySelectorAll("video")];
const active = new Set();
for (const video of videos) {
    video.addEventListener("play", () => {
        active.add(video);
        if (active.size > 2) {
            for (const other of active) {
                if (other !== video) {
                    other.pause();
                    break;
                }
            }
        }
    });
    video.addEventListener("pause", () => active.delete(video));
    const seen = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting))
            video.pause();
    }, { threshold: 0.35 });
    seen.observe(video);
}
