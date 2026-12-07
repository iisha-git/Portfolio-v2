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
    let lastMove = Date.now();

    setTimeout(() => {
        document.addEventListener("mousemove", () => {
            lastMove = Date.now();
            if (railTriggered) return;
            railTriggered = true;
            playRailAnimation();
        });
    }, 2000);

    setInterval(() => {
        if (Date.now() - lastMove > 8000) {
            railTriggered = false;
        }
    }, 1000);

    dot.addEventListener("mouseenter", () => {
        rail.classList.remove("animate");
        void rail.offsetWidth;
        playRailAnimation();
    });
}
