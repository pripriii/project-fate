// ======================================================
// CUSTOM CURSOR
// ======================================================

const cursor = document.getElementById("custom-cursor");

let mouseX = 0;
let mouseY = 0;
const offsetX = 40;
const offsetY = 40;


document.addEventListener("mousemove", (e) => {
    // UPDATE POSITION
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});


 // HOVER
document.querySelectorAll("a, button").forEach(el => {
	el.addEventListener("mouseenter", () => {
		cursor.style.background = "url('images/pointer.png') no-repeat center";
		cursor.style.backgroundSize = "contain";
	});

	el.addEventListener("mouseleave", () => {
		cursor.style.background = "url('images/cursor.png') no-repeat center";
		cursor.style.backgroundSize = "contain";
	});
});

// CLICK
document.addEventListener("mousedown", () => {
	cursor.style.background = "url('images/click.png') no-repeat center";
	cursor.style.backgroundSize = "contain";
});
	
document.addEventListener("mouseup", () => {
	cursor.style.background = "url('images/cursor.png') no-repeat center";
	cursor.style.backgroundSize = "contain";
	});
