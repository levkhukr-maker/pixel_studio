
// ==UserScript==
// @name         PIXEL STUDIO MENU
// @namespace    pixel-studio
// @version      1.2
// @description  CPS and FPS counter by levkhukr-maker
// @author       levkhukr-maker
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function () {
    "use strict";

    if (window.top !== window.self) return;
    if (document.getElementById("pixel-studio-menu")) return;

    const style = document.createElement("style");
    style.textContent = `
        #pixel-studio-menu {
            position: fixed;
            top: 90px;
            right: 20px;
            width: 150px;
            padding: 12px;
            background: #080808;
            color: white;
            border: 1px solid #a855f7;
            border-radius: 12px;
            font-family: Raleway, Arial, sans-serif;
            z-index: 999999;
            box-shadow: 0 0 20px #a855f733;
        }

        #pixel-studio-menu * {
            box-sizing: border-box;
        }

        #pixel-studio-menu .ps-title {
            font-size: 14px;
            font-weight: 800;
            text-align: center;
            margin-bottom: 12px;
            color: #c084fc;
            letter-spacing: 1px;
        }

        #pixel-studio-menu .ps-stat {
            background: #111;
            border: 1px solid #252525;
            border-radius: 8px;
            padding: 9px;
            margin-bottom: 8px;
            font-size: 12px;
            display: flex;
            justify-content: space-between;
        }

        #pixel-studio-menu .ps-value {
            color: #c084fc;
            font-weight: bold;
        }

        #pixel-studio-menu button {
            width: 100%;
            border: none;
            border-radius: 7px;
            padding: 8px;
            background: #a855f7;
            color: white;
            font-weight: bold;
            cursor: pointer;
            font-size: 11px;
        }

        #pixel-studio-menu button:hover {
            background: #9333ea;
        }

        #pixel-studio-toggle {
            position: fixed;
            top: 48px;
            right: 20px;
            width: 34px;
            height: 34px;
            border: 1px solid #a855f7;
            border-radius: 10px;
            background: #080808;
            color: #c084fc;
            font-size: 18px;
            cursor: pointer;
            z-index: 1000000;
        }

        #pixel-studio-footer {
            text-align: center;
            color: #777;
            font-size: 9px;
            margin-top: 10px;
        }
    `;

    document.head.appendChild(style);

    const toggle = document.createElement("button");
    toggle.id = "pixel-studio-toggle";
    toggle.textContent = "✦";
    toggle.title = "PIXEL STUDIO";

    const menu = document.createElement("div");
    menu.id = "pixel-studio-menu";

    menu.innerHTML = `
        <div class="ps-title">PIXEL STUDIO</div>
        <div class="ps-stat">
            <span>CPS</span>
            <span class="ps-value" id="ps-cps">0</span>
        </div>
        <div class="ps-stat">
            <span>FPS</span>
            <span class="ps-value" id="ps-fps">0</span>
        </div>
        <button id="ps-reset">RESET CPS</button>
        <div id="pixel-studio-footer">by levkhukr-maker</div>
    `;

    document.body.appendChild(toggle);
    document.body.appendChild(menu);

    let visible = true;
    let clicks = [];
    let frames = 0;
    let fps = 0;
    let lastFrameTime = performance.now();

    toggle.addEventListener("click", () => {
        visible = !visible;
        menu.style.display = visible ? "block" : "none";
    });

    document.addEventListener("mousedown", event => {
        if (event.button !== 0) return;

        const now = Date.now();
        clicks.push(now);
        clicks = clicks.filter(time => now - time < 1000);
    });

    document.getElementById("ps-reset").addEventListener("click", () => {
        clicks = [];
        document.getElementById("ps-cps").textContent = "0";
    });

    function updateCPS() {
        const now = Date.now();
        clicks = clicks.filter(time => now - time < 1000);
        document.getElementById("ps-cps").textContent = clicks.length;
    }

    function countFPS(now) {
        frames++;

        if (now - lastFrameTime >= 1000) {
            fps = frames;
            frames = 0;
            lastFrameTime = now;
            document.getElementById("ps-fps").textContent = fps;
        }

        requestAnimationFrame(countFPS);
    }

    setInterval(updateCPS, 100);
    requestAnimationFrame(countFPS);
})();
