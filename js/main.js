// ===============================
// AUDIO SFX [STATES]
// ===============================

const a_click = document.getElementById("a_click");
const a_back = document.getElementById("a_back");

const aD_intro1 = document.getElementById("aD_intro1");
const aD_intro2 = document.getElementById("aD_intro2");
const aD_intro4 = document.getElementById("aD_intro4");
const aD_intro5 = document.getElementById("aD_intro5");
const aD_intro6 = document.getElementById("aD_intro6");
const aD_intro7 = document.getElementById("aD_intro7");
const aD_intro8 = document.getElementById("aD_intro8");
const aD_intro9 = document.getElementById("aD_intro9");
const aD_intro10 = document.getElementById("aD_intro10");

//DEFAULT SOUNDS

function playClick() {
	a_click.currentTime = 0;
	a_click.play();
}

//INTRO DIALOGUE

function play_aD_Intro1() {
	aD_intro1.currentTime = 0;
	aD_intro1.play();
}
function play_aD_Intro2() {
	aD_intro2.currentTime = 0;
	aD_intro2.play();
}
function play_aD_Intro4() {
	aD_intro4.currentTime = 0;
	aD_intro4.play();
}
function play_aD_Intro5() {
	aD_intro5.currentTime = 0;
	aD_intro5.play();
}
function play_aD_Intro6() {
	aD_intro6.currentTime = 0;
	aD_intro6.play();
}
function play_aD_Intro7() {
	aD_intro7.currentTime = 0;
	aD_intro7.play();
}
function play_aD_Intro8() {
	aD_intro8.currentTime = 0;
	aD_intro8.play();
}
function play_aD_Intro9() {
	aD_intro9.currentTime = 0;
	aD_intro9.play();
}
function play_aD_Intro10() {
	aD_intro10.currentTime = 0;
	aD_intro10.play();
}

// ===============================
// HOVER SYSTEM [ITEMS]
// ===============================

const hoverText = document.getElementById("hover-text");

document.querySelectorAll(".hotspot").forEach((el) => {
	el.addEventListener("mouseenter", () => {
		hoverText.textContent = el.dataset.desc;
	});

	el.addEventListener("mouseleave", () => {
		hoverText.textContent = "";
	});
});

// ===============================
// MENU SYSTEM
// ===============================

function toggleMenu() {
	var menu = document.getElementById("pause-overlay");

	if (menu.classList.contains("overlay-hidden")) {
		menu.classList.remove("overlay-hidden");
		menu.classList.add("overlay-visible");
	} else {
		menu.classList.remove("overlay-visible");
		menu.classList.add("overlay-hidden");
	}
}

document.getElementById("menu").addEventListener("click", toggleMenu);

function restartGame() {
	//HIDE PAUSE MENU
	toggleMenu();

	//ENSURE BACKGROUND IS MAINROOM
	$("#background").attr("src", "images/assets/main-room/main-room.png");
	$(".hotspot").hide();

	//SHOW ONLY HOTSPOTS FOR THE MAIN ROOM
	$("#stairs, #living-room").show();

	// CLEARING ANY TXT BOX
	$("#hover-text").text("");
	$("#dialogue-box").hide();
}

// ===============================
// MAIN MENU SYSTEM & LOADING SCREEN
// ===============================

const newGameBtn = document.getElementById("new-game-btn");
const loadingScreen = document.getElementById("loading-screen");
const loadText = document.getElementById("load-percentage");

newGameBtn.addEventListener("click", () => {
	playClick();
	document.getElementById("main-menu").style.display = "none";
	loadingScreen.style.display = "flex";
	startLoading();
});

function startLoading() {
	let progress = 0;
	const interval = setInterval(() => {
		progress += Math.floor(Math.random() * 2) + 1; // INCREMENTATION

		if (progress >= 100) {
			progress = 100;
			clearInterval(interval);
			setTimeout(startIntroSequence, 1500); // DELAY BEFORE LOAD
		}
		loadText.textContent = progress;
	}, 100); // SPEED
}

function startIntroSequence() {
	loadingScreen.style.display = "none";
	document.getElementById("game").style.display = "block";
	loadScene("introduction1");
}

// ===============================
// STATES
// ===============================

let currentScene = "mainRoom";
let hasBear = false;
let lockCode = [0, 0, 0];
const correctCode = [3, 1, 4];

//================================
// INVENTORY
//================================

let inventory = [];
let selectedItem = null;

const inventoryBtn = document.getElementById("inventory-btn");
const inventoryPanel = document.getElementById("inventory-panel");

inventoryBtn.addEventListener("click", () => {
	if (inventoryPanel.style.display === "flex") {
		inventoryPanel.style.display = "none";
	} else {
		inventoryPanel.style.display = "flex";
		renderInventory();
	}
});

function renderInventory() {
	const container = document.getElementById("inventory-carousel");
	container.innerHTML = "";

	inventory.forEach((item) => {
		const div = document.createElement("div");
		div.classList.add("inventory-item");

		div.innerHTML = `
			<img src="${item.img}">
			<p>${item.name}</p>
		`;

		div.onclick = () => selectItem(item);

		container.appendChild(div);
	});
}

function selectItem(item) {
	selectedItem = item;

	document.getElementById("item-name").textContent = item.name;
	document.getElementById("item-desc").textContent = item.desc;
}

const closeInventoryBtn = document.getElementById("close-inventory");

closeInventoryBtn.addEventListener("click", () => {
	inventoryPanel.style.display = "none";
});

//================================
// ITEMS
//================================

const items = {
	redKey: {
		id: "redKey",
		name: "Red Key",
		desc: "A small red key. Looks like it can open something locked.",
		img: "images/assets/items/red-key.png"
	},

	teddyBear: {
		id: "teddyBear",
		name: "Teddy Bear",
		desc: "A fluffy teddy bear.",
		img: "images/assets/items/teddy-bear.png"
	}
};

// ===============================
// SCENES
// ===============================

const scenes = {
	//===========================
	//  INTRODUCTION
	//===========================

	introduction1: {
		background: "images/assets/introduction/introduction1.png",
		dialogue:
			"For a long time, Dex was in a condition of fatigue. He was no longer able to consider his options for the future.",
		next: "introduction2"
	},

	introduction2: {
		background: "images/assets/introduction/introduction2.png",
		dialogue:
			"As he walks down the street, feeling gloomy and depressed about his life choices, he encounters a massive billboard with a message.",
		next: "introduction3"
	},

	introduction3: {
		background: "images/assets/introduction/introduction3.png",
		next: "introduction4"
	},

	introduction4: {
		background: "images/assets/introduction/introduction4.png",
		dialogue:
			"This message encourages Dex to try out the experience that Project F.A.T.E. provides. He wonders if this experience will actually help him figure out what he wants to do with his life, so he decides to ride the bus to the F.A.T.E headquarters.",
		next: "introduction5"
	},

	introduction5: {
		background: "images/assets/introduction/introduction5.png",
		dialogue: "Upon arrival, he is met with a receptionist by the name Ecco.",
		next: "introduction6"
	},

	introduction6: {
		background: "images/assets/introduction/introduction6.png",
		dialogue:
			"As they talk, Ecco hands him a card that permits him to enter one of the building's rooms and explore what Project F.A.T.E has to offer.",
		next: "introduction7"
	},

	introduction7: {
		background: "images/assets/introduction/introduction7.png",
		dialogue:
			"When Dex enters the room one of the members hands him a pill and instructs him to take the pill so that he can be brought into the simulation without harm.",
		next: "introduction8"
	},

	introduction8: {
		background: "images/assets/introduction/introduction8.png",
		dialogue:
			"Dex approves and takes the medication, hoping that this experience is genuine to the story stated on the billboard.",
		next: "introduction9"
	},

	introduction9: {
		background: "images/assets/introduction/introduction9.png",
		dialogue:
			"The effects of the drug begins to manifest immediately, and his body starts to feel tired and heavy, bringing him to Project F.A.T.E.",
		next: "introduction10"
	},

	introduction10: {
		background: "images/assets/introduction/introduction10.png",
		next: "mainRoom"
	},

	//===========================
	//  THE HOUSE
	//===========================

	mainRoom: {
		background: "images/assets/main-room/main-room.png",
		hotspots: ["stairs", "living-room"]
	},

	upstairs: {
		background: "images/assets/upstairs/upstairs.png",
		hotspots: ["upstairs-bedroom", "upstairs-stairs", "upstairs-papers", "upstairs-plant", "upstairs-bathroom"]
	},

	livingRoom: {
		background: "images/assets/living-room/living-room.png",
		hotspots: ["sofa-seat", "tv-stand"]
	},

	//===========================
	// SYKES STORY
	//===========================

	clock: {
		background: "images/assets/living-room/clock.png",
		dialogue:
			"This seat is quite comfy. Has a weird smell though, reminds me of my grandms's couch back at her house.",
		options: [
			{ text: "Get Up?", next: "livingRoom" },
			{ text: "Reminisce ?", next: "theatre" }
		]
	},

	theatre: {
		background: "images/assets/sykes/theatre.png",
		dialogue:
			"As you reminisce, you remember about the times when your grandma had brought you to various plays. It was one of the things you and your grandma used to do quite often when you spent vacation at her place. These memories transport you to a thatre. You notice theres a big box in the centre of the stage.",
		next: "sykesBox"
	},

	sykesBox: {
		background: "images/assets/sykes/sykesBox.png",
		dialogue:
			"As you come closer to the box, you notice that there is a man standing inside the box through its see-though glass. The box reads 'Sykes The Mime'",
		next: "pushBTN"
	},

	pushBTN: {
		background: "images/assets/sykes/openBTN.png",
		dialogue: "You notice that there is a big red button",
		options: [
			{ text: "Push The Button", next: "sykes" },
			{ text: "Stop Reminiscing ", next: "livingRoom" }
		]
	},

	sykes: {
		background: "images/assets/sykes/sykes.png",
		dialogue:
			"After pushing the red button, out comes sykes. He stands there saying nothing. Wow he's geniunely sticking to the part..",
		options: [
			{ text: "Next??", next: "sykes2" },
			{ text: "Stop Reminiscing ", next: "livingRoom" }
		]
	},

	sykes2: {
		background: "images/assets/sykes/sykes.png",
		dialogue:
			"After standing in silence for a very long time he asks through some motions if you could help him. Do you accept",
		options: [
			{ text: "Next??", next: "sykesHappy" },
			{ text: "Stop Reminiscing ", next: "livingRoom" }
		]
	},

	sykesHappy: {
		background: "images/assets/sykes/sykesHappy.png",
		dialogue: "You accept his request and he hands you a paper. It seems to have instructions",
		options: [{ text: "Next??", next: "instructions" }]
	},

	instructions: {
		background: "images/assets/sykes/instructions.png",
		options: [{ text: "Next", next: "sykesGame1" }]
	},

	sykesGame1: {
		background: "images/assets/sykes/sykesGame1.png",
		options: [
			{ text: "He Wants To Smell Her", next: "jasnaUpset1" },
			{ text: "He Wants To Speak", next: "jasna1" },
			{ text: "He Doesnt Want To Speak", next: "jasnaUpset1" }
		]
	},

	jasna1: {
		background: "images/assets/sykes/jasna2.png",
		dialogue:
			"I keep waiting for Sykes to say something, anything, but the silence continues. Maybe he's thinking, maybe he's about to speak, but he's clearly not, and it's been long enough that if he does say something, it'll sound strangely delayed, as if he had to build the sentence piece by piece, unless he simply doesn't have anything to say, which is even worse, because then what was the point of this moment? I mean, I could say anything again to fix it, but I can't think, which is absoluuuuuuuuuuutely amazing.",
		next: "sykesGame2"
	},

	sykesGame2: {
		background: "images/assets/sykes/sykesGame2.png",
		options: [
			{ text: "He Cant Speak", next: "jasna2" },
			{ text: "He Wants To Speak", next: "jasnaUpset2" },
			{ text: "He Doesnt Want To Speak", next: "jasnaUpset2" }
		]
	},

	jasna2: {
		background: "images/assets/sykes/jasna2.png",
		dialogue:
			"Can't as in physically can't or won't or doesn't trust himself to, and why say that out loud but not the actual thing he was supposed to say, unless that's the thing, which feels worse because there's definitely something there and he's just refusing to let it exist properly.",
		next: "sykesGame3"
	},

	sykesGame3: {
		background: "images/assets/sykes/sykesGame3.png",
		options: [
			{ text: "Pretty sure he's in love with her..", next: "jasna3" },
			{ text: "Why dont you just speak to her", next: "jasnaUpset3" }
		]
	},

	jasna3: {
		background: "images/assets/sykes/jasna1.png",
		dialogue:
			"Wait, what, that’s what was behind all of that, that was the thing he couldn’t say? I mean I like him, Like I really like him. He's genuine, he's super coool, he's super hot. He's-",
		options: [{ text: "What.", next: "happyhappy" }]
	},

	happyhappy: {
		background: "images/assets/sykes/happyhappy.png",
		dialogue: "Well it seems like I did a good job, Atleast theyre happy with each other.",
		options: [{ text: "Continue", next: "happyhappy2" }]
	},

	happyhappy2: {
		background: "images/assets/black-bg.png",
		onEnter: () => {
			window.location.href = "fate-end3.html";
		}
	},

	jasnaUpset1: {
		background: "images/assets/sykes/shatteredGlass.png",
		dialogue: "Uhh I don't think that was the right option..",
		options: [{ text: "Try Again", next: "sykesGame1" }]
	},

	jasnaUpset2: {
		background: "images/assets/sykes/shatteredGlass.png",
		dialogue: "Uhh I don't think that was the right option..",
		options: [{ text: "Try Again", next: "sykesGame2" }]
	},

	jasnaUpset3: {
		background: "images/assets/sykes/shatteredGlass.png",
		dialogue: "Uhh I don't think that was the right option..",
		options: [{ text: "Try Again", next: "sykesGame3" }]
	},

	bedroom: {
		background: "images/assets/bedroom/bedroom.png",
		hotspots: ["bedroom-teddy", "bedroom-bed", "bedroom-bin", "bedroom-desk", "bedroom-rug", "bedroom-wardrobe"]
	},

	bedroomDesk: {
		background: "images/assets/bedroom/bedroom-desk-closeup.png",
		hotspots: [
			"bedroom-desk-laptop",
			"bedroom-desk-paper",
			"bedroom-desk-plants",
			"bedroom-desk-vase",
			"bedroom-desk-walkie-talkie"
		]
	},

	bedroomWalkieTalkie: {
		background: "images/assets/bedroom/walkie-talkie-closeup.png",
		dialogue: "Hmm.. a walkie-talkie, I wonder if I can connect to a channel?",
		hotspots: [],
		showWTUI: true //TRIGGER UI
	},

	//===========================
	// NELSON STORY
	//===========================

	walkieTalkieCorrect: {
		background: "images/assets/bedroom/walkie-talkie-correct.png",
		dialogue: "System Connected",
		next: "WalkieTalkieCorrect2"
	},

	WalkieTalkieCorrect2: {
		background: "images/assets/black-bg.png",
		dialogue: "I'm surprised you figured it out",
		next: "nelsonSmiling"
	},

	nelsonSmiling: {
		background: "images/assets/nelson/nelsonSmiling.png",
		dialogue: "Looks like we have someone who's pretty smart. You want to take on a challenge?",
		options: [
			{ text: "Nah, I'm Good", next: "mainRoom" },
			{ text: "Who even are you?", next: "nelsonName" },
			{ text: "Sure, Why Not", next: "nelsonHappy" }
		]
	},

	nelsonName: {
		background: "images/assets/nelson/nelsonSmiling.png",
		dialogue:
			"The name is Nelson, You're probably wondering why I want to give out quests. To answer that, i've taken an interest in giving out challenges to see if I could find possible apprentices",
		next: "nelsonSmiling"
	},

	nelsonHappy: {
		background: "images/assets/nelson/nelsonSmiling.png",
		dialogue: "Awesome! I have a challenge prepared for you.",
		next: "nelsonHappy2"
	},

	nelsonHappy2: {
		background: "images/assets/nelson/nelsonSmiling.png",
		onEnter: () => {
			loadScene("nelsonLightSystemPuzzle");
		}
	},

	nelsonLightSystemPuzzle: {
		background: "images/assets/black-bg.png"
	},

	bathroom: {
		background: "images/assets/bathroom/bathroom.png",
		hotspots: ["bathroom-bathtub", "bathroom-cabinet", "bathroom-rug", "bathroom-sink", "bathroom-toilet"]
	},

	bathroomCabinetOpen: {
		background: "images/assets/bathroom/cabinetOpen.png",
		hotspots: ["cabinetOpen-notepad", "cabinetOpen-towel"]
	},

	bathroomNotepadClose: {
		background: "images/assets/bathroom/notepadClose.png",
		dialogue:
			"Hmm.. I wonder who left this notepad behind and why they left it in the bathroom cabinet of all places.",
		options: [
			{ text: "Open It?", next: "bathroomNotepadOpen" },
			{ text: "Leave It?", next: "bathroom" }
		]
	},

	bathroomNotepadOpen: {
		background: "images/assets/bathroom/notepadOpen.png",
		dialogue: "Seems like theres some sort of clue to follow? I wonder what this could be for.",
		options: [{ text: "Close Notpad?", next: "bathroomNotepadClose" }]
	},

	//===========================
	//  MIRELA STORY
	//===========================

	// ===== TEDDY CUTSCENE =====

	teddyCutscene_1: {
		background: "images/assets/bedroom/teddy-bear_s1.png",
		dialogue: "You found a teddy bear...",
		next: "teddyCutscene_2"
	},

	teddyCutscene_2: {
		background: "images/assets/bedroom/teddy-bear_s2.png",
		dialogue: "Ahh.. I remember when I first had my own toy.",
		next: "teddyCutscene_3"
	},

	teddyCutscene_3: {
		background: "images/assets/bedroom/teddy-bear_s3.png",
		dialogue: "It looks old, I wonder whos toy this is.",
		next: "teddyCutscene_4"
	},

	teddyCutscene_4: {
		background: "images/assets/bedroom/teddy-bear_s4.png",
		dialogue: "What will you do?",
		options: [
			{ text: "Take it", next: "takeBear" },
			{ text: "Leave it", next: "bedroom" }
		]
	},

	takeBear: {
		background: "images/assets/bedroom/teddy-bear_s4.png",
		dialogue: "You picked up the teddy bear.",
		onEnter: () => {
			hasBear = true;
			if (!inventory.some((i) => i.id === "teddyBear")) {
				inventory.push(items.teddyBear);
			}
		},

		next: "dexMirelaConfusion"
	},

	// ===== MEET MIRELA =====

	dexMirelaConfusion: {
		background: "images/assets/mirela/confusion.png",
		dialogue: "What... is happening...?",
		next: "mirelaWakeup1"
	},

	mirelaWakeup1: {
		background: "images/assets/mirela/mirela-wakeup1.png",
		dialogue: "Uh??",
		next: "mirelaWakeup2"
	},

	mirelaWakeup2: {
		background: "images/assets/mirela/mirela-wakeup2.png",
		dialogue: "Where am I...?",
		next: "mirelaWakeup3"
	},

	mirelaWakeup3: {
		background: "images/assets/mirela/mirela-wakeup3.png",
		dialogue: "This place feels... so strange...",
		options: [
			{ text: "Who are you?", next: "mirelaWho" },
			{ text: "Why are you alone?", next: "mirelaAlone" }
		]
	},

	mirelaWho: {
		background: "images/assets/mirela/mirela-wakeup3.png",
		dialogue: "I'm Mirela... I think...",
		next: "mirelaWakeup3"
	},

	mirelaAlone: {
		background: "images/assets/mirela/mirela-wakeup3.png",
		dialogue: "I... don't remember where everyone went... everyone is just- gone i guess.",
		options: () => {
			if (hasBear) {
				return [{ text: "Give her the teddy", next: "giveBear" }];
			} else {
				return [{ text: "Stay silent", next: "mirelaWakeup3" }];
			}
		}
	},

	giveBear: {
		background: "images/assets/mirela/mirela-give-bear.png",
		dialogue: "Oh... Whats this?",
		next: "mirelaHappyWithBear"
	},

	mirelaHappyWithBear: {
		background: "images/assets/mirela/mirela-happy-with-bear.png",
		dialogue: "OMG MY BEAR, MY BEAUTIFUL AND CUDDLY BEAR, OMG THANK YOU THANK YOU?",
		next: "mirelaNeutralWithBear"
	},

	mirelaNeutralWithBear: {
		background: "images/assets/mirela/mirela-neutral-with-bear.png",
		dialogue:
			"Now that i think about, I really don't know where my mom is. Did she leave me again? Will you help me find her?",
		options: [{ text: "I'll help you", next: "mirelaHappy" }]
	},

	mirelaHappy: {
		background: "images/assets/mirela/mirela-happy-with-bear.png",
		dialogue: "Yay, thank you, thank you so much sir!.",
		next: "mirelaWeary"
	},

	mirelaWeary: {
		background: "images/assets/mirela/dont-leave-me/dont-leave-me.gif",
		next: "dontLeaveMe"
	},

	// ===== DONT LEAVE ME =====

	dontLeaveMe: {
		background: "images/assets/mirela/dont-leave-me/dont-leave-me-test.png",
		hotspots: [
			"dlm-sofa",
			"dlm-locked-cabinet",
			"dlm-bookshelf",
			"dlm-locked-door",
			"dlm-nightstand",
			"dlm-hanging-photos"
		]
	},

	dlmLockedCabinetCloseup: {
		background: "images/assets/mirela/dont-leave-me/dlm-locked-cabinet-zoom.png",
		dialogue: "Hmm seems like the cabinet is locked, looks like you need some sort of combination to open it",
		options: [{ text: "Try Unlock?", next: "dlmLockedCabinetPadlock" }]
	},

	dlmLockedCabinetPadlock: {
		background: "images/assets/mirela/dont-leave-me/dlm-padlock.png"
	},

	cabinetOpen: {
		background: "images/assets/mirela/dont-leave-me/dlm-red-key.png",
		dialogue: "The lock clicks open! There's a red key.",
		options: [{ text: "Take Key", next: "takeRedKey" }]
	},

	takeRedKey: {
		background: "images/assets/mirela/dont-leave-me/dlm-red-key.png",
		dialogue: "You picked up the red key.",
		onEnter: () => {
			if (!inventory.some((i) => i.id === "redKey")) {
				inventory.push(items.redKey);
			}
		},
		next: "dontLeaveMe"
	},

	dlmLockedDoorCloseup: {
		background: "images/assets/mirela/dont-leave-me/dlm-locked-door-zoom.png",
		dialogue: "The door is locked.",
		options: [{ text: "Try Open Door", next: "tryDoor" }]
	},

	tryDoor: {
		background: "images/assets/mirela/dont-leave-me/dlm-locked-door-zoom.png",
		onEnter: () => {
			const hasKey = inventory.some((item) => item.id === "redKey");
			if (hasKey) {
				setTimeout(() => loadScene("doorOpen"), 50);
			}
		},
		// IF NO KEY
		dialogue: "It's locked. You need a key.",
		next: "dlmLockedDoorCloseup"
	},

	doorOpen: {
		background: "images/assets/mirela/dont-leave-me/good.gif",
		dialogue: "The key fits. The door opens...",
		next: "mirelaScaredLost"
	},

	mirelaScaredLost: {
		background: "images/assets/mirela/dont-leave-me/mirela-scared-lost.png",
		dialogue: "Dont leave me again please, I got really scared you were gone forever. I really need your help sir!",
		next: "mirelaWalkScene"
	},

	mirelaWalkScene: {
		background: "images/assets/black-bg.png",
		dialogue: "You and Mirela continue, walking to see if there is anyway of leaving this area you are.",
		next: "mirelaWalkDO"
	},

	mirelaWalkDO: {
		background: "images/assets/mirela/dont-leave-me/mirela-walk-do.png",
		dialogue: "You and Mirela end up reaching towards a dead-end with a door",
		next: "mirelaOpenDO"
	},

	mirelaOpenDO: {
		background: "images/assets/mirela/dont-leave-me/enter-do.png",
		dialogue: "As you open the door and enter the room, suddenly the lights turn off.",
		next: "mirelaDO"
	},

	mirelaDO: {
		background: "images/assets/black-png.png",
		dialogue: "Mirela frightened, holds onto your leg tightly as she fears the dark.",
		next: "mirelaDO2"
	},

	mirelaDO2: {
		background: "images/assets/black-bg.png",
		dialogue:
			"After trying to open the door to leave the room, you notice you have no choice but to find a way to turn back on the lights and escape the room.",
		next: "doctorOffice"
	},

	// ===== DOCTORS OFFICE =====

	doctorOffice: {
		background: "images/assets/mirela/doctors/doctors-office-test.png",
		hotspots: ["do-chairs", "do-family-photo", "do-hole", "do-photo", "do-plant", "do-rug", "do-sofa"]
	},

	doFamilyPhotoCloseup: {
		background: "images/assets/mirela/doctors/doctors-family-photo-zoom.png",
		dialogue: "Whoever's room this is, this must be their family photo."
	},

	doHoleCloseup: {
		background: "images/assets/mirela/doctors/doctors-office-hole-zoom.png",
		dialogue: "Jeez, can barely see anything through this hole, but it seems like it can be used as an escape.",
		options: [{ text: "Go Through Hole?", next: "mirelaHallwaySeq1" }]
	},

	// ===== HALLWAY SEQUENCE =====

	mirelaHallwaySeq1: {
		background: "images/assets/mirela/hallway/mh-hallway.png",
		dialogue: "As you go through the hole, you land in a new room. A hallway with many doors",
		next: "mirelaHallwaySeq2"
	},

	mirelaHallwaySeq2: {
		background: "images/assets/mirela/hallway/mh-hallway.png",
		dialogue: "Seems like we are going to need to pick one of these doors. Hmm... which door to choose",
		next: "mirelaHallwaySeq3"
	},

	mirelaHallwaySeq3: {
		background: "images/assets/mirela/hallway/mh-hallway.png",
		hotspots: ["mh-door1", "mh-door2", "mh-door3", "mh-door4"]
	},

	mirelaHallwayDoor1: {
		background: "images/assets/mirela/hallway/mh-door1-zoom.png",
		dialogue: "Hmm...",
		options: [
			{ text: "Pick This Door?", next: "mainRoom" },
			{ text: "Go Back?", next: "mirelaHallwaySeq2" }
		]
	},

	mirelaHallwayDoor2: {
		background: "images/assets/mirela/hallway/mh-door2-zoom.png",
		dialogue: "Hmm...",
		options: [
			{ text: "Pick This Door?", next: "mainRoom" },
			{ text: "Go Back?", next: "mirelaHallwaySeq2" }
		]
	},

	mirelaHallwayDoor3: {
		background: "images/assets/mirela/hallway/mh-door3-zoom.png",
		dialogue: "Hmm...",
		options: [
			{ text: "Pick This Door?", next: "fateComplete" },
			{ text: "Go Back?", next: "mirelaHallwaySeq2" }
		]
	},

	mirelaHallwayDoor4: {
		background: "images/assets/mirela/hallway/mh-door4-zoom.png",

		options: [
			{ text: "Pick This Door?", next: "mainRoom" },
			{ text: "Go Back?", next: "mirelaHallwaySeq2" }
		]
	},

	fateComplete: {
		background: "images/assets/fate/blur.png",
		dialogue: "Hmm... Everything feels a blur...",
		next: "fateComplete2"
	},

	fateComplete2: {
		background: "images/assets/black-bg.png",
		onEnter: () => {
			window.location.href = "fate-end1.html";
		}
	}
};

// ===============================
// CLICK SYSTEM [SPECIFIC SCENES WHEN CLICK]
// ===============================

document.getElementById("stairs").onclick = () => loadScene("upstairs");
document.getElementById("living-room").onclick = () => loadScene("livingRoom");
document.getElementById("sofa-seat").onclick = () => loadScene("clock");
document.getElementById("upstairs-bedroom").onclick = () => loadScene("bedroom");
document.getElementById("upstairs-stairs").onclick = () => loadScene("mainRoom");

//BATHROOM
document.getElementById("upstairs-bathroom").onclick = () => loadScene("bathroom");
document.getElementById("bathroom-cabinet").onclick = () => loadScene("bathroomCabinetOpen");
document.getElementById("cabinetOpen-notepad").onclick = () => loadScene("bathroomNotepadClose");

//NELSON
document.getElementById("bedroom-desk").onclick = () => loadScene("bedroomDesk");
document.getElementById("bedroom-desk-walkie-talkie").onclick = () => loadScene("bedroomWalkieTalkie");

//MIRELA
document.getElementById("bedroom-teddy").onclick = () => loadScene("teddyCutscene_1");
// DONT LEAVE ME
document.getElementById("dlm-locked-cabinet").onclick = () => loadScene("dlmLockedCabinetCloseup");
document.getElementById("dlm-locked-door").onclick = () => loadScene("dlmLockedDoorCloseup");
// DOCTORS OFFICE
document.getElementById("do-family-photo").onclick = () => loadScene("doFamilyPhotoCloseup");
document.getElementById("do-hole").onclick = () => loadScene("doHoleCloseup");
// HALLWAY SEQUENCE
document.getElementById("mh-door1").onclick = () => loadScene("mirelaHallwayDoor1");
document.getElementById("mh-door2").onclick = () => loadScene("mirelaHallwayDoor2");
document.getElementById("mh-door3").onclick = () => loadScene("mirelaHallwayDoor3");
document.getElementById("mh-door4").onclick = () => loadScene("mirelaHallwayDoor4");

// CLICK => CONTINUE
document.getElementById("scene").addEventListener("click", () => {
	const scene = scenes[currentScene];
	if (scene.next) loadScene(scene.next);
});

// ===============================
// LOAD SCENE
// ===============================

function loadScene(sceneName) {
	const scene = scenes[sceneName];
	currentScene = sceneName;

	// HIDING UI - DUE TO BREAK IN OVERLAP IN OTHER SCENES
	document.getElementById("padlock-ui").style.display = "none";

	const wtContainer = document.getElementById("wt-ui-container");
	if (wtContainer) {
		wtContainer.style.display = "none";
	}

	document.getElementById("lights-on-screen").style.display = "none";

	//SHOW UI WHEN SCENE HAS IT
	if (sceneName === "dlmLockedCabinetPadlock") {
		document.getElementById("padlock-ui").style.display = "block";
	}

	if (sceneName === "nelsonLightSystemPuzzle") {
		document.getElementById("lights-on-screen").style.display = "block";

		document.getElementById("puzzle-grid").innerHTML = "";
		new LightsOut();
	}

	const wtScene = document.getElementById("wt-scene");

	// HIDDEN BY DEFAULT
	if (wtScene) wtScene.style.display = "none";

	if (scene.showWTUI) {
		if (wtScene) wtScene.style.display = "block";
		if (wtContainer) wtContainer.style.display = "flex";
	}

	// ===============================
	// AUDIO
	// ===============================

	if (sceneName.startsWith("introduction")) {
		playClick();
	}
	if (sceneName.startsWith("mirelaEnding")) {
		playClick();
	}

	//INTRO
	const allIntroAudio = [
		aD_intro1,
		aD_intro2,
		aD_intro4,
		aD_intro5,
		aD_intro6,
		aD_intro7,
		aD_intro8,
		aD_intro9,
		aD_intro10
	];
	allIntroAudio.forEach((audio) => {
		if (audio) {
			audio.pause();
			audio.currentTime = 0;
		}
	});

	if (sceneName === "introduction1") play_aD_Intro1();
	if (sceneName === "introduction2") play_aD_Intro2();
	if (sceneName === "introduction4") play_aD_Intro4();
	if (sceneName === "introduction5") play_aD_Intro5();
	if (sceneName === "introduction6") play_aD_Intro6();
	if (sceneName === "introduction7") play_aD_Intro7();
	if (sceneName === "introduction8") play_aD_Intro8();
	if (sceneName === "introduction9") play_aD_Intro9();
	if (sceneName === "introduction10") play_aD_Intro10();

	if (scene.onEnter) scene.onEnter();

	// ===============================
	// BACKGROUND & HOTSPOTS
	// ===============================

	document.getElementById("background").src = scene.background;
	document.querySelectorAll(".hotspot").forEach((h) => (h.style.display = "none"));

	if (scene.hotspots) {
		scene.hotspots.forEach((id) => {
			document.getElementById(id).style.display = "block";
		});
	}

	const dialogueBox = document.getElementById("dialogue-box");
	const optionsBox = document.getElementById("options-box");
	const backBtn = document.getElementById("back-btn");

	dialogueBox.style.display = "none";
	dialogueBox.textContent = "";

	optionsBox.style.display = "none";
	optionsBox.innerHTML = "";

	if (scene.dialogue) {
		dialogueBox.style.display = "block";
		dialogueBox.textContent = scene.dialogue;
	}

	let options = scene.options;

	if (typeof options === "function") {
		options = options();
	}

	if (options) {
		optionsBox.style.display = "flex";

		options.forEach((option) => {
			const btn = document.createElement("div");
			btn.classList.add("option");
			btn.textContent = option.text;

			btn.onclick = (e) => {
				e.stopPropagation();

				if (option.action) {
					option.action();
				} else if (option.next) {
					loadScene(option.next);
				}
			};

			optionsBox.appendChild(btn);
		});
	}

	// ===============================
	// BACK BUTTON PARAMS
	// ===============================

	backBtn.style.display = "none";

	if (sceneName === "upstairs") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("mainRoom");
	} else if (sceneName.startsWith("livingRoom")) {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("mainRoom");
	} else if (sceneName.startsWith("bathroom")) {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("upstairs");
	} else if (sceneName.startsWith("bathroomCabinetOpen")) {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("bathroom");
	} else if (sceneName.startsWith("bathroomNotepadClose")) {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("bathroomCabinetOpen");
	} else if (sceneName.startsWith("bathroomNotepadOpen")) {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("bathroomNotepadClose");
	} else if (sceneName === "bedroom") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("upstairs");
	} else if (sceneName === "bedroomDesk") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("bedroom");
	} else if (sceneName === "bedroomWalkieTalkie") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("bedroomDesk");
	} else if (sceneName.startsWith("teddyCutscene")) {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("bedroom");
	} else if (sceneName === "dlmLockedCabinetCloseup") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("dontLeaveMe");
	} else if (sceneName === "dlmLockedCabinetPadlock") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("dontLeaveMe");
	} else if (sceneName === "dlmLockedDoorCloseup") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("dontLeaveMe");
	} else if (sceneName === "doFamilyPhotoCloseup") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("doctorOffice");
	} else if (sceneName === "doLightSystem") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("doctorOffice");
	} else if (sceneName === "doHoleCloseup") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("doctorOffice");
	} else if (sceneName === "mirelaHallwayDoor1") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("mirelaHallwaySeq3");
	} else if (sceneName === "mirelaHallwayDoor2") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("mirelaHallwaySeq3");
	} else if (sceneName === "mirelaHallwayDoor3") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("mirelaHallwaySeq3");
	} else if (sceneName === "mirelaHallwayDoor4") {
		backBtn.style.display = "block";
		backBtn.onclick = () => loadScene("mirelaHallwaySeq3");
	}
}

// ===============================
// START GAME
// ===============================

loadScene("mainRoom");

//===============================

//================================
// WALKIE-TALKIE MECHANISM
//================================

let wtFreqValues = [0, 0, 0];

function changeFreq(index, direction) {
	wtFreqValues[index] += direction;

	if (wtFreqValues[index] > 9) wtFreqValues[index] = 0;
	if (wtFreqValues[index] < 0) wtFreqValues[index] = 9;

	document.getElementById(`freq${index}`).innerText = wtFreqValues[index];
}

function checkFrequency() {
	const finalFreq = `${wtFreqValues[0]}.${wtFreqValues[1]}${wtFreqValues[2]}`;

	if (finalFreq === "4.40") {
		loadScene("walkieTalkieCorrect");
	} else {
		const dialogue = document.getElementById("dialogue-box");
		dialogue.style.display = "block";
		dialogue.innerText = "Hmm... seems like this isnt the correct frequency";
	}
}

//================================
// LIGHTS OUT MECHANISM
//================================

class LightsOut {
	constructor(size = 5) {
		this.size = size;
		this.grid = document.getElementById("puzzle-grid");
		this.moveCount = document.getElementById("move-count");
		this.victoryMessage = document.getElementById("victory-message");
		this.newPuzzleBtn = document.getElementById("new-puzzle-btn");
		this.resetBtn = document.getElementById("reset-btn");

		this.lights = [];
		this.initialState = [];
		this.moves = 0;
		this.isSolved = false;

		this.init();
		this.setupEventListeners();
	}

	init() {
		this.lights = Array(this.size * this.size).fill(false);
		this.generatePuzzle();
		this.initialState = [...this.lights];
		this.moves = 0;
		this.isSolved = false;
		this.render();
	}

	setupEventListeners() {
		if (this.newPuzzleBtn) this.newPuzzleBtn.addEventListener("click", () => this.init());
		if (this.resetBtn) this.resetBtn.addEventListener("click", () => this.reset());
	}

	generatePuzzle() {
		const numMoves = Math.floor(Math.random() * 8) + 5;
		for (let i = 0; i < numMoves; i++) {
			const randomIndex = Math.floor(Math.random() * (this.size * this.size));
			this.toggleLight(randomIndex);
		}
	}

	reset() {
		this.lights = [...this.initialState];
		this.moves = 0;
		this.isSolved = false;
		this.render();
	}

	render() {
		this.grid.innerHTML = "";
		this.moveCount.textContent = this.moves;
		this.victoryMessage.classList.remove("show");

		this.lights.forEach((isOn, index) => {
			const light = document.createElement("div");
			light.className = isOn ? "light on" : "light off";
			light.dataset.index = index;
			light.addEventListener("click", () => this.handleLightClick(index));
			this.grid.appendChild(light);
		});
	}

	handleLightClick(index) {
		if (this.isSolved) return;
		this.toggleLight(index);
		this.moves++;
		this.render();
		this.checkSolved();
	}

	toggleLight(index) {
		const row = Math.floor(index / this.size);
		const col = index % this.size;

		this.lights[index] = !this.lights[index];
		if (row > 0) this.lights[index - this.size] = !this.lights[index - this.size];
		if (row < this.size - 1) this.lights[index + this.size] = !this.lights[index + this.size];
		if (col > 0) this.lights[index - 1] = !this.lights[index - 1];
		if (col < this.size - 1) this.lights[index + 1] = !this.lights[index + 1];
	}

	checkSolved() {
		this.isSolved = this.lights.every((light) => light === true);

		if (this.isSolved) {
			this.grid.classList.add("solved");
			this.victoryMessage.classList.add("show");
			setTimeout(() => {
				this.grid.classList.remove("solved");
			}, 600);
		}
	}
}

function checkWinCondition() {
	// DEFINING ALL LIGHT SQUARES
	const allLights = document.querySelectorAll(".grid-item");

	// COLLECTING ALL LIGHTS
	const allOn = Array.from(allLights).every((light) => light.classList.contains("is-on"));

	if (allOn) {
		const winMsg = document.getElementById("victory-message");
		winMsg.style.display = "block";

		winMsg.onclick = function () {
			changeScene("nelsonTask2");
		};
	}
}

const dialogueBox = document.getElementById("dialogue-box");
const gameScreen = document.getElementById("game");
const minigameScreen = document.getElementById("lights-on-screen");

// TRIGGER FOR AFTER CLICKING NELSONHAPPY SCENE
function startMinigame() {
	minigameScreen.classList.add("active");

	document.getElementById("puzzle-grid").innerHTML = "";
	new LightsOut();
}

function exitMinigame() {
	minigameScreen.classList.remove("active");

	loadNextTask();
}

function loadNextTask() {
	dialogueBox.style.display = "block";
	dialogueBox.innerHTML = "Nelson: Pretty good, let's see if you beat the next task.";
	console.log("Next task sequence initiated.");
}

document.addEventListener("DOMContentLoaded", () => {});

//================================
// PADLOCK MECHANISM
//================================

function changeDigit(index, direction) {
	lockCode[index] += direction;

	if (lockCode[index] > 9) lockCode[index] = 0;
	if (lockCode[index] < 0) lockCode[index] = 9;

	document.getElementById("digit" + index).textContent = lockCode[index];
}

function checkCode() {
	let correct = true;

	for (let i = 0; i < lockCode.length; i++) {
		if (lockCode[i] !== correctCode[i]) {
			correct = false;
			break;
		}
	}

	if (correct) {
		loadScene("cabinetOpen");
	} else {
		document.getElementById("dialogue-box").style.display = "block";
		document.getElementById("dialogue-box").textContent = "That doesn't seem right...";
	}
}

//================================
// PHOTO CAROUSEL
//================================

// PHOTO DATA ARRAY
const mirelaPhotos = [
	{ src: "images/assets/mirela/dont-leave-me/polaroids/beach-day.png", caption: "Mirela's Summer Beach Day" },
	{ src: "images/assets/mirela/dont-leave-me/polaroids/lamron-bday.png", caption: "Lamron's 1st Birthday" },
	{ src: "images/assets/mirela/dont-leave-me/polaroids/blocks.png", caption: "Some Colourful Blocks" },
	{
		src: "images/assets/mirela/dont-leave-me/polaroids/tea-party.png",
		caption: "Mirela & Her Teddy Having A Tea Party"
	},
	{ src: "images/assets/mirela/dont-leave-me/polaroids/connect4.png", caption: "Connect 4 Win!" }
];

let currentPhotoIdx = 0;

// OPEN POPUP
document.getElementById("dlm-hanging-photos").onclick = () => {
	currentPhotoIdx = 0;
	updateCarousel();
	document.getElementById("photo-popup").style.display = "flex";
};

// UPDATE IMAGE, TEXT, AND DOTS
function updateCarousel() {
	const photo = mirelaPhotos[currentPhotoIdx];
	document.getElementById("carousel-display").src = photo.src;
	document.getElementById("carousel-caption").textContent = photo.caption;

	// DOT [ALSO SHOWCASE ACTIVE PHTOO YOU ARE ON]
	let dots = "";
	for (let i = 0; i < mirelaPhotos.length; i++) {
		dots += i === currentPhotoIdx ? "●" : "·";
	}
	document.getElementById("carousel-dots").textContent = dots;
}

// NAVIGATION BUTTONS
document.getElementById("next-photo").onclick = () => {
	currentPhotoIdx = (currentPhotoIdx + 1) % mirelaPhotos.length;
	updateCarousel();
};

document.getElementById("prev-photo").onclick = () => {
	currentPhotoIdx = (currentPhotoIdx - 1 + mirelaPhotos.length) % mirelaPhotos.length;
	updateCarousel();
};

// CLOSE POPUP (BACK BUTTON)
document.getElementById("close-photo-popup").onclick = () => {
	document.getElementById("photo-popup").style.display = "none";
};
