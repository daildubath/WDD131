const yarnButton = document.querySelector("#yarn-button");
const clickSound = new Audio("sounds/click.wav");
const paperGrab = new Audio("sounds/paper-grab.wav");
// const evidenceSwish = new Audio("sounds/paper-cloth-swish.wav");
const boardCanvas = document.querySelector("#canvas");
const boardLayer = document.querySelector("#board-layer");


const evidence = [
    {
        name: "Store Floorplan",
        fileName: "paperfloorplan.webp",
        alt: "Store floorplan",
        xIndex: 215,
        yIndex: 100,
        rotation: -4,
        ariaContent: ""
    },
    {
        name: "Thorne Complaint",
        fileName: "ThorneComplaint.webp",
        alt: "Thorne complaint letter",
        xIndex: 765,
        yIndex: 25,
        rotation: 2,
        ariaContent: ""
    },
    {
        name: "Arthur Vance Polaroid",
        fileName: "ArthurVancePolaroid.webp",
        alt: "Arthur Vance police photograph",
        xIndex: 50,
        yIndex: 425,
        rotation: 1,
        ariaContent: ""
    },
    {
        name: "Arthur Vance Person of Interest File",
        fileName: "Person-of-Interest-File-Arthur.webp",
        alt: "Person of interest file for Arthur Vance",
        xIndex: 1550,
        yIndex: 25,
        rotation: 3,
        ariaContent: ""
    },
    {
        name: "Evelyn Vance Person of Interest File",
        fileName: "Person-of-Interest-File-Evelyn.webp",
        alt: "Person of interest file for Evelyn Vance",
        xIndex: 2000,
        yIndex: 25,
        rotation: -1,
        ariaContent: ""
    },
    {
        name: "Gavin Holt Person of Interest File",
        fileName: "Person-of-Interest-File-Gavin.webp",
        alt: "Person of interest file for Gavin Holt",
        xIndex: 2450,
        yIndex: 25,
        rotation: 2,
        ariaContent: ""
    },
    {
        name: "Gavin Holt Polaroid",
        fileName: "GavinHoltPolaroid.webp",
        alt: "Gavin Holt police photograph",
        xIndex: 2700,
        yIndex: 125,
        rotation: -2,
        ariaContent: ""
    },
    {
        name: "Julian Mercer Person of Interest File",
        fileName: "Person-of-Interest-File-Julian.webp",
        alt: "Person of interest file for Julian Mercer",
        xIndex: 2900,
        yIndex: 25,
        rotation: -3,
        ariaContent: ""
    },
    {
        name: "Marcus Thorne Person of Interest File",
        fileName: "Person-of-Interest-File-Marcus.webp",
        alt: "Person of interest file for Marcus Thorne",
        xIndex: 3350,
        yIndex: 25,
        rotation: 1,
        ariaContent: ""
    }
];

const evidenceContainer = document.querySelector("#evidence");

function createEvidenceTemplate(item) {
    return `
        <div
            class="evidence-image tilt${item.rotation}"
            style="left: ${item.xIndex}px; top: ${item.yIndex}px;">
            <img class="pinned" src="board-images/${item.fileName}" alt="${item.alt}">
            <img class="pin" src="pins/greypin.webp" alt="">
        </div>`;
}

function renderEvidence() {
    evidenceContainer.innerHTML = evidence.map((item) => createEvidenceTemplate(item)).join("");
}

renderEvidence();

document.querySelectorAll(".pin").forEach((pin) => {
    pin.addEventListener("click", (event) => {
        event.stopPropagation();
        if (pin.src.includes("grey")) {
            pin.src = "pins/bluepin.webp";
        }
        else if (pin.src.includes("blue")) {
            pin.src = "pins/yellowpin.webp";
        }
        else if (pin.src.includes("yellow")) {
            pin.src = "pins/redpin.webp";
        }
        else if (pin.src.includes("red")) {
            pin.src = "pins/greypin.webp";
        }
        else {
            pin.src = "pins/greypin.webp";
        }
        clickSound.currentTime = 0;
        clickSound.play().catch();
    });
});


const dialog = document.querySelector("dialog");
const dialogImage = dialog.querySelector("img");
const closeButton = dialog.querySelector("#close-viewer");

evidenceContainer.addEventListener("click", async (event) => {
    if (event.target.src != undefined) {
        dialogImage.src = event.target.src.replace("optimized/board-images/", "optimized/full-images/");
        dialogImage.alt = event.target.alt;
        await dialogImage.decode().catch(() => {});
        dialog.showModal();
        paperGrab.currentTime = 0;
        paperGrab.play().catch(() => {});
    }
});

closeButton.addEventListener("click", () => {
    dialogImage.src = "",
        dialogImage.alt = "";
    dialog.close();
});

dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});


function toggleYarnMode() {
    const isActive = yarnButton.getAttribute("aria-pressed") === "true";
    yarnButton.setAttribute("aria-pressed", String(!isActive));
    clickSound.currentTime = 0;
    clickSound.play().catch();
}

yarnButton.addEventListener("click", toggleYarnMode);












// AI GENERATED MOVEMENTS BELLOW THIS POINT

const viewport = document.querySelector(".game-viewport");
const movementControls = document.querySelector(".movement-controls");
const directionButtons = movementControls.querySelectorAll(".direction-button");

const activeDirections = new Set();
const movementSpeed = 420;
const directionVectors = {
    up: { x: 0, y: -1 },
    "up-right": { x: 1, y: -1 },
    right: { x: 1, y: 0 },
    "down-right": { x: 1, y: 1 },
    down: { x: 0, y: 1 },
    "down-left": { x: -1, y: 1 },
    left: { x: -1, y: 0 },
    "up-left": { x: -1, y: -1 }
};
let cameraX = 0;
let cameraY = 0;
let previousFrameTime = 0;

movementControls.addEventListener("contextmenu", (event) => event.preventDefault());

function clampCamera() {
    cameraX = Math.max(0, Math.min(cameraX, boardCanvas.width - viewport.clientWidth));
    cameraY = Math.max(0, Math.min(cameraY, boardCanvas.height - viewport.clientHeight));
}

function updateDirectionButtons() {
    const maxX = Math.max(0, boardCanvas.width - viewport.clientWidth);
    const maxY = Math.max(0, boardCanvas.height - viewport.clientHeight);

    for (const button of directionButtons) {
        const direction = button.dataset.direction;
        const vector = directionVectors[direction];
        const nextX = Math.max(0, Math.min(cameraX + vector.x, maxX));
        const nextY = Math.max(0, Math.min(cameraY + vector.y, maxY));
        const canMove = (vector.x === 0 || nextX !== cameraX)
            && (vector.y === 0 || nextY !== cameraY);

        button.disabled = !canMove;
        if (!canMove) {
            activeDirections.delete(direction);
            button.classList.remove("is-key-pressed");
        }
    }
}

function renderCamera() {
    boardLayer.style.transform = `translate3d(${-cameraX}px, ${-cameraY}px, 0)`;
    updateDirectionButtons();
}

function moveBoard(direction, distance) {
    const button = document.querySelector(`[data-direction="${direction}"]`);
    if (button.disabled) return;

    const vector = directionVectors[direction];
    const magnitude = Math.hypot(vector.x, vector.y);
    cameraX += vector.x / magnitude * distance;
    cameraY += vector.y / magnitude * distance;
    clampCamera();
    renderCamera();
}

function animateMovement(timestamp) {
    const elapsed = previousFrameTime ? Math.min((timestamp - previousFrameTime) / 1000, 0.05) : 0;
    previousFrameTime = timestamp;

    let horizontal = 0;
    let vertical = 0;
    for (const direction of activeDirections) {
        horizontal += directionVectors[direction].x;
        vertical += directionVectors[direction].y;
    }

    const magnitude = Math.hypot(horizontal, vertical);
    if (magnitude > 0) {
        const distance = movementSpeed * elapsed / magnitude;
        cameraX += horizontal * distance;
        cameraY += vertical * distance;
        clampCamera();
        renderCamera();
    }

    window.requestAnimationFrame(animateMovement);
}

for (const button of directionButtons) {
    const direction = button.dataset.direction;

    let pointerDownAt = 0;
    button.addEventListener("pointerdown", (event) => {
        pointerDownAt = performance.now();
        button.setPointerCapture(event.pointerId);
        activeDirections.add(direction);
    });

    button.addEventListener("pointerup", () => {
        activeDirections.delete(direction);
        if (performance.now() - pointerDownAt < 120) moveBoard(direction, 64);
    });
    const stopMoving = () => activeDirections.delete(direction);
    button.addEventListener("pointercancel", stopMoving);
    button.addEventListener("lostpointercapture", stopMoving);

    button.addEventListener("click", (event) => {
        if (event.detail === 0) moveBoard(direction, 64);
    });
}

window.addEventListener("keydown", (event) => {
    const focusedElement = document.activeElement;
    const isTextEntry = focusedElement.matches("input, textarea, select") || focusedElement.isContentEditable;
    if (event.code === "Space" && !event.repeat && !focusedElement.closest("button") && !isTextEntry) {
        event.preventDefault();
        toggleYarnMode();
    }

    const direction = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right"
    }[event.key];

    if (direction) {
        event.preventDefault();
        const button = document.querySelector(`[data-direction="${direction}"]`);
        if (!button.disabled) {
            activeDirections.add(direction);
            button.classList.add("is-key-pressed");
        }
    }
});

window.addEventListener("keyup", (event) => {
    const direction = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right"
    }[event.key];

    if (direction) {
        activeDirections.delete(direction);
        document.querySelector(`[data-direction="${direction}"]`).classList.remove("is-key-pressed");
    }
});

window.addEventListener("blur", () => {
    activeDirections.clear();
    document.querySelectorAll(".is-key-pressed").forEach((button) => {
        button.classList.remove("is-key-pressed");
    });
});
window.addEventListener("resize", () => {
    clampCamera();
    renderCamera();
});

renderCamera();
window.requestAnimationFrame(animateMovement);