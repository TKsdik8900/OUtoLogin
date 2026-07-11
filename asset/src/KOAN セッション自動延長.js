// ==UserScript==
// @name        KOAN セッション自動延長
// @description KOAN
// @version     1.0.1
// @author      T.K. (Twitter: @TKpolaris28)
// @include     https://koan.osaka-u.ac.jp/*
// ==/UserScript==

(function() {
    'use strict';

    const script = document.createElement('script');
    script.textContent = `
        (function() {

            console.log("KOAN Auto Extend 起動");

            setInterval(function() {
                if (typeof extendSession === "function") {
                    extendSession();
                    console.log("セッション延長:", new Date().toLocaleTimeString());
                } else {
                    console.log("extendSession が見つかりません");
                }
            }, 1 * 60 * 1000);

        })();
    `;

    document.documentElement.appendChild(script);
    script.remove();

})();