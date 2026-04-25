gsap.registerPlugin(ScrollTrigger);

// AUDIO STATES
const audioWarp = document.getElementById("audio-warp");
const audioRoom = document.getElementById("audio-room-ambience");
const audioBubbles = document.getElementById("audio-bubbles");
const audioUnplug = document.getElementById("audio-unplug");
const audioBel = document.getElementById("audio-bel");

const allAudios = [audioWarp, audioRoom, audioBubbles, audioUnplug, audioBel];

//VOLUME & LOOP
allAudios.forEach(audio => {
    if (audio) {
        audio.volume = 0;
        audio.loop = true;
    }
});

// AUDIO START WHEN FIRST SCROLL
window.addEventListener('click', () => {
    allAudios.forEach(audio => {
        if (audio) audio.play().catch(() => console.log("Audio play blocked"));
    });
}, { once: true });

// CROSSFADE HELPER FUNCTION
function createCrossfade(triggerSelector, fadeOutTrack, fadeInTrack) {
    ScrollTrigger.create({
        trigger: triggerSelector,
        start: "top bottom",
        end: "top center",
        scrub: true,
        onUpdate: (self) => {
            if (fadeOutTrack) fadeOutTrack.volume = 0.5 * (1 - self.progress);
            if (fadeInTrack) fadeInTrack.volume = 0.5 * self.progress;
        }
    });
}

// GETTING CONST LINK OF SECTIONS
const sections = document.querySelectorAll(".section");

// START AUDIO TRIGGER FROM SECTION 1-3 THEN CROSS FADE
ScrollTrigger.create({
    trigger: sections[0], // FIRST SECTION
    start: "top center",
    onEnter: () => gsap.to(audioWarp, { volume: 0.5, duration: 1 })
});

// CROSSFADE SECTIONS
createCrossfade(sections[3], audioWarp, audioRoom);
createCrossfade(sections[4], audioRoom, audioBubbles);
createCrossfade(sections[5], audioBubbles, audioUnplug);
createCrossfade(sections[6], audioUnplug, audioRoom);
createCrossfade(sections[9], audioRoom, audioBel);
createCrossfade(sections[12], audioBel, audioRoom);

// TEXT ANIMATIONS 
sections.forEach(section => {
    const elements = section.querySelectorAll("h1, p, .fate-text, .bel-text");
    gsap.from(elements, {
        opacity: 0,
        y: 40,
        filter: "blur(10px)",
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
});

// TYPEWRITER LOGIC
const endingType = localStorage.getItem("endingType");
let resultText = "Your O-man is: The Knowledge-Based O-man.";

const el = document.getElementById("oman-text");
let i = 0;
let hasRun = false;

function typeWriter() {
    if (i < resultText.length && el) {
        el.textContent += resultText.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

ScrollTrigger.create({
    trigger: "#oman-text",
    start: "top 80%",
    onEnter: () => {
        if (!hasRun) {
            typeWriter();
            hasRun = true;
        }
    }
});
