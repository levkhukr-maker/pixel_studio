
// ==UserScript==
// @name         PIXEL STUDIO MENU
// @namespace    pixel-studio
// @version      1.2
// @description  CPS and FPS counter by levkhukr-maker
// @author       levkhukr-maker
// @match        *://*/*
// @grant        none
// ==/UserScript==

(() => {
    "use strict";

    if (window.__PIXEL_STUDIO_MENU__) return;
    window.__PIXEL_STUDIO_MENU__ = true;

    const style = document.createElement("style");
    style.textContent = `
        #pixel-studio-menu {
            position: fixed;
            top: 90px;
            right: 18px;
            z-index: 2147483647;
            width: 150px;
            padding: 12px;
            color: #f5f3fa;
            background: #0b0b12;
            border: 1px solid #a855f7;
            border-radius: 12px;
            box-shadow: 0 8px 30px rgba(0,0,0,.45);
            font-family: Arial, sans-serif;
            user-select: none;
        }

        #pixel-studio-menu * {
            box-sizing: border-box;
        }

        #pixel-studio-menu .ps-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: 9px;
            border-bottom: 1px solid #292033;
            color: #c084fc;
            font-size: 11px;
            font-weight: 900;
            letter-spacing: 1px;
        }

        #pixel-studio-menu .ps-stat {
            margin-top: 12px;
            padding: 9px;
            background: #15131d;
            border-radius: 8px;
        }

        #pixel-studio-menu .ps-label {
            display: block;
            color: #aaa3b8;
            font-size: 9px;
            letter-spacing: 1px;
        }

        #pixel-studio-menu .ps-value {
            display: block;
            margin-top: 4px;
            color: #c084fc;
            font-size: 25px;
            font-weight: 900;
        }

        #pixel-studio-menu button {
            width: 100%;
            margin-top: 10px;
            padding: 8px;
            color: white;
            background: #9333ea;
            border: 0;
            border-radius: 7px;
            font-size: 10px;
            font-weight: 800;
            cursor: pointer;
        }

        #pixel-studio-menu button:hover {
            background: #a855f7;
        }

        #pixel-studio-menu .ps-footer {
            margin-top: 10px;
            color: #777184;
            text-align: center;
            font-size: 8px;
        }

        #pixel-studio-toggle {
            position: fixed;
            top: 48px;
            right: 18px;
            z-index: 2147483647;
            width: 34px;
            height: 34px;
            color: white;
            background: #9333ea;
            border: 1px solid #c084fc;
            border-radius: 10px;
            font-size: 16px;
            cursor: pointer;
        }

        #pixel-studio-menu.ps-hidden {
            display: none;
        }
    `;

    document.head.appendChild(style);

    const toggle = document.createElement("button");
    toggle.id = "pixel-studio-toggle";
    toggle.textContent = "✦";
    toggle.title = "PIXEL STUDIO MENU";

    const menu = document.createElement("div");
    menu.id = "pixel-studio-menu";

    menu.innerHTML = `
        <div class="ps-header">
            <span>PIXEL STUDIO</span>
            <span>✦</span>
        </div>

        <div class="ps-stat">
            <span class="ps-label">CLICKS PER SECOND</span>
            <strong class="ps-value" id="ps-cps">0</strong>
        </div>

        <div class="ps-stat">
            <span class="ps-label">FRAMES PER SECOND</span>
            <strong class="ps-value" id="ps-fps">0</strong>
        </div>

        <button id="ps-reset">RESET CPS</button>
        <div class="ps-footer">by levkhukr-maker</div>
    `;

    document.body.appendChild(toggle);
    document.body.appendChild(menu);

    toggle.addEventListener("click", () => {
        menu.classList.toggle("ps-hidden");
    });

    const cpsDisplay = menu.querySelector("#ps-cps");
    const fpsDisplay = menu.querySelector("#ps-fps");
    const resetButton = menu.querySelector("#ps-reset");

    let clicks = [];
    let frameCount = 0;
    let lastFrameUpdate = performance.now();

    document.addEventListener("mousedown", event => {
        if (event.button !== 0) return;

        const now = Date.now();
        clicks.push(now);
        clicks = clicks.filter(time => now - time < 1000);

        cpsDisplay.textContent = clicks.length;
    });

    resetButton.addEventListener("click", () => {
        clicks = [];
        cpsDisplay.textContent = "0";
    });

    setInterval(() => {
        const now = Date.now();
        clicks = clicks.filter(time => now - time < 1000);
        cpsDisplay.textContent = clicks.length;
    }, 100);

    function countFrames(now) {
        frameCount++;

        if (now - lastFrameUpdate >= 1000) {
            fpsDisplay.textContent = frameCount;
            frameCount = 0;
            lastFrameUpdate = now;
        }

        requestAnimationFrame(countFrames);
    }

    requestAnimationFrame(countFrames);
})();
