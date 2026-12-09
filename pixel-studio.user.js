
// ==UserScript==
// @name         Pixel Studio Click Counter
// @namespace    PixelStudio
// @version      1.0
// @description  Stylish FPS click counter
// @match        *://*/*
// @grant        none
// ==/UserScript==

(() => {
    "use strict";

    const style = document.createElement("style");
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800&display=swap');

        #ps-panel {
            position: fixed;
            top: 100px;
            right: 20px;
            width: 150px;
            padding: 13px;
            background: rgba(8,8,8,.96);
            border: 1px solid #29202f;
            border-radius: 13px;
            color: white;
            font-family: Raleway, sans-serif;
            z-index: 2147483647;
            box-shadow: 0 8px 30px #0009;
            user-select: none;
        }

        #ps-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 10px;
            border-bottom: 1px solid #29202f;
            cursor: move;
        }

        #ps-title {
            font-size: 13px;
            font-weight: 800;
        }

        #ps-title span {
            color: #a855f7;
        }

        #ps-close {
            color: #888;
            background: none;
            border: 0;
            font-size: 17px;
            cursor: pointer;
        }

        .ps-label {
            color: #888;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 1px;
            margin-top: 12px;
        }

        .ps-value {
            font-size: 29px;
            font-weight: 800;
            margin-top: 2px;
        }

        #ps-cps {
            color: #c084fc;
        }

        .ps-value small {
            font-size: 10px;
            color: #a855f7;
        }

        #ps-reset {
            width: 100%;
            margin-top: 13px;
            padding: 8px;
            border: 1px solid #7133a4;
            border-radius: 7px;
            background: #1b1025;
            color: #c084fc;
            font-family: inherit;
            font-size: 10px;
            font-weight: 700;
            cursor: pointer;
        }

        #ps-reset:hover {
            background: #a855f7;
            color: white;
        }

        #ps-toggle {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 2147483647;
            padding: 9px 12px;
            border: 1px solid #7133a4;
            border-radius: 9px;
            background: #080808;
            color: #c084fc;
            font: 700 11px Raleway, sans-serif;
            cursor: pointer;
        }
    `;

    document.head.appendChild(style);

    const panel = document.createElement("div");
    panel.id = "ps-panel";

    panel.innerHTML = `
        <div id="ps-header">
            <div id="ps-title">PIXEL <span>STUDIO.</span></div>
            <button id="ps-close">×</button>
        </div>
        <div class="ps-label">TOTAL CLICKS</div>
        <div class="ps-value" id="ps-clicks">0</div>
        <div class="ps-label">CLICKS PER SECOND</div>
        <div class="ps-value" id="ps-cps">0.0 <small>CPS</small></div>
        <button id="ps-reset">↻ RESET</button>
    `;

    const toggle = document.createElement("button");
    toggle.id = "ps-toggle";
    toggle.textContent = "PS";

    document.body.appendChild(panel);
    document.body.appendChild(toggle);

    let clicks = 0;
    let clickTimes = [];

    const clicksDisplay = panel.querySelector("#ps-clicks");
    const cpsDisplay = panel.querySelector("#ps-cps");

    document.addEventListener("mousedown", (event) => {
        if (event.button !== 0 && event.button !== 2) return;

        if (panel.contains(event.target) || toggle.contains(event.target)) return;

        clicks++;
        clickTimes.push(Date.now());

        clicksDisplay.textContent = clicks.toLocaleString();
    }, true);

    document.addEventListener("contextmenu", (event) => {
        if (!panel.contains(event.target) && !toggle.contains(event.target)) {
            event.preventDefault();
        }
    });

    setInterval(() => {
        const now = Date.now();
        clickTimes = clickTimes.filter(time => now - time < 1000);

        cpsDisplay.innerHTML =
            clickTimes.length.toFixed(1) + " <small>CPS</small>";
    }, 100);

    panel.querySelector("#ps-reset").addEventListener("click", () => {
        clicks = 0;
        clickTimes = [];
        clicksDisplay.textContent = "0";
        cpsDisplay.innerHTML = '0.0 <small>CPS</small>';
    });

    panel.querySelector("#ps-close").addEventListener("click", () => {
        panel.style.display = "none";
        toggle.style.display = "block";
    });

    toggle.addEventListener("click", () => {
        panel.style.display = "block";
        toggle.style.display = "none";
    });

    toggle.style.display = "none";

    const header = panel.querySelector("#ps-header");
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.addEventListener("mousedown", (event) => {
        if (event.target.id === "ps-close") return;

        dragging = true;
        const rect = panel.getBoundingClientRect();

        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;
        panel.style.right = "auto";
    });

    document.addEventListener("mousemove", (event) => {
        if (!dragging) return;

        panel.style.left = (event.clientX - offsetX) + "px";
        panel.style.top = (event.clientY - offsetY) + "px";
    });

    document.addEventListener("mouseup", () => {
        dragging = false;
    });

})();
