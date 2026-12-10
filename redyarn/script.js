const viewport = document.querySelector(".game-viewport");
const board = document.querySelector("#canvas");
const movementControls = document.querySelector(".movement-controls");
const directionButtons = document.querySelectorAll(".direction-button");
const yarnButton = document.querySelector(".yarn-button");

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
    cameraX = Math.max(0, Math.min(cameraX, board.width - viewport.clientWidth));
    cameraY = Math.max(0, Math.min(cameraY, board.height - viewport.clientHeight));
}

function updateDirectionButtons() {
    const maxX = Math.max(0, board.width - viewport.clientWidth);
    const maxY = Math.max(0, board.height - viewport.clientHeight);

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
    board.style.transform = `translate3d(${-cameraX}px, ${-cameraY}px, 0)`;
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

function toggleYarnMode() {
    const isActive = yarnButton.getAttribute("aria-pressed") === "true";
    yarnButton.setAttribute("aria-pressed", String(!isActive));
}

yarnButton.addEventListener("click", toggleYarnMode);

renderCamera();
window.requestAnimationFrame(animateMovement);