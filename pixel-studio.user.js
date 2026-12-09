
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

    if (document.getElementById("pixel-studio-menu")) return;

    const style = document.createElement("style");
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800&display=swap');

        #pixel-studio-menu {
            position: fixed;
            top: 100px;
            right: 25px;
            width: 150px;
            padding: 12px;
            background: #050505;
            color: white;
            font-family: "Raleway", sans-serif;
            border: 1px solid #a855f7;
            border-radius: 12px;
            box-shadow: 0 0 25px #a855f733;
            z-index: 999999;
        }

        #pixel-studio-menu .ps-title {
            text-align: center;
            font-size: 15px;
            font-weight: 800;
            margin-bottom: 12px;
            letter-spacing: 1px;
        }

        #pixel-studio-menu .ps-title span {
            color: #a855f7;
        }

        #pixel-studio-menu .ps-line {
            height: 1px;
            background: #a855f7;
            margin-bottom: 12px;
        }

        #pixel-studio-menu .ps-stat {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 9px 7px;
            margin-bottom: 7px;
            background: #111;
            border: 1px solid #222;
            border-radius: 7px;
            font-size: 11px;
            font-weight: 700;
        }

        #pixel-studio-menu .ps-value {
            color: #c084fc;
            font-size: 13px;
        }

        #pixel-studio-menu .ps-button {
            width: 100%;
            padding: 9px 5px;
            margin-bottom: 7px;
            background: #111;
            color: #aaa;
            border: 1px solid #222;
            border-radius: 7px;
            font-family: inherit;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            transition: 0.2s;
        }

        #pixel-studio-menu .ps-button:hover {
            color: white;
            background: #a855f7;
            border-color: #a855f7;
        }

        #pixel-studio-menu .ps-footer {
            margin-top: 5px;
            text-align: center;
            color: #666;
            font-size: 9px;
        }

        #pixel-studio-toggle {
            position: fixed;
            top: 60px;
            right: 25px;
            width: 35px;
            height: 35px;
            border: 1px solid #a855f7;
            border-radius: 9px;
            background: #050505;
            color: #a855f7;
            font-size: 19px;
            cursor: pointer;
            z-index: 999999;
        }
    `;

    document.head.appendChild(style);

    const toggle = document.createElement("button");
    toggle.id = "pixel-studio-toggle";
    toggle.textContent = "✦";
    document.body.appendChild(toggle);

    const menu = document.createElement("div");
    menu.id = "pixel-studio-menu";

    menu.innerHTML = `
        <div class="ps-title">PIXEL <span>STUDIO</span></div>
        <div class="ps-line"></div>

        <div class="ps-stat">
            <span>CPS</span>
            <span class="ps-value" id="ps-cps">0</span>
        </div>

        <div class="ps-stat">
            <span>FPS</span>
            <span class="ps-value" id="ps-fps">0</span>
        </div>

        <div class="ps-line"></div>

        <button class="ps-button" id="ps-reset">RESET CPS</button>

        <div class="ps-footer">by levkhukr-maker</div>
    `;

    document.body.appendChild(menu);

    toggle.addEventListener("click", () => {
        menu.style.display = menu.style.display === "none" ? "block" : "none";
    });

    let clicks = [];
    const cpsElement = document.getElementById("ps-cps");

    document.addEventListener("mousedown", event => {
        if (event.button !== 0) return;

        const now = Date.now();
        clicks.push(now);
        clicks = clicks.filter(time => now - time < 1000);
        cpsElement.textContent = clicks.length;
    });

    setInterval(() => {
        const now = Date.now();
        clicks = clicks.filter(time => now - time < 1000);
        cpsElement.textContent = clicks.length;
    }, 100);

    document.getElementById("ps-reset").addEventListener("click", () => {
        clicks = [];
        cpsElement.textContent = "0";
    });

    let frames = 0;
    let lastTime = performance.now();
    const fpsElement = document.getElementById("ps-fps");

    function countFPS(now) {
        frames++;

        if (now - lastTime >= 1000) {
            fpsElement.textContent = Math.round(
                frames * 1000 / (now - lastTime)
            );

            frames = 0;
            lastTime = now;
        }

        requestAnimationFrame(countFPS);
    }

    requestAnimationFrame(countFPS);
})();
