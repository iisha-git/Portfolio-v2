const icons = document.querySelectorAll(".social-rail a");
const rail = document.querySelector(".social-rail");
const dot = document.querySelector(".rail-dot");

if (rail && dot) {
    const line = document.querySelector(".rail-line");
    const title = document.querySelector(".rail-title");
    let pending = [];

    function later(fn, ms) {
        pending.push(setTimeout(fn, ms));
    }

    // Replays the intro. Timers from an earlier run are cancelled first so a
    // quick second hover cannot hide icons that the first run still has queued.
    function playRailAnimation() {
        pending.forEach(clearTimeout);
        pending = [];

        rail.classList.add("animate");
        line?.classList.remove("show-line");
        title?.classList.remove("show-title");
        icons.forEach(icon => icon.classList.remove("show-icon"));

        later(() => line?.classList.add("show-line"), 700);
        later(() => title?.classList.add("show-title"), 950);
        icons.forEach((icon, i) => {
            later(() => icon.classList.add("show-icon"), 1150 + i * 150);
        });
        later(() => rail.classList.remove("animate"), 1700);
    }

    let railTriggered = false;
    let idleTimer = 0;

    // One timer per movement instead of a timer that ticks every second for the
    // life of the page, so an idle tab stops waking up.
    function armIdleReset() {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => { railTriggered = false; }, 8000);
    }

    setTimeout(() => {
        document.addEventListener("mousemove", () => {
            if (!railTriggered) {
                railTriggered = true;
                playRailAnimation();
            }
            armIdleReset();
        });
    }, 2000);

    dot.addEventListener("mouseenter", () => {
        rail.classList.remove("animate");
        void rail.offsetWidth;
        playRailAnimation();
    });
}
