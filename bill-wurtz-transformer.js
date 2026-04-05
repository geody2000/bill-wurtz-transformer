// ==UserScript==
// @name         Bill Wurtz Transformer
// @namespace    http://tampermonkey.net/
// @version      2026-04-05_19-07-46
// @description  Tampermonkey script that changes the appearance of the billwurtz dot com website, so that it's easy on my eyes.
// @author       geody2000
// @match        https://billwurtz.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Start of the script.

    // -----APPLIES TO ENTIRE SITE-----
    // -Makes the default font "Ubuntu".
    // -If page has white background (or undefined), it turns it into a warmer color.
    if (location.hostname === "billwurtz.com") {
        const style = document.createElement('style');
        style.textContent = `
            @import url('https://fonts.googleapis.com/css2?family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap');

            * {
                font-family: "Ubuntu", sans-serif;
            }
        `;

        const defaultBackgroundColorWithDeprecatedTag = document.body.getAttribute('bgcolor');
        const defaultBackgroundColor = document.body.style.backgroundColor;
        // Don't apply this background in media pages (video, audio).
        const isAudioOrVideo = document.querySelector('video, audio');
        if (!isAudioOrVideo && defaultBackgroundColor === "") {
            if (!defaultBackgroundColorWithDeprecatedTag) {
                document.body.style.backgroundColor = "#EACABC";
            }
        }

        document.head.appendChild(style);
    }

    // -----NOTEBOOK PAGE----
    // -Shows dates.
    if (window.location.href === "https://billwurtz.com/notebook.html") {
        const style = document.createElement('style');
        style.textContent = `
            body {
                background-color: #EACABC;
            }

            a:visited {
                color: brown;
            }

            table font {
                color: gray !important;
                margin-left: 10px;
            }
        `;
        document.head.appendChild(style);
    }

    // -----QUESTIONS PAGE-----:
    // -Limits text to 80 characters per line and centers it.
    if (window.location.href === "https://billwurtz.com/questions/questions.html") {
        const style = document.createElement('style');
        style.textContent = `
            body {
                margin: auto;
                max-width: 80ch;
            }
        `;

        document.head.appendChild(style);
    }

    // -----LYRICS PAGE-----
    // -Changes background color and text color.
    // -Centers lyrics.
    if (window.location.href === "https://billwurtz.com/lyrics.html") {
        const style = document.createElement('style');
        style.textContent = `
            body {
                background: #254060; /* added a fallback color in case you are running a potato browser that can't render gradient colors. */
                background: linear-gradient(to right, #2A4A6F 0%, #00050A 100%) !important;
                text-align: center;
            }

            font {
                color: white;
            }

            h3 {
                color: yellow;
            }
        `;
        document.head.appendChild(style);
    }

    // -----SCRAMBLE (ANAGRAMS) PAGE-----
    // -Shows dates of anagrams.
    if (window.location.href === "https://billwurtz.com/anagrams/anagrams.html") {
        const style = document.createElement('style');
        style.textContent = `
            date {
                color: gray !important;
            }
        `;

        document.head.appendChild(style);
    }

    // -----IMPROV (KEYS) PAGE-----
    // -Shows dates.
    if (window.location.href === "https://billwurtz.com/improv/keys/index.html") {
        const style = document.createElement('style');
        style.textContent = `
            font {
                color: #252525 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // -----IMPROV (KEYS+VOC) PAGE-----
    // -Shows dates.
    if (window.location.href === "https://billwurtz.com/improv/keyvoc/index.html") {
        const style = document.createElement('style');
        style.textContent = `
            font {
                color: #303030 !important;
            }
        `;

        document.head.appendChild(style);
    }

    // -----REALITY PAGE-----
    // -Shows dates.
    if (window.location.href === "https://billwurtz.com/reality/") {
        const style = document.createElement('style');
        style.textContent = `
            font {
                color: green !important;
            }
        `;

        document.head.appendChild(style);
    }


    // End of the script.
})();