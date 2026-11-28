
const output = document.getElementById("output");
const form = document.getElementById("command-form");
const input = document.getElementById("command");

const commands = {
    help: `
AVAILABLE COMMANDS

help       - Show commands
about      - About LithiumNasko
projects   - List all projects
bootnasko  - Bootnasko information
reversi    - Reversi Retro information
blocpew    - BLOC PEW information
bunka      - Bunka Bum information
infinity   - Infinity: The Story
discord    - Join our Discord
clear      - Clear terminal
`,

    about: `
LITHIUMNASKO STUDIO

Independent creative studio.
Creating games, software and animated stories.

Website version: 1.0
System: LithiumNasko Terminal
`,

    projects: `
LITHIUMNASKO PROJECT DATABASE

[01] Bootnasko       - Published
[02] Reversi Retro   - Published
[03] BLOC PEW        - Finished / Unreleased
[04] Bunka Bum       - Development v0.3
[05] Infinity        - Upcoming film
`,

    bootnasko: `
BOOTNASKO

A Python project designed like a fake OS.
Developer: LithiumNasko
Status: Published
`,

    reversi: `
REVERSI RETRO

A retro Reversi game.
Status: Published

https://akipaki54.itch.io/reversi-retro
`,

    blocpew: `
BLOC PEW

Status: Finished.
Release condition: 10 Discord members.
`,

    bunka: `
BUNKA BUM

Current version: v0.3

Upcoming:
v0.4
v0.5
v0.6
v1.0

Status: In development.
`,

    infinity: `
INFINITY: THE STORY

Original animated film project.
Production start: 20 DEC 2026.

`,

    discord: `
OPENING LITHIUMNASKO COMMUNITY...
`
};

function print(text) {
    const line = document.createElement("pre");
    line.textContent = text;
    output.appendChild(line);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const command = input.value.trim().toLowerCase();

    if (!command) return;

    print("root@lithium:~$ " + command);

    if (command === "clear") {
        output.innerHTML = "";
    } else if (command === "discord") {
        print(commands.discord);
        window.open("https://discord.gg/k3G7puQFSX", "_blank");
    } else if (commands[command]) {
        print(commands[command]);
    } else {
        print("ERROR: Unknown command: " + command +
              "\nType 'help' to see available commands.");
    }

    input.value = "";
    output.scrollTop = output.scrollHeight;
});
