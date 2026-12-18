
(() => {
    const section = document.querySelector(".brand-scroll");

    if (!section) return;

    const stage = section.querySelector(".brand-scroll-stage");
    const track = section.querySelector(".brand-scroll-track");
    const cards = [...section.querySelectorAll(".brand-scroll-card")];
    const outro = section.querySelector(".brand-scroll-outro");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let scrollDistance = 0;
    let totalTravel = 0;
    let ticking = false;

    const clamp = (value, min, max) =>
        Math.min(Math.max(value, min), max);

    function setup() {

        if (reducedMotion.matches || window.innerHeight < 500) {
            section.classList.remove("is-scroll-ready", "is-outro");
            section.style.height = "";
            outro.inert = false;
            return;
        }

        section.classList.add("is-scroll-ready");

        // Full distance from right to left
        totalTravel =
            stage.clientWidth + track.scrollWidth + 80;

        // Control scrolling speed
        scrollDistance = totalTravel * 0.95;

        // Keep the section pinned during the animation
        section.style.height =
            `${stage.offsetHeight + scrollDistance}px`;

        animate();
    }

    function animate() {

        ticking = false;

        if (!section.classList.contains("is-scroll-ready")) return;

        const rect = section.getBoundingClientRect();

        const stickyTop =
            parseFloat(getComputedStyle(stage).top) || 0;

        // Overall vertical scroll progress
        const progress = clamp(
            (stickyTop - rect.top) / scrollDistance,
            0,
            1
        );

        // Small pause before and after card movement
        const movement = clamp(
            (progress - 0.04) / 0.92,
            0,
            1
        );

        // Move cards from the right edge to the left edge
        const x =
            stage.clientWidth + 40 -
            movement * totalTravel;

        track.style.setProperty("--track-x", `${x}px`);

        cards.forEach((card, index) => {

            const center =
                x + card.offsetLeft + card.offsetWidth / 2;

            // Tilt when entering from the right
            const entry = clamp(
                (center - stage.clientWidth * 0.55) /
                (stage.clientWidth * 0.5),
                0,
                1
            );

            const direction = index % 2 === 0 ? -1 : 1;

            const rotation = entry * direction * 14;

            const verticalOffset = entry * direction * 115;

            card.style.setProperty(
                "--tilt",
                `${rotation}deg`
            );

            card.style.setProperty(
                "--lift",
                `${verticalOffset}px`
            );

        });

        // Reveal the final heading behind the cards
        const showOutro = progress > 0.65;

        section.classList.toggle("is-outro", showOutro);

        outro.inert = !showOutro;
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(animate);
        }
    }

    window.addEventListener("scroll", onScroll, {
        passive: true
    });

    window.addEventListener("resize", setup);

    reducedMotion.addEventListener("change", setup);

    setup();

})();
