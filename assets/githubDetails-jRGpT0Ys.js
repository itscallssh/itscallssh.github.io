function y(n){if(n.length===0)return[];const a=[...n].sort((e,i)=>e.date.localeCompare(i.date)),l=new Date(a[0].date+"T00:00:00Z").getUTCDay(),o=[...Array(l).fill(null),...a],s=[];for(let e=0;e<o.length;e+=7)s.push(o.slice(e,e+7));return s}function v(n){const a=[...n].sort((t,r)=>t.date.localeCompare(r.date));let l=0,o=0;for(const t of a)o=t.count>0?o+1:0,l=Math.max(l,o);let s=0,e=a.length-1;for(e>=0&&a[e].count===0&&e--;e>=0&&a[e].count>0;e--)s++;const i=a.reduce((t,r)=>!t||r.count>t.count?r:t,null),d=a.reduce((t,r)=>t+r.count,0),c=a.filter(t=>t.count>0).length;return{total:d,longest:l,current:s,busiest:i,activeDays:c}}var u="2026-12-07T19:48:34.386Z",p={login:"itscallssh",url:"https://github.com/itscallssh",followers:11,publicRepos:30},m=[{fullName:"simurlabs/os",url:"https://github.com/simurlabs/os",description:"Simurvan — a keyboard-first Linux desktop built with Rust, Hyprland and Quickshell",homepage:"",language:"Rust",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-11-27T16:32:35Z",pushedAt:"2026-12-07T17:54:06Z",readme:`**The system that remembers your work.**

A keyboard-first Linux desktop for developers, built on Arch Linux and Hyprland,
designed around one rule: *it never breaks.*

Vision · Architecture · Roadmap · Keybindings · فارسی

> **Status: pre-alpha (phase 0 → 1).** Not ready for daily use. Test only in a
> virtual machine or on a spare disk.

## Screenshots

| | |
|---|---|
|  |  |
|  |  |

## Why

Most opinionated Linux setups are a beautiful collection of dotfiles. Simurvan
is a system with a core:

- **Project workspaces.** One key brings back a project exactly as you left it:
  terminals, editor, browser profile, window layout. Even after a reboot.
- **One command palette for everything.** Apps, files, windows, clipboard,
  settings, and actions inside apps, all a few keystrokes away.
- **One file describes your machine.** \`system.toml\` rebuilds your whole setup
  on a new laptop with one command.
- **Updates you can't be afraid of.** Every update is preceded by a btrfs
  snapshot, checked after it lands, and rolled back automatically if it fails.
  Packages come from a tested Simurvan repository, not straight from upstream.

## What works today

| Component | State |
|---|---|
| \`simurvan config check / init / path\` | ✅ working, tested |
| \`simurvan doctor\` (read-only health checks) | ✅ working, tested |
| Installer preflight checks and resumable step runner | ✅ working, tested |
| Installer base steps (packages, snapper) | 🧪 alpha, VM only; \`--dry-run\` proven on a real install in CI |
| \`simurvan update\` / \`rollback\` (snapshot, health check, automatic undo, power-cut recovery) | 🧪 alpha, proven in VM tests, see ROLLBACK.md |
| \`simurvan\` as a signed pacman package (\`testing\` channel); installed systems update from the signed repository | 🧪 alpha, see packaging |
| \`simurvan apply\` | ⏳ phase 2 |
| Shell, palette, project workspaces | ⏳ phases 3–4 |
| Desktop config in sections (\`monitors\`, \`apps\`, \`keys\`, \`bar\`, ...), each read from three layers: \`/usr/share/simurvan\`, \`/etc/simurvan\`, \`~/.config/simurvan\`; screens scaled from their real size (CONFIG.md, ADR 0028) | 🧪 alpha, VM only |
| Chini / Lajvard themes with contrast tests, \`simurvan theme\` | ✅ tokens and app configs, see DESIGN.md |
| Installer ISO (guided whole-disk install) | 🧪 alpha, VM only, see ISO.md |
| Hardware table: drivers, firmware and tools chosen by device id, held to the snapshot`},{fullName:"itscallssh/omarchy-nap",url:"https://github.com/itscallssh/omarchy-nap",description:"App Nap for Omarchy: apps you are not looking at sleep and use no CPU, and wake the instant you look.",homepage:"",language:"Python",stars:15,forks:1,topics:[],fork:!1,parent:"",createdAt:"2026-12-03T10:10:26Z",pushedAt:"2026-12-05T06:27:16Z",readme:`**App Nap for Omarchy.** Apps you haven't looked at in a while go to sleep and use no CPU at all. They wake the moment you look at them again.

Chromium on workspace 3, Discord on 5 and Obsidian on 4 all keep burning CPU while you work on workspace 1. They run timers, animations and trackers that nobody is watching. macOS has stopped this for years with App Nap. Nap brings the same thing to Omarchy, and you can see it working in the bar.

## Real numbers

One Chromium tab spinning a busy loop, parked on workspace 3, on a real laptop running on battery. Five minutes with Nap off, five minutes with Nap on, hands off the keyboard.

| | Nap off | Nap on | |
|---|---:|---:|---:|
| Power draw | 29.11 W | 18.63 W | **−36%** |
| Background apps CPU | 101.8% | 12.3% | **−88%** |

That is a third of the laptop's power going to a tab nobody was looking at. Nap froze it, and the tab was back, exactly where it was, the moment the workspace came on screen. The CPU that is left is Nap's short breaths (so apps never look frozen to the system) and the apps that stayed awake on purpose.

## What it does

- **Puts apps to sleep.** An app naps once every one of its windows has been off screen for 5 minutes (you can change this from 1 to 60). Nap uses the kernel's cgroup v2 freezer, so a napping app uses no CPU and causes no wakeups. Its memory and its windows stay exactly where they were.
- **Wakes them instantly.** Switch to the workspace, open the special workspace, or pin the window, and the app is thawed in a fraction of a second.
- **Keeps the right things awake.** Nap never sleeps an app that is:
  - playing audio (Spotify, a YouTube tab)
  - using the microphone or camera (a call)
  - sharing the screen
  - downloading (more than 150 KB/s by default)
  - holding the clipboard you just copied from
  - serving other apps: a VPN or proxy (v2rayN, Nekoray, Hiddify, Clash Verge and others, found by their core such as xray, sing-box or mihomo, or by an open TUN device), or any app another app is connected to over localhost. It stays awake for 10 minutes after the last connection, because a frozen proxy would make the next request hang.
  - on your keep-awake list (OBS, Steam, Blender, Kdenlive and VMs are on it by default)
  - a terminal or editor with something working in it (see Terminals and editors)
- **Lets apps breathe.** A napping app is thawed for a quarter of a second`},{fullName:"itscallssh/omarchy-updateguard",url:"https://github.com/itscallssh/omarchy-updateguard",description:"Update Omarchy with confidence: known-issue radar before an update, health checks after it.",homepage:"",language:"Python",stars:1,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-07T11:53:08Z",pushedAt:"2026-12-07T14:42:15Z",readme:`Update Omarchy with confidence, and get back fast when an update breaks something.

Before an update, Update Guard gives you **one verdict: safe, wait, or risky**, with the reason in one line. After the update it runs **the same health checks as before**, and when something stopped working it names **the package most likely behind it** and takes you back: that one package from your pacman cache, or the snapshot Omarchy took. If the desktop doesn't start at all, it works from a text console too.

## Before you update

The shield in the bar turns into an update sign when Omarchy has an update (it takes the place of the built-in update icon). Click it:

- **The verdict.** *Safe to update*, *Better wait a few days* or *Risky for this machine*, decided by:
  - open issues on omacom/omarchy that match this machine and the exact versions you'd get (an issue about NVIDIA is dropped on an Intel laptop, one about a kernel you're leaving behind is dropped, a verified one that names your hardware counts most);
  - how the community is taking the release: new issues since it came out, next to what the previous release had in the same time;
  - whether the kernel or the graphics driver changes while there's no snapshot to roll back to.
- **Known issues** as cards, each with a severity strip, why it matched (*you'd get hyprland 0.57.2 · matches your NVIDIA*), a bell to hear when it's closed, and **the workaround people posted**: code blocks and "workaround / downgrade / temporary fix" lines from the issue and its comments, maintainers and the most upvoted first, shown as plain text with a Copy button. Update Guard never runs them.
- **Tell me when it's safe.** One button watches every matched issue and the next release, and notifies you when they're all closed or a newer Omarchy is out.
- **Before you update**: free space (Omarchy's update needs 10 GB), a snapshot tool so a rollback is possible, power (on AC or battery above 30%), network, and whether pacman is busy. Warnings only; nothing is blocked.
- **What changes**, grouped into System, Graphics, Audio, Network, Desktop and Other, folded with counts; the important packages are named and stand out.
- **Update now** takes a fresh health baseline and runs Omarchy's own \`omarchy update\` in a terminal.

## After you update`},{fullName:"itscallssh/omarchy-pr-try",url:"https://github.com/itscallssh/omarchy-pr-try",description:"Test Omarchy PRs safely: browse, risk-scan, try on your own machine, and go back.",homepage:"",language:"Shell",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-11-09T09:06:12Z",pushedAt:"2026-11-24T08:45:57Z",readme:`Inspect Omarchy pull requests, test them in a verified sandbox, try one on your own machine behind a verified recovery point, and go back to exactly what you had.

> A clean scan, a passing sandbox run or a green GitHub CI is **never** proof that a PR is safe. This tool makes testing recoverable and honest about what was and was not exercised; it does not make untrusted code trustworthy.

## Screenshots

| Dashboard | A PR is active |
|---|---|
|  |  |

| Narrow terminal (44 columns) | CRITICAL risk scan |
|---|---|
|  |  |

| RESTORE ORIGINAL OMARCHY | verify-recovery |
|---|---|
|  |  |

Rendered from the tool's real coloured output in the hermetic test environment (fake GitHub remote, fake root). In the risk scan, PR #2's title carried terminal escape codes; the escape bytes were stripped, so the leftover text is harmless.

## The three modes

Every command says which mode it is in before it does anything. Nothing ever switches mode silently.

| Mode | Commands | What it can do |
|---|---|---|
| **Inspection** | \`list\`, \`search\`, \`inspect\`, \`risk\`, \`plan\` | Downloads the PR into a private git checkout and reads it. Never changes the system. |
| **Sandbox testing** | \`test\`, \`vm\` | Runs the PR's own tests inside bubblewrap (or a disposable QEMU VM). No network, empty home, no credentials, no session sockets, no root. Isolation is verified from inside before the tests run. |
| **Live system testing** | \`try\`, then \`restore\` | Writes the PR's files into the running system after preflight checks, a system snapshot, a verified config backup, a pinned commit, an approved plan and your confirmation. |

## Installation

\`\`\`bash
git clone https://github.com/itscallssh/omarchy-pr-try && cd omarchy-pr-try
./omarchy-pr-try install      # ~/.local/bin/omarchy-pr-try + ~/.local/share/omarchy-pr-try/lib + a launcher
omarchy-pr-try doctor
\`\`\`

\`install\` copies the script and its two helpers (\`lib/omarchy-pr-try-sysops.py\`, \`lib/omarchy-pr-try-analyze.py\`), adds an "Omarchy PR Try" launcher with Omarchy's own icon when it is installed, and prints a keybinding suggestion. It never touches \`~/.local/state/omarchy-pr-try\`.

### Upgrading from 0.4.x`},{fullName:"itscallssh/omarchy-paperplanes",url:"https://github.com/itscallssh/omarchy-paperplanes",description:"Paper Planes for Omarchy: fold a note into a paper plane and throw it to anyone's GitHub name. It lands on their desktop.",homepage:"",language:"QML",stars:4,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-03T21:26:43Z",pushedAt:"2026-12-05T15:51:20Z",readme:`Write a note, fold it into a paper plane, and throw it at anyone's GitHub name.

It glides across their screen, swoops, floats, touches down at the foot of their desktop, skids to a stop and settles on a wing tip. It waits there until they click it. Then it lifts off the floor, unfolds in the air, and lies open in front of them with its creases still in it.

## Is it safe? Check it yourself in two minutes

Paper Planes is a small open-source plugin (MIT): plain text files you can read, about 6,000 lines in total, no compiled programs, and no code is ever downloaded or run from the network. You don't have to take our word for anything below; each point comes with a way to check it.

**It can't touch your code, your repositories or your password.**
It asks GitHub for one permission: **gist**. GitHub's own sign-in page shows that before you press Authorize, and you type your password on github.com, never in Paper Planes. With gist permission an app can read and write gists and nothing else: no repositories, no email, no SSH keys, no settings.
(If you already use the GitHub CLI, Paper Planes borrows its sign-in instead of asking again. That sign-in usually holds more permissions, but Paper Planes only calls the gist, user and user-search endpoints with it; run \`planes login --device\` if you'd rather give it its own gist-only sign-in.)
*Check:* github.com/settings/applications lists "Paper Planes" with the permissions it holds. Press **Revoke** there and it loses access at once.

**It only talks to three places.**
\`api.github.com\` and \`github.com\` (your card, sign-in, pictures) and \`ntfy.sh\` (a public relay that only ever carries sealed planes). Every request is HTTPS only.
*Check:*
\`\`\`bash
cd ~/.config/omarchy/plugins/io.github.itscallssh.paperplanes
grep -rhoE 'https?://[a-z0-9.-]+' --exclude-dir=test --exclude='*.md' --exclude='*.svg' --exclude='*.png' . | sort -u
\`\`\`
You'll see those three, plus \`http://127.0.0.1\`, which only the tests use for a fake GitHub.

**There's nothing hidden in it.**
*Check:* every file except the preview picture is text:
\`\`\`bash
find . -type f ! -name '*.png' -exec file {} + | grep -v text   # prints nothing
\`\`\``},{fullName:"itscallssh/omarchy-campfire",url:"https://github.com/itscallssh/omarchy-campfire",description:"A campfire on your Omarchy desktop with your friends around it: live typing, sparks, shared focus.",homepage:"",language:"QML",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-06T16:35:06Z",pushedAt:"2026-12-06T18:47:02Z",readme:`A small campfire on your Omarchy desktop with your friends sitting around it.

- **Faces by the fire.** Everyone in your circle sits on a log, their GitHub picture as their face. Friends who stepped away fade back into the dark.
- **Talk, live.** Whatever someone types appears over their head letter by letter as they type it, and settles into a speech bubble when they press Enter. Persian, Arabic and Hebrew read right to left.
- **Stoke it.** Click the fire and a burst of sparks rises for everyone. Hearts, stars and smoke rings from the panel. The more friends sit down, the higher it burns.
- **Roast marshmallows.** Hold one over the flames and pull it out at the right moment: everyone watches it go from white to golden, and a forgotten one catches fire and drops in. A perfect golden one gets a shower of stars.
- **Question cards.** Draw a card from a deck of 48 campfire questions and it floats over the fire for the whole circle, each in their own language. Good for the quiet moments.
- **Feed the fire.** Throw a log on and watch it arc into the flames. Logs pile up and the fire burns bigger for a while, then settles.
- **Shooting stars.** Every few minutes a star crosses the sky, at the same moment for everyone in the circle. Catch it and make a wish.
- **Dice and coins.** Roll a die or flip a coin over your head to settle who's buying.
- **A guitar for the music.** Friends sharing what they listen to sit with a guitar on their lap and notes drifting up.
- **Wave and mention.** Click your own face to wave; click a friend's to start a line with @their-name. You're told when someone mentions you.
- **Focus together.** Start a focus session (5 to 120 minutes) and a ring of light runs round the fire for everyone until it's done. The fire burns calm and blue at the root meanwhile.
- **What's playing.** A note by someone's name means music is on; hover their face to read the song (only if they allow it).
- **Lakeside wallpaper.** Campfire comes with a night picture of a mountain lake, and sets it as your desktop background when it starts, so the fire sits on the clearing by the water (with the fire position set to center). Turn it off in the settings and your previous wallpaper comes back.
- The fire moves only while your desktop is in view (no windows on the workspace). Otherwise it holds still and costs nothing.

## Install`},{fullName:"itscallssh/omarchy-flurry",url:"https://github.com/itscallssh/omarchy-flurry",description:"Interactive, window-aware snowfall for the Omarchy desktop - native QML/Quickshell plugin (Phase 0: research and feasibility)",homepage:"",language:"JavaScript",stars:3,forks:1,topics:[],fork:!1,parent:"",createdAt:"2026-11-20T21:12:16Z",pushedAt:"2026-11-26T15:40:39Z",readme:`**Weather for your Omarchy desktop.**
Snow piles up on your windows, Santa flies by, a winter hare hops through the drifts,
and a little yellow plow clears it all away.

\`\`\`bash
omarchy plugin add https://github.com/itscallssh/omarchy-flurry.git --enable
\`\`\`

A snowflake lands on the right of your bar. Click it, pick a weather, and get back to work.
Requires Omarchy 4 (Quattro) or later. Gifts between friends also use \`curl\` and
\`wl-clipboard\`, which Omarchy ships.

Optional: for compositor-anchored window snow/frost/icicles with zero drag lag (see \`hyprland-plugin/\`):

\`\`\`bash
hyprpm add https://github.com/itscallssh/omarchy-flurry
hyprpm enable flurry-anchor
\`\`\`

### Removing

\`\`\`bash
omarchy plugin remove itscallssh.flurry
\`\`\`

This takes Flurry off your bar and desktop. Your saved trees, snowmen and
settings live in \`~/.local/state/omarchy-flurry\` (delete that folder too for a clean slate).
If you installed the optional Hyprland anchor plugin, also run \`hyprpm remove flurry\`.

### Updating

Get the latest fixes and features whenever you like:

\`\`\`bash
omarchy plugin update itscallssh.flurry
\`\`\`

or \`flurry update\` (add \`--yes\` to skip the question). It shows you what changed, asks before applying it, and reloads Flurry. Your
trees, snowmen, friends and settings stay as they are. Add \`--yes\` to skip the
question, or leave out the name to update all your plugins at once.

## 🌦️ Six kinds of weather

| | | |
|:---:|:---:|:---:|
|  |  |  |
| **Snow**: settles on window tops and the ground, slides off when you fling a window | **Leaves**: pile up and scatter when you brush the pointer through them | **Sakura**: petals drift down and rest on your windows for a while |
|  |  |  |
| **Fireflies**: drift about and gather where the pointer rests | **Starfall**: shooting stars that burst into sparks on your windows | **Rain**: falls in layers, gathers on window tops and pours off their ends, puddles on the ground, with forked lightning now and then |

Scroll on the bar icon to flip through them, or \`flurry effect sakura\`.

These six tiles are drawn by Flurry's own simulation and painter (\`lib/sim.js\`, \`lib/draw.js\`) over Omarchy theme wallpapers. Every other picture here is a screenshot of the real Omarchy shell.

## 🖼️ Weather wallpaper`},{fullName:"itscallssh/omarchy-pip",url:"https://github.com/itscallssh/omarchy-pip",description:"A small mochi for Omarchy that peeks up from the bottom edge of your focused window and holds the one thing you are doing.",homepage:"",language:"QML",stars:0,forks:0,topics:["focus","hyprland","omarchy","omarchy-plugin","productivity","quickshell"],fork:!1,parent:"",createdAt:"2026-12-06T10:36:33Z",pushedAt:"2026-12-06T11:05:00Z",readme:`Pip

A small mochi that lives at the bottom edge of the window you're working in.It holds the one thing you said you're doing.

  
  
  
  

Most of what wears you out at a desk isn't the work. It's keeping the work in your head: why you opened this workspace, what you were doing before the call, the thought that came halfway through a sentence and wouldn't leave. Pip holds those for you, and stays out of the way.

- **Now.** Tell Pip what you're doing. It peeks up from the window you're in with your paws-on-the-ledge reminder.
- **The doorway.** Switch to another workspace or monitor and Pip holds up the note for a moment, so you remember why you came.
- **Welcome back.** Step away and Pip falls asleep. When you come back it wakes up and shows you what you were doing.
- **The pocket.** When a thought would pull you away, put it in Pip's pocket in one keystroke and keep going. Later, any thought in the pocket can become Now.
- **Done.** Finish, and Pip is proud of you. Done today is counted. Undo is one click away.
- **Rest.** After a long stretch without a break, Pip gets sleepy, and later it yawns. It never nags, pops up or makes a sound.

## Pip notices

Pip pays attention to what you're doing, the way a friend at the next desk would, and learns your days a little more each day. It reads the focused window's app and title from Hyprland, and for a terminal, the folder and git repository of what's running in it.`},{fullName:"itscallssh/omarchy-knot",url:"https://github.com/itscallssh/omarchy-knot",description:"Knot: an arrow puzzle in your Omarchy bar. Endless, fully packed levels that slowly get harder, every one proven solvable.",homepage:"",language:"JavaScript",stars:0,forks:0,topics:["hyprland","omarchy","omarchy-plugin","puzzle-game","quickshell"],fork:!1,parent:"",createdAt:"2026-12-03T14:22:50Z",pushedAt:"2026-12-03T15:41:06Z",readme:`**An arrow puzzle in your Omarchy bar.** Every arrow wants out, but an arrow can only leave when nothing stands between its head and the edge of the board. Pull them in the right order and the knot comes undone.

## How to play

- Pull an arrow and it slides out along its own path, head first, like a cord drawn out of a knot.
- It only gets out if every cell in front of its head is empty. If something is in the way, it bumps into it, both of them flash, and you lose a heart.
- You have three hearts per board. Clear every arrow to untie the level.
- Removing an arrow only ever frees space, so you can never get stuck. Every board can be cleared, and Knot proves it before showing you one.

## Levels

Levels never run out, and every level is bigger than the last. Every board is packed full, with no empty cells: the arrows wind round each other and nest inside one another's turns. The first two levels teach the rule with about 6 arrows; after that each level adds about four more, so level 10 has about 40, level 20 about 75 and level 40 about 175. Past 40 the climb slows to a couple a level, up to about 215 arrows on a 32×32 board by level 60. All the way up, the chain of arrows waiting on each other gets longer: once the best board is picked, Knot turns arrows round one by one and keeps each turn only if the board is still solvable and harder. Every level ending in 5 from 15 on is a breather, a little easier than its neighbours, so the climb has a rhythm instead of a wall. From level 9 the boards take shapes: rounds, diamonds, octagons, crosses and hearts. Every tenth level is a **tight knot**: a bigger, denser board that takes longer to undo.

A level is made in two passes. Arrows are laid down in reverse, each with a clear way out past the ones already there, hugging the edges and the arrows beside them. Then every cell left over is filled in by growing an arrow's tail or head, splitting an arrow, or adding a short one, and each change is kept only if the board can still be cleared.

Each level is made from its number, so level 37 is the same board for everyone. Boards are made in small slices between frames, one level ahead, so the next one is ready when you are and the shell never stutters.

## Keys`},{fullName:"itscallssh/omarchy-update-party",url:"https://github.com/itscallssh/omarchy-update-party",description:"A 16 second demo after every Omarchy update: every commit of the release builds the mark, in your theme colours, with an original chiptune.",homepage:"",language:"JavaScript",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-06T13:27:48Z",pushedAt:"2026-12-06T14:30:57Z",readme:`A 16 second demo after every Omarchy update, then everything that is new.

When the shell comes back on a newer Omarchy, the party plays in five
chapters, named along the bottom of the screen: the update finishes in a
terminal line, every commit of the new release flies in and builds the
Omarchy mark, the version lands on the drop, four headlines go by one at a
time, and the people who made it get their greetz in tidy rows, busiest
first.
It plays in your theme's colours, to an original chiptune.

Then **What's new** opens: every line of the release notes, a page at a
time. A cover with the release's own words and its numbers, one card for
each highlight, then every feature and every fix in two columns with who
made it and how many pull requests it took, and the thanks to everyone who
shipped it. For 4.6 that is 18 highlights, 74 features and 56 fixes, and
none of them is left out.

## Install

\`\`\`bash
omarchy plugin install https://github.com/itscallssh/omarchy-update-party
\`\`\`

It plays by itself after the next update. To see it now:

\`\`\`bash
omarchy-shell io.github.itscallssh.party play
\`\`\`

or put the party popper on the bar and click it:

\`\`\`bash
omarchy bar put io.github.itscallssh.party --section right
\`\`\`

Any key or click during the party skips to What's new; Esc closes it all.
In What's new, the arrows, Space, the wheel or a click turn the page, Tab
jumps to the next section, and Enter on the last page opens the full notes
on omarchy.org. To open What's new by itself, right click the party popper
or run:

\`\`\`bash
omarchy-shell io.github.itscallssh.party news
\`\`\`

## When it plays

- Once per new version, when the shell starts after \`omarchy update\`.
  The first run only notes the version you are on.
- It waits while the screen is locked or a window is full screen.
- It never plays by itself when animations are off.
- Settings: play after updates, What's new after the party, music on or
  off, and volume.

## What it fetches

After an update it asks two places about the new release, and nothing else:`},{fullName:"itscallssh/folio",url:"https://github.com/itscallssh/folio",description:"Omarchy's file manager: airy, keyboard-first, and following the theme",homepage:"",language:"C++",stars:1,forks:0,topics:[],fork:!0,parent:"omacom/folio",createdAt:"2026-11-11T10:35:17Z",pushedAt:"2026-12-06T12:49:22Z",readme:`Files (\`folio\`) is Omarchy's file manager. It's one quiet window that follows your Omarchy theme and language, works from the keyboard, and never crawls your home folder in the background: folders are read when you open them, and thumbnails are made when a tile needs one, shared with every other app through \`~/.cache/thumbnails\`.

- **Three views**: Finder-style columns, a list that opens folders in place as a tree, and a grid with real previews. Ctrl+1/2/3 switches.
- **Space previews** pictures, video, audio, PDFs, text and Markdown at full size, and the names inside archives, in their own window.
- **The sidebar** holds everything in your home folder, pinned folders (shared with GTK file dialogs), Recents, Trash with restore, your drives, and the machines on your tailnet, which open over SFTP.
- **Right-click** (or Alt+Enter) to open with another app, rename, duplicate, compress, share by Dropbox link, Taildrop or LocalSend, and delete. Copy and paste work with other apps, and nothing is ever overwritten.
- **Split** the window in two with Ctrl+Alt+N to move things between folders.
- **Plugins** add sidebar sections, Share entries and views; Tailscale, Dropbox and LocalSend are plugins too. docs/plugins.md shows how to write one.

| Columns | Preview |
| --- | --- |
|  |  |

## Keys

| Key | Does |
| --- | --- |
| Arrows, ⏎ | Move, open |
| Space | Preview |
| Backspace, Alt+← / Alt+→ | Up, back, forward |
| Ctrl+L | Type a path |
| / | Search here and below |
| Ctrl+C / X / V | Copy, cut, paste |
| F2, Delete | Rename, move to the trash |
| Ctrl+Shift+N | New folder |
| Ctrl+P | Pin the folder |
| Ctrl+N, Ctrl+Alt+N | New window, split |
| Tab, Shift+Tab | Sidebar, panes and details |
| ? | Every other shortcut |

## Open and save dialogs

Files can also be the Open and Save dialog in other apps. \`folio chooser\` is a file chooser for xdg-desktop-portal, which apps like Firefox, Chromium and every Flatpak ask for their dialogs. To use it, put this in \`~/.config/xdg-desktop-portal/hyprland-portals.conf\`:

\`\`\`ini
[preferred]
default=hyprland;gtk
org.freedesktop.impl.portal.FileChooser=folio
\`\`\``},{fullName:"itscallssh/omarchy-night-train-theme",url:"https://github.com/itscallssh/omarchy-night-train-theme",description:"Night Train: an Omarchy theme. One overnight journey in eight cinematic plates, with living 4K loops and intros.",homepage:"",language:"CSS",stars:1,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-07T12:51:29Z",pushedAt:"2026-12-07T13:10:50Z",readme:'*The whole journey in 39 seconds. Click for the full-quality video.*\n\nOne overnight journey, told in eight cinematic plates: the station lamps are lit at dusk, tea steams in a mahogany compartment, the train crosses a viaduct above the fog, dinner glows in the dining car, snow falls on a tiny mountain halt, the moon rises over the lake, and the sea turns gold as you arrive.\n\nLamp brass against a deep night blue. Linen text, never pure white. One solid border colour, no gradients.\n\n## Install\n\n```bash\nomarchy-theme-install https://github.com/itscallssh/omarchy-night-train-theme\n```\n\n## What\'s inside\n\n- **8 wallpapers** at 5120 x 2880: The Platform, The Compartment, The Viaduct, The Dining Car, The Snow Halt, The Berth, The Lake, Arrival.\n- **8 living loops** at 3840 x 2160, 30 fps, seamless: steam and station lamps, the carriage rocking with tea steaming, fog flowing under the viaduct, rose lamps flickering, falling snow, moonlight on the lake, reflections rippling, the sea sparkling at sunrise.\n- **3 intros**: the station lights come on at dusk; the windows light up along the viaduct; the snow halt wakes up.\n- **Palette** in `colors.toml` for every Omarchy app, plus a hand-tuned `btop.theme`, `chromium.theme` and `keyboard.rgb`.\n- **Extras** to copy by hand: `zellij.kdl`, `vencord.theme.css`, `night-train-base24.yaml`.\n- `DESIGN.md`: the story, the colour names and every contrast ratio.\n\n## Extras\n\n- **Zellij**: copy `zellij.kdl` to `~/.config/zellij/themes/night-train.kdl` and set `theme "night-train"`.\n- **Vencord / Vesktop**: copy `vencord.theme.css` into your themes folder and enable it.\n- **base24**: `night-train-base24.yaml` works with tinty, base16-builder and friends.\n\n## Credits\n\nArt direction, palette and motion by Saman Shirdel (itscallssh). Wallpapers are AI-assisted paintings, upscaled and animated for this theme.\n\nMIT licensed.',palette:{mode:"dark",accent:"#f3c97a",selection:"#272b50",muted:"#8790ab",splash_accent:"#f3c97a",splash_foreground:"#f1e9da",background:"#10132a",dark_background:"#0b0d1f",darker_background:"#070816",lighter_background:"#181b36",foreground:"#e9e0cf",dark_foreground:"#b7ad9b",light_foreground:"#f1e9da",bright_foreground:"#fbf5ea",red:"#ea8579",yellow:"#f4d595",orange:"#eea06b",green:"#a7c79a",cyan:"#86ccd0",blue:"#91abe6",magenta:"#dba1c3",brown:"#a86f50",bright_red:"#f4a59a",bright_yellow:"#f9e4b4",bright_green:"#c4dcb7",bright_cyan:"#a9dfe1",bright_blue:"#b4c7ef",bright_magenta:"#ebc0d8",hyprland_active_border:"rgba(f3c97aff)",hyprland_inactive_border:"rgba(2a2e56aa)"},preview:"/gh/themes/night-train/1-platform.webp",gallery:["/gh/themes/night-train/1-platform.webp","/gh/themes/night-train/2-compartment.webp","/gh/themes/night-train/3-viaduct.webp","/gh/themes/night-train/4-dining-car.webp","/gh/themes/night-train/5-snow-halt.webp","/gh/themes/night-train/6-berth.webp","/gh/themes/night-train/7-lake.webp","/gh/themes/night-train/8-arrival.webp"]},{fullName:"itscallssh/omarchy-keeper-theme",url:"https://github.com/itscallssh/omarchy-keeper-theme",description:"Keeper: one night in a lighthouse. A cinematic Omarchy theme with 8 5K plates, living 4K loops and intros.",homepage:"",language:"CSS",stars:1,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-06T19:07:30Z",pushedAt:"2026-12-06T19:17:13Z",readme:'One night in a lighthouse, told in eight cinematic plates: the lamp is lit at blue hour, the lens turns through the rain, the keeper keeps the watch, the storm breaks on the rock, the kettle sings in the cottage, the night goes into the log, and the sea is glass at first light.\n\nWarm lamp amber against a cool night sea. Whitewash text, never pure white. One solid border colour, no gradients.\n\n## Install\n\n```bash\nomarchy-theme-install https://github.com/itscallssh/omarchy-keeper-theme\n```\n\n## What\'s inside\n\n- **8 wallpapers** at 5120 x 2880: Lighting Up, The Lens, The Stair, The Watch, The Storm, The Kettle, The Log, First Light.\n- **5 living loops** at 3840 x 2160, 30 fps, seamless: the light turns and mist crosses the sea, the Fresnel lens flashes through the rain, the lamp flickers and steam rises from the mug, lightning in the storm clouds, the stove glows and the kettle steams.\n- **2 intros**: the lamp is lit at dusk and the beam reaches out over the sea; the watch room rises out of the dark with the lamp.\n- **Palette** in `colors.toml` for every Omarchy app, plus a hand-tuned `btop.theme`, `chromium.theme` and `keyboard.rgb`.\n- **Extras** to copy by hand: `zellij.kdl`, `vencord.theme.css`, `keeper-base24.yaml` (base24 scheme for anything that takes one).\n- `DESIGN.md`: the story, the colour names and every contrast ratio.\n\n## Extras\n\n- **Zellij**: copy `zellij.kdl` to `~/.config/zellij/themes/keeper.kdl` and set `theme "keeper"`.\n- **Vencord / Vesktop**: copy `vencord.theme.css` into your themes folder and enable it.\n- **base24**: `keeper-base24.yaml` works with tinty, base16-builder and friends.\n\n## Credits\n\nArt direction, palette and motion by Saman Shirdel (itscallssh). Wallpapers are AI-assisted paintings, upscaled and animated for this theme.\n\nMIT licensed.',palette:{mode:"dark",accent:"#e8a95b",selection:"#26323f",muted:"#7d8b98",splash_accent:"#e8a95b",splash_foreground:"#e9dfcd",background:"#11171e",dark_background:"#0d1217",darker_background:"#090d11",lighter_background:"#19212a",foreground:"#e3d9c6",dark_foreground:"#b3a994",light_foreground:"#ede4d3",bright_foreground:"#faf3e6",red:"#e5806e",yellow:"#ecc67e",orange:"#e7975f",green:"#a9c48f",cyan:"#7fc8bf",blue:"#89abd3",magenta:"#d39dbb",brown:"#a57b55",bright_red:"#f2a193",bright_yellow:"#f6dba3",bright_green:"#c4d9ad",bright_cyan:"#a3dcd4",bright_blue:"#aec7e6",bright_magenta:"#e5bcd3",hyprland_active_border:"rgba(e8a95bff)",hyprland_inactive_border:"rgba(2b3744aa)"},preview:"/gh/themes/keeper/1-blue-hour.webp",gallery:["/gh/themes/keeper/1-blue-hour.webp","/gh/themes/keeper/2-lens.webp","/gh/themes/keeper/3-stair.webp","/gh/themes/keeper/4-watch.webp","/gh/themes/keeper/5-storm.webp","/gh/themes/keeper/6-kettle.webp","/gh/themes/keeper/7-log.webp","/gh/themes/keeper/8-first-light.webp"]},{fullName:"itscallssh/omarchy-halo-theme",url:"https://github.com/itscallssh/omarchy-halo-theme",description:"Halo: an Omarchy theme of light in glass and liquid chrome. Four original 4K backgrounds with intros and seamless loops.",homepage:"",language:"",stars:1,forks:0,topics:["hyprland","omarchy","omarchy-theme","theme","wallpaper"],fork:!1,parent:"",createdAt:"2026-12-02T15:35:24Z",pushedAt:"2026-12-03T13:13:46Z",readme:`An Omarchy theme of light caught in glass and liquid chrome.

Halo is soft, modern and quiet: deep ink for the background, cool white text,
and a light that runs from peach through coral and lilac to ice. The focused
window wears a ring of that light, and the four
original 4K backgrounds each have their own intro and a seamless loop.

| Flux | Corona | Veil |
| --- | --- | --- |
|  |  |  |

## What you get

- **Palette**: deep ink (\`#0c0e16\`), cool white text (\`#ecebf4\`), a coral
  peach accent (\`#ff9b8c\`) and a bright, modern terminal palette: rose, mint,
  apricot, sky, lilac and aqua. Every colour reads at 4:1 or better on the
  background.
- **Ring of light**: the focused window's border runs peach, coral, lilac,
  ice and back to peach.
- **Shell**: menus, the launcher and the lock screen are ink cards ringed in
  the same light.
- **Backgrounds**: four, all 3840x2160, each with a 4K intro and a seamless
  12-second loop:
  1. **Halo**: a glass ring floating in the dark. The intro draws the ring
     around and lights it; the loop sends a highlight around the glass while
     its colours slowly turn.
  2. **Flux**: liquid chrome. The intro pulls scattered drops together into
     one body; the loop lets the drops drift, merge and split again.
  3. **Corona**: a total eclipse. The intro lights the rim from one side and
     opens the corona; the loop slowly turns its rays.
  4. **Veil**: frosted silk ribbons. The intro unfurls them one by one; the
     loop lets them wave and turn over.

## Install

Clone it straight into your themes, drop the \`.git\` folder, and apply it:

\`\`\`bash
git clone --depth 1 https://github.com/itscallssh/omarchy-halo-theme ~/.config/omarchy/themes/halo
rm -rf ~/.config/omarchy/themes/halo/.git
omarchy theme set halo
\`\`\`

## Notes

- An intro plays at login, when you switch to Halo, and when you pick one of
  its backgrounds. Appearance > Animations turns intros and loops
  off; \`omarchy theme bg intro toggle\` turns intros off on
  their own.
- Omarchy pauses the background loops on battery by itself.

## License

MIT. See LICENSE.`,palette:{mode:"dark",accent:"#ff9b8c",selection:"#2a2c45",muted:"#7a7e9c",background:"#0c0e16",dark_background:"#090a11",darker_background:"#06070c",lighter_background:"#161927",foreground:"#ecebf4",dark_foreground:"#a9abc0",light_foreground:"#f3f2f9",bright_foreground:"#fbfbff",red:"#ff6b7f",yellow:"#ffcf86",orange:"#ffa071",green:"#62e0b0",cyan:"#5ad9e6",blue:"#6cb2ff",magenta:"#c79bff",brown:"#c08a78",bright_red:"#ff95a4",bright_yellow:"#ffe0ad",bright_green:"#93ecc9",bright_cyan:"#8fe7f0",bright_blue:"#9dcbff",bright_magenta:"#dbbdff",hyprland_active_border:"rgba(ffb08fff) rgba(ff7f86ff) rgba(b59cffff) rgba(8fd3ffff) rgba(ffb08fff) 45deg",hyprland_inactive_border:"rgba(23263acc) rgba(141623cc) 45deg"},preview:"/gh/themes/halo/1-halo.webp",gallery:["/gh/themes/halo/1-halo.webp","/gh/themes/halo/2-flux.webp","/gh/themes/halo/3-corona.webp","/gh/themes/halo/4-veil.webp"]},{fullName:"itscallssh/omarchy-urushi-theme",url:"https://github.com/itscallssh/omarchy-urushi-theme",description:"Urushi: an Omarchy theme after Japanese lacquerware. Black lacquer, vermilion, gold dust, four original 4K backgrounds with intros and loops.",homepage:"",language:"",stars:1,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-02T15:04:36Z",pushedAt:"2026-12-03T13:15:54Z",readme:`An Omarchy theme after Japanese lacquerware.

Urushi is the lacquer of old Japanese bowls and boxes: polished black,
vermilion *shu*, and gold dust (*kinpun*) scattered into the wet surface. This
theme brings those materials to the desktop: warm black lacquer for the
background, ivory text, vermilion and gold leaf for the highlights, and four
original 4K backgrounds. Each one has its own intro and a seamless loop.

| Nagashi | Yama | Nami |
| --- | --- | --- |
|  |  |  |

## What you get

- **Palette**: warm lacquer black (\`#140e0d\`), ivory text (\`#eee4d3\`), a
  vermilion accent (\`#ec6a48\`) and a soft, readable terminal palette: shu red,
  gold, persimmon, moss, celadon, indigo and plum. Every colour reads at 5:1 or
  better on the background.
- **Gold leaf border**: the focused window's border runs from gold leaf to
  vermilion lacquer and back.
- **Shell**: menus, the launcher and the lock screen are lacquer cards framed
  in gold leaf and vermilion.
- **Backgrounds**: four, all 3840x2160, each with a 4K intro and a seamless
  12-second loop:
  1. **Tsuki** (moon): an ivory moon over a lacquer sea, with vermilion haze
     drifting across it. The intro raises the moon out of the sea; the loop
     drifts the haze and breaks the moonlight on the water.
  2. **Nagashi**: *suminagashi*, gold and vermilion ink rings floated on black
     lacquer. The intro drops the ink and lets the rings spread and swirl; the
     loop keeps them breathing.
  3. **Yama** (mountains): ranges fading into vermilion mist at dusk, each
     ridge lit with a gold rim. The intro raises the ranges out of the mist,
     back to front; the loop moves the mist through the valleys.
  4. **Nami** (waves): maki-e waves outlined in gold under a vermilion sun.
     The intro rolls the waves in and lifts the sun; the loop keeps them
     rolling.

Gold dust drifts and twinkles in every loop.

## Install

Clone it straight into your themes, drop the \`.git\` folder, and apply it:

\`\`\`bash
git clone --depth 1 https://github.com/itscallssh/omarchy-urushi-theme ~/.config/omarchy/themes/urushi
rm -rf ~/.config/omarchy/themes/urushi/.git
omarchy theme set urushi
\`\`\`

## Notes`,palette:{mode:"dark",accent:"#ec6a48",selection:"#3a2420",muted:"#7a6660",background:"#140e0d",dark_background:"#0f0a09",darker_background:"#0a0706",lighter_background:"#201715",foreground:"#eee4d3",dark_foreground:"#b3a594",light_foreground:"#f4ecdf",bright_foreground:"#fbf6ee",red:"#e5583b",yellow:"#e2b25c",orange:"#ef8a4f",green:"#a9b97a",cyan:"#8cc0b4",blue:"#8aa6d6",magenta:"#d98aa6",brown:"#a87b5b",bright_red:"#f2826a",bright_yellow:"#f0cd88",bright_green:"#c3d09b",bright_cyan:"#acd5cb",bright_blue:"#aec2e6",bright_magenta:"#e9adc2",hyprland_active_border:"rgba(f0cd88ff) rgba(e2b25cff) rgba(e5583bff) rgba(a8321cff) rgba(e2b25cff) rgba(f0cd88ff) 45deg",hyprland_inactive_border:"rgba(3a2a26cc) rgba(221816cc) 45deg"},preview:"/gh/themes/urushi/1-tsuki.webp",gallery:["/gh/themes/urushi/1-tsuki.webp","/gh/themes/urushi/2-nagashi.webp","/gh/themes/urushi/3-yama.webp","/gh/themes/urushi/4-nami.webp"]},{fullName:"itscallssh/omarchy-slatefog-theme",url:"https://github.com/itscallssh/omarchy-slatefog-theme",description:"Slate Fog: a calm everyday Omarchy theme with minimal misty painted wallpapers, one solid sand border and instant workspace switching",homepage:"",language:"",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-03T08:36:42Z",pushedAt:"2026-12-03T13:04:31Z",readme:`A calm, everyday theme: misty slate-blue landscapes painted in soft ink and
gouache, clear fog-white text on slate, and one warm sand accent. Made for
long work days, with nothing loud, neon or flashing.

- **One solid border.** Sand for the focused window, quiet slate for the rest.
  No gradient, no colour cycling, no turning border.
- **Still wallpapers, no loops.** Three minimal, light paintings at 5120×2880,
  each with a 4K intro where the painting blooms onto wet paper as the fog
  drifts off, then rests on the still.

## Backgrounds

| | |
|---|---|
| 1 · Ridges | Five ridges fading into morning fog under a pale sand sun |
| 2 · Harbour | A still harbour at dawn, a small lighthouse on the breakwater |
| 3 · Lake | Blue pines in mist and a heron in the shallows |

Cycle through them with \`Super + Ctrl + W\` or \`omarchy theme bg next\`.

## Palette

| Role | Colour |
|---|---|
| Background | \`#2b323d\` |
| Foreground | \`#dfe4eb\` |
| Accent / border | \`#dcbb8e\` |
| Muted | \`#8d97a6\` |
| Red · Yellow · Green | \`#e39a92\` · \`#e2c48f\` · \`#b4c6a2\` |
| Cyan · Blue · Magenta | \`#9cc8cc\` · \`#9bb6d8\` · \`#c2aad4\` |

## Install

\`\`\`bash
git clone https://github.com/itscallssh/omarchy-slatefog-theme ~/.config/omarchy/themes/slatefog
rm -rf ~/.config/omarchy/themes/slatefog/.git
omarchy theme set slatefog
\`\`\`

## Notes

- An intro plays at login, when you switch to Slate Fog, and when you pick one
  of its backgrounds. \`omarchy theme bg intro toggle\` turns intros off.

## License

MIT. See LICENSE.`,palette:{mode:"dark",accent:"#dcbb8e",selection:"#3d4655",muted:"#8d97a6",background:"#2b323d",dark_background:"#252b35",darker_background:"#1f242c",lighter_background:"#343c48",foreground:"#dfe4eb",dark_foreground:"#b3bcc8",light_foreground:"#eaeef3",bright_foreground:"#f5f7fa",red:"#e39a92",yellow:"#e2c48f",orange:"#dba882",green:"#b4c6a2",cyan:"#9cc8cc",blue:"#9bb6d8",magenta:"#c2aad4",brown:"#c4a48a",bright_red:"#f0b7b0",bright_yellow:"#eed8ae",bright_green:"#cad8bb",bright_cyan:"#bbdadd",bright_blue:"#bccde5",bright_magenta:"#d6c5e2",hyprland_active_border:"rgba(dcbb8eff)",hyprland_inactive_border:"rgba(4a5464aa)"},preview:"/gh/themes/slatefog/1-ridges.webp",gallery:["/gh/themes/slatefog/1-ridges.webp","/gh/themes/slatefog/2-harbour.webp","/gh/themes/slatefog/3-lake.webp"]},{fullName:"itscallssh/omarchy-rainshift-theme",url:"https://github.com/itscallssh/omarchy-rainshift-theme",description:"Rain Shift: an Omarchy theme of race cars on a wet night in Tokyo. 4K backgrounds with intros and rain loops.",homepage:"",language:"",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-02T22:28:39Z",pushedAt:"2026-12-03T13:04:29Z",readme:`An Omarchy theme of race cars on a wet night in Tokyo.

Rain Shift is dark, calm and cinematic: deep indigo for the background, soft
white text, sodium-amber street light and a coral tail-light accent. The focused
window is edged in that light, and the two original 4K backgrounds each have
their own intro and a seamless rain loop.

## What you get

- **Palette**: deep indigo (\`#121428\`), soft white text (\`#dfe0f0\`), a coral
  tail-light accent (\`#ff8170\`), and a terminal palette of coral, amber,
  periwinkle, rain blue, lilac and sage. Text reads at 13.9:1 on the
  background, and every colour at 4.8:1 or better.
- **Tail-light border**: the focused window's border runs coral, amber,
  periwinkle and dark road.
- **Shell**: menus, the launcher and the lock screen are indigo cards edged
  in the same light.
- **Backgrounds**: two, both 3840x2160, each with a 4K intro and a seamless
  12-second loop. Each intro starts in the dark, flashes with lightning,
  then the lamps strike one by one while the race car drives into the
  scene. Every loop keeps the rain falling through the light and
  the reflections shimmering on the wet ground.
  1. **Pit Lane**: a single-seater rolls out of a lit garage and stops in
     the rain.
  2. **Bridge**: a prototype brakes to a stop on a highway bridge, the city
     across the bay dissolving in the drizzle.

## Install

Clone it straight into your themes, drop the \`.git\` folder, and apply it:

\`\`\`bash
git clone --depth 1 https://github.com/itscallssh/omarchy-rainshift-theme ~/.config/omarchy/themes/rainshift
rm -rf ~/.config/omarchy/themes/rainshift/.git
omarchy theme set rainshift
\`\`\`

## Notes

- An intro plays at login, when you switch to Rain Shift, and when you pick
  one of its backgrounds. Appearance > Animations turns intros and loops
  off; \`omarchy theme bg intro toggle\` turns intros off on
  their own.
- Omarchy pauses the background loops on battery by itself.
- The cars are original and unbranded.

## License

MIT. See LICENSE.`,palette:{mode:"dark",accent:"#ff8170",selection:"#2a2d4f",muted:"#7d82a8",background:"#121428",dark_background:"#0e1020",darker_background:"#0a0b17",lighter_background:"#1b1e37",foreground:"#dfe0f0",dark_foreground:"#a8abc8",light_foreground:"#eceef8",bright_foreground:"#f8f8ff",red:"#ff6f72",yellow:"#f4c47c",orange:"#f0a25c",green:"#9ccf9a",cyan:"#7fc8dc",blue:"#8aa2ff",magenta:"#c39dff",brown:"#c49274",bright_red:"#ff9a98",bright_yellow:"#f9d9a4",bright_green:"#bfe2bc",bright_cyan:"#a9dceb",bright_blue:"#b0c0ff",bright_magenta:"#d9c1ff",hyprland_active_border:"rgba(ff8170ff) rgba(f0a25cff) rgba(8aa2ffff) rgba(2a2d4fff) rgba(ff8170ff) 45deg",hyprland_inactive_border:"rgba(23264acc) rgba(15172dcc) 45deg"},preview:"/gh/themes/rainshift/1-pitlane.webp",gallery:["/gh/themes/rainshift/1-pitlane.webp","/gh/themes/rainshift/2-bridge.webp"]},{fullName:"itscallssh/omarchy-aquarelle-theme",url:"https://github.com/itscallssh/omarchy-aquarelle-theme",description:"Aquarelle: a light Omarchy theme painted in watercolour. Four original 4K watercolour landscapes with wash-in intros and seamless loops.",homepage:"",language:"",stars:0,forks:0,topics:["hyprland","omarchy","omarchy-theme","theme","wallpaper","watercolor"],fork:!1,parent:"",createdAt:"2026-12-02T16:32:32Z",pushedAt:"2026-12-03T13:04:26Z",readme:`An Omarchy theme painted in watercolour.

Aquarelle is a quiet, light theme on warm cold-press paper: slate ink for the
text, a slate and ochre wash for the highlights, and four original watercolour
landscapes in 4K. Each landscape hides one small piece of magic, washes onto
the paper in its intro, and gently breathes in a seamless loop.

| Moor | Fjord | Estuary |
| --- | --- | --- |
|  |  |  |

## What you get

- **Palette**: a light theme on paper white (\`#f1ece2\`) with slate ink text
  (\`#2d3440\`), a slate-blue accent (\`#48668b\`) and earthy pigments for the
  terminal: burnt sienna, sap green, raw umber, ochre, indigo, heather and
  teal. Text reads at 10:1 on the paper, and every colour at 3:1 or better.
- **Wash border**: the focused window's border runs from slate to pale wash,
  ochre and raw umber and back.
- **Shell**: menus, the launcher and the lock screen are sheets of paper edged
  in the same wash.
- **Backgrounds**: four watercolour landscapes, all 3840x2160, each with a 4K
  intro and a seamless 12-second loop:
  1. **Lake**: a mountain lake at first light with mist in the valleys. A
     rowing boat floats over a reflection full of stars that twinkle in the
     loop.
  2. **Moor**: rain clouds over a moorland wall. Through its old gate a little
     summer light breathes in and out.
  3. **Fjord**: a winter fjord at dusk. Its lighthouse sends out paper birds
     instead of a beam.
  4. **Estuary**: wet sands and a boardwalk at evening. A lantern on the last
     post flickers, and its reflection is a crescent moon.

  Every intro starts on bare paper and washes the painting in from the sky
  down: wet, soft colour first, with the detail drying in. Every loop drifts
  the clouds, ripples the water and lets the small magic move.

## Install

Clone it straight into your themes, drop the \`.git\` folder, and apply it:

\`\`\`bash
git clone --depth 1 https://github.com/itscallssh/omarchy-aquarelle-theme ~/.config/omarchy/themes/aquarelle
rm -rf ~/.config/omarchy/themes/aquarelle/.git
omarchy theme set aquarelle
\`\`\`

## Notes

- An intro plays at login, when you switch to Aquarelle, and when you pick one
  of its backgrounds. Appearance > Animations turns intros and loops
  off; \`omarchy theme bg intro toggle\` turns intros off on
  their own.
- Omarchy pauses the background loops on battery by itself.

## License

MIT. See LICENSE.`,palette:{mode:"light",accent:"#48668b",selection:"#d9d1c2",muted:"#7c8087",background:"#f1ece2",dark_background:"#e8e1d4",darker_background:"#ddd5c6",lighter_background:"#e4ddcf",foreground:"#2d3440",dark_foreground:"#6c7380",light_foreground:"#4a5260",bright_foreground:"#151a21",red:"#a8432f",yellow:"#8a6416",orange:"#a5582a",green:"#4f6b3a",cyan:"#2f6f73",blue:"#3f6491",magenta:"#8a4f7d",brown:"#6e4c2e",bright_red:"#c0563f",bright_yellow:"#a37a24",bright_green:"#62804a",bright_cyan:"#3d868a",bright_blue:"#5279a8",bright_magenta:"#a2648f",hyprland_active_border:"rgba(48668bff) rgba(8aa6c8ff) rgba(c9a15aff) rgba(8a6416ff) rgba(48668bff) 45deg",hyprland_inactive_border:"rgba(d4ccbccc) rgba(c8bfaecc) 45deg"},preview:"/gh/themes/aquarelle/1-lake.webp",gallery:["/gh/themes/aquarelle/1-lake.webp","/gh/themes/aquarelle/2-moor.webp","/gh/themes/aquarelle/3-fjord.webp","/gh/themes/aquarelle/4-estuary.webp"]},{fullName:"itscallssh/omarchy-bismuth-theme",url:"https://github.com/itscallssh/omarchy-bismuth-theme",description:"Bismuth: an Omarchy theme. The Omarchy mark grown as a bismuth crystal, with thin-film oxide colours, a turning oxide border and five 4K animated backgrounds.",homepage:"",language:"",stars:0,forks:0,topics:[],fork:!1,parent:"",createdAt:"2026-12-02T14:03:57Z",pushedAt:"2026-12-03T13:04:23Z",readme:`The Omarchy mark, grown as a bismuth crystal.

A bismuth crystal grows in stepped square terraces that spiral inward, and its
skin oxidises into a thin film that turns straw gold, rose, violet, cobalt and
peacock as it thickens. The Omarchy mark is already a stepped square with an
open window in the middle, so Bismuth nests the mark inside its own window,
turns it a quarter each step, and lets the oxide colour every surface.

| Oxide Line | Slab |
| --- | --- |
|  |  |

## What you get

- **Palette**: gunmetal with a violet cast (\`#16131b\`) and the five oxide
  colours as the terminal palette, with an orchid accent (\`#e38bd6\`).
- **Oxide border**: the focused window's border is the whole oxide spectrum.
- **Shell**: notifications, menus, the launcher, popups, polkit prompts and the
  lock screen are framed in the oxide spectrum; the chosen menu row is outlined
  in it too.
- **Backgrounds**: five, all 3840x2160, each with a seamless 4K loop:
  1. **Aurora**: two soft pools of rose and cobalt light behind a small mark
     filled with the oxide colours. Its loop lets the light drift.
  2. **Horizon**: one thin line of oxide light across the dark, with the mark
     above it. Its loop moves the colours along the line.
  3. **Oxide Line**: the mark as a single thin outline. Its intro draws the
     outline; its loop turns the colours around it.
  4. **Hopper**: the mark grown as a bismuth hopper crystal, each step a
     smaller mark turned 90 degrees, tempered gold, rose, violet and cobalt.
     Its intro tempers the metal; its loop drifts the oxide and a light sheen.
  5. **Slab**: the same crystal lying on a dark table in low light.

## Install

Clone it straight into your themes, drop the \`.git\` folder, and apply it:

\`\`\`bash
git clone --depth 1 https://github.com/itscallssh/omarchy-bismuth-theme ~/.config/omarchy/themes/bismuth
rm -rf ~/.config/omarchy/themes/bismuth/.git
omarchy theme set bismuth
\`\`\`

## Notes

- Appearance > Animations turns the background loops off.
- Omarchy pauses the background loops on battery by itself.

## License

MIT. See LICENSE.`,palette:{mode:"dark",accent:"#e38bd6",selection:"#352c41",muted:"#6f6680",background:"#16131b",dark_background:"#110f15",darker_background:"#0b0a0e",lighter_background:"#211c28",foreground:"#e6dfe9",dark_foreground:"#a59cb2",light_foreground:"#efe9f2",bright_foreground:"#fbf8fd",red:"#ff6f8e",yellow:"#ecc56c",orange:"#f59a5b",green:"#7fd8b2",cyan:"#62cfe0",blue:"#7299ff",magenta:"#c38cff",brown:"#a8826a",bright_red:"#ff97ad",bright_yellow:"#f5da99",bright_green:"#a7e8cb",bright_cyan:"#93e1ed",bright_blue:"#9cb8ff",bright_magenta:"#d9b3ff",hyprland_active_border:"rgba(ecc56cff) rgba(ff7fa8ff) rgba(c38cffff) rgba(7299ffff) rgba(62cfe0ff) rgba(ecc56cff) 45deg",hyprland_inactive_border:"rgba(3a3346cc) rgba(262130cc) 45deg"},preview:"/gh/themes/bismuth/1-aurora.webp",gallery:["/gh/themes/bismuth/1-aurora.webp","/gh/themes/bismuth/2-horizon.webp","/gh/themes/bismuth/3-oxide-line.webp","/gh/themes/bismuth/4-hopper.webp","/gh/themes/bismuth/5-slab.webp"]}],g=[{date:"2025-12-07",level:0,count:0},{date:"2025-12-08",level:0,count:0},{date:"2025-12-09",level:0,count:0},{date:"2025-12-10",level:0,count:0},{date:"2025-12-11",level:0,count:0},{date:"2025-12-12",level:0,count:0},{date:"2025-12-13",level:0,count:0},{date:"2025-12-14",level:0,count:0},{date:"2025-12-15",level:0,count:0},{date:"2025-12-16",level:0,count:0},{date:"2025-12-17",level:0,count:0},{date:"2025-12-18",level:0,count:0},{date:"2025-12-19",level:0,count:0},{date:"2025-12-20",level:0,count:0},{date:"2025-12-21",level:0,count:0},{date:"2025-12-22",level:0,count:0},{date:"2025-12-23",level:0,count:0},{date:"2025-12-24",level:0,count:0},{date:"2025-12-25",level:0,count:0},{date:"2025-12-26",level:0,count:0},{date:"2025-12-27",level:0,count:0},{date:"2025-12-28",level:0,count:0},{date:"2025-12-29",level:0,count:0},{date:"2025-12-30",level:0,count:0},{date:"2025-12-31",level:0,count:0},{date:"2026-01-01",level:0,count:0},{date:"2026-01-02",level:0,count:0},{date:"2026-01-03",level:0,count:0},{date:"2026-01-04",level:0,count:0},{date:"2026-01-05",level:0,count:0},{date:"2026-01-06",level:0,count:0},{date:"2026-01-07",level:0,count:0},{date:"2026-01-08",level:0,count:0},{date:"2026-01-09",level:0,count:0},{date:"2026-01-10",level:0,count:0},{date:"2026-01-11",level:0,count:0},{date:"2026-01-12",level:0,count:0},{date:"2026-01-13",level:0,count:0},{date:"2026-01-14",level:0,count:0},{date:"2026-01-15",level:0,count:0},{date:"2026-01-16",level:0,count:0},{date:"2026-01-17",level:0,count:0},{date:"2026-01-18",level:0,count:0},{date:"2026-01-19",level:0,count:0},{date:"2026-01-20",level:0,count:0},{date:"2026-01-21",level:0,count:0},{date:"2026-01-22",level:0,count:0},{date:"2026-01-23",level:0,count:0},{date:"2026-01-24",level:0,count:0},{date:"2026-01-25",level:0,count:0},{date:"2026-01-26",level:0,count:0},{date:"2026-01-27",level:0,count:0},{date:"2026-01-28",level:0,count:0},{date:"2026-01-29",level:0,count:0},{date:"2026-01-30",level:0,count:0},{date:"2026-01-31",level:0,count:0},{date:"2026-02-01",level:0,count:0},{date:"2026-02-02",level:0,count:0},{date:"2026-02-03",level:0,count:0},{date:"2026-02-04",level:0,count:0},{date:"2026-02-05",level:0,count:0},{date:"2026-02-06",level:0,count:0},{date:"2026-02-07",level:0,count:0},{date:"2026-02-08",level:0,count:0},{date:"2026-02-09",level:0,count:0},{date:"2026-02-10",level:0,count:0},{date:"2026-02-11",level:0,count:0},{date:"2026-02-12",level:0,count:0},{date:"2026-02-13",level:0,count:0},{date:"2026-02-14",level:0,count:0},{date:"2026-02-15",level:0,count:0},{date:"2026-02-16",level:0,count:0},{date:"2026-02-17",level:0,count:0},{date:"2026-02-18",level:0,count:0},{date:"2026-02-19",level:0,count:0},{date:"2026-02-20",level:0,count:0},{date:"2026-02-21",level:0,count:0},{date:"2026-02-22",level:0,count:0},{date:"2026-02-23",level:0,count:0},{date:"2026-02-24",level:0,count:0},{date:"2026-02-25",level:0,count:0},{date:"2026-02-26",level:0,count:0},{date:"2026-02-27",level:0,count:0},{date:"2026-02-28",level:0,count:0},{date:"2026-03-01",level:0,count:0},{date:"2026-03-02",level:0,count:0},{date:"2026-03-03",level:0,count:0},{date:"2026-03-04",level:0,count:0},{date:"2026-03-05",level:0,count:0},{date:"2026-03-06",level:0,count:0},{date:"2026-03-07",level:0,count:0},{date:"2026-03-08",level:0,count:0},{date:"2026-03-09",level:0,count:0},{date:"2026-03-10",level:0,count:0},{date:"2026-03-11",level:0,count:0},{date:"2026-03-12",level:0,count:0},{date:"2026-03-13",level:0,count:0},{date:"2026-03-14",level:0,count:0},{date:"2026-03-15",level:0,count:0},{date:"2026-03-16",level:0,count:0},{date:"2026-03-17",level:0,count:0},{date:"2026-03-18",level:0,count:0},{date:"2026-03-19",level:0,count:0},{date:"2026-03-20",level:0,count:0},{date:"2026-03-21",level:0,count:0},{date:"2026-03-22",level:0,count:0},{date:"2026-03-23",level:0,count:0},{date:"2026-03-24",level:0,count:0},{date:"2026-03-25",level:0,count:0},{date:"2026-03-26",level:0,count:0},{date:"2026-03-27",level:0,count:0},{date:"2026-03-28",level:0,count:0},{date:"2026-03-29",level:0,count:0},{date:"2026-03-30",level:0,count:0},{date:"2026-03-31",level:0,count:0},{date:"2026-04-01",level:0,count:0},{date:"2026-04-02",level:0,count:0},{date:"2026-04-03",level:0,count:0},{date:"2026-04-04",level:0,count:0},{date:"2026-04-05",level:0,count:0},{date:"2026-04-06",level:0,count:0},{date:"2026-04-07",level:0,count:0},{date:"2026-04-08",level:0,count:0},{date:"2026-04-09",level:0,count:0},{date:"2026-04-10",level:0,count:0},{date:"2026-04-11",level:0,count:0},{date:"2026-04-12",level:0,count:0},{date:"2026-04-13",level:0,count:0},{date:"2026-04-14",level:0,count:0},{date:"2026-04-15",level:0,count:0},{date:"2026-04-16",level:0,count:0},{date:"2026-04-17",level:0,count:0},{date:"2026-04-18",level:0,count:0},{date:"2026-04-19",level:0,count:0},{date:"2026-04-20",level:0,count:0},{date:"2026-04-21",level:0,count:0},{date:"2026-04-22",level:0,count:0},{date:"2026-04-23",level:0,count:0},{date:"2026-04-24",level:0,count:0},{date:"2026-04-25",level:0,count:0},{date:"2026-04-26",level:0,count:0},{date:"2026-04-27",level:0,count:0},{date:"2026-04-28",level:0,count:0},{date:"2026-04-29",level:0,count:0},{date:"2026-04-30",level:0,count:0},{date:"2026-05-01",level:0,count:0},{date:"2026-05-02",level:0,count:0},{date:"2026-05-03",level:0,count:0},{date:"2026-05-04",level:0,count:0},{date:"2026-05-05",level:0,count:0},{date:"2026-05-06",level:0,count:0},{date:"2026-05-07",level:0,count:0},{date:"2026-05-08",level:0,count:0},{date:"2026-05-09",level:0,count:0},{date:"2026-05-10",level:0,count:0},{date:"2026-05-11",level:0,count:0},{date:"2026-05-12",level:0,count:0},{date:"2026-05-13",level:0,count:0},{date:"2026-05-14",level:0,count:0},{date:"2026-05-15",level:0,count:0},{date:"2026-05-16",level:0,count:0},{date:"2026-05-17",level:0,count:0},{date:"2026-05-18",level:0,count:0},{date:"2026-05-19",level:0,count:0},{date:"2026-05-20",level:0,count:0},{date:"2026-05-21",level:0,count:0},{date:"2026-05-22",level:0,count:0},{date:"2026-05-23",level:0,count:0},{date:"2026-05-24",level:0,count:0},{date:"2026-05-25",level:0,count:0},{date:"2026-05-26",level:0,count:0},{date:"2026-05-27",level:0,count:0},{date:"2026-05-28",level:0,count:0},{date:"2026-05-29",level:0,count:0},{date:"2026-05-30",level:0,count:0},{date:"2026-05-31",level:0,count:0},{date:"2026-06-01",level:0,count:0},{date:"2026-06-02",level:0,count:0},{date:"2026-06-03",level:0,count:0},{date:"2026-06-04",level:0,count:0},{date:"2026-06-05",level:0,count:0},{date:"2026-06-06",level:1,count:1},{date:"2026-06-07",level:0,count:0},{date:"2026-06-08",level:0,count:0},{date:"2026-06-09",level:0,count:0},{date:"2026-06-10",level:0,count:0},{date:"2026-06-11",level:1,count:1},{date:"2026-06-12",level:0,count:0},{date:"2026-06-13",level:0,count:0},{date:"2026-06-14",level:0,count:0},{date:"2026-06-15",level:0,count:0},{date:"2026-06-16",level:0,count:0},{date:"2026-06-17",level:0,count:0},{date:"2026-06-18",level:0,count:0},{date:"2026-06-19",level:0,count:0},{date:"2026-06-20",level:0,count:0},{date:"2026-06-21",level:0,count:0},{date:"2026-06-22",level:0,count:0},{date:"2026-06-23",level:0,count:0},{date:"2026-06-24",level:0,count:0},{date:"2026-06-25",level:0,count:0},{date:"2026-06-26",level:0,count:0},{date:"2026-06-27",level:0,count:0},{date:"2026-06-28",level:0,count:0},{date:"2026-06-29",level:0,count:0},{date:"2026-06-30",level:0,count:0},{date:"2026-07-01",level:0,count:0},{date:"2026-07-02",level:0,count:0},{date:"2026-07-03",level:0,count:0},{date:"2026-07-04",level:0,count:0},{date:"2026-07-05",level:0,count:0},{date:"2026-07-06",level:0,count:0},{date:"2026-07-07",level:0,count:0},{date:"2026-07-08",level:0,count:0},{date:"2026-07-09",level:0,count:0},{date:"2026-07-10",level:0,count:0},{date:"2026-07-11",level:0,count:0},{date:"2026-07-12",level:0,count:0},{date:"2026-07-13",level:0,count:0},{date:"2026-07-14",level:0,count:0},{date:"2026-07-15",level:0,count:0},{date:"2026-07-16",level:0,count:0},{date:"2026-07-17",level:0,count:0},{date:"2026-07-18",level:0,count:0},{date:"2026-07-19",level:1,count:13},{date:"2026-07-20",level:1,count:4},{date:"2026-07-21",level:1,count:5},{date:"2026-07-22",level:0,count:0},{date:"2026-07-23",level:1,count:1},{date:"2026-07-24",level:1,count:2},{date:"2026-07-25",level:1,count:6},{date:"2026-07-26",level:0,count:0},{date:"2026-07-27",level:1,count:1},{date:"2026-07-28",level:1,count:2},{date:"2026-07-29",level:1,count:3},{date:"2026-07-30",level:1,count:1},{date:"2026-07-31",level:1,count:1},{date:"2026-08-01",level:1,count:3},{date:"2026-08-02",level:1,count:2},{date:"2026-08-03",level:1,count:2},{date:"2026-08-04",level:0,count:0},{date:"2026-08-05",level:1,count:1},{date:"2026-08-06",level:1,count:1},{date:"2026-08-07",level:0,count:0},{date:"2026-08-08",level:0,count:0},{date:"2026-08-09",level:0,count:0},{date:"2026-08-10",level:0,count:0},{date:"2026-08-11",level:0,count:0},{date:"2026-08-12",level:0,count:0},{date:"2026-08-13",level:0,count:0},{date:"2026-08-14",level:0,count:0},{date:"2026-08-15",level:0,count:0},{date:"2026-08-16",level:0,count:0},{date:"2026-08-17",level:0,count:0},{date:"2026-08-18",level:0,count:0},{date:"2026-08-19",level:0,count:0},{date:"2026-08-20",level:0,count:0},{date:"2026-08-21",level:0,count:0},{date:"2026-08-22",level:0,count:0},{date:"2026-08-23",level:0,count:0},{date:"2026-08-24",level:0,count:0},{date:"2026-08-25",level:0,count:0},{date:"2026-08-26",level:0,count:0},{date:"2026-08-27",level:1,count:5},{date:"2026-08-28",level:0,count:0},{date:"2026-08-29",level:1,count:1},{date:"2026-08-30",level:0,count:0},{date:"2026-08-31",level:0,count:0},{date:"2026-09-01",level:0,count:0},{date:"2026-09-02",level:0,count:0},{date:"2026-09-03",level:0,count:0},{date:"2026-09-04",level:0,count:0},{date:"2026-09-05",level:0,count:0},{date:"2026-09-06",level:0,count:0},{date:"2026-09-07",level:0,count:0},{date:"2026-09-08",level:1,count:2},{date:"2026-09-09",level:1,count:6},{date:"2026-09-10",level:0,count:0},{date:"2026-09-11",level:1,count:1},{date:"2026-09-12",level:0,count:0},{date:"2026-09-13",level:0,count:0},{date:"2026-09-14",level:0,count:0},{date:"2026-09-15",level:0,count:0},{date:"2026-09-16",level:0,count:0},{date:"2026-09-17",level:0,count:0},{date:"2026-09-18",level:0,count:0},{date:"2026-09-19",level:0,count:0},{date:"2026-09-20",level:0,count:0},{date:"2026-09-21",level:0,count:0},{date:"2026-09-22",level:0,count:0},{date:"2026-09-23",level:0,count:0},{date:"2026-09-24",level:0,count:0},{date:"2026-09-25",level:0,count:0},{date:"2026-09-26",level:0,count:0},{date:"2026-09-27",level:0,count:0},{date:"2026-09-28",level:0,count:0},{date:"2026-09-29",level:0,count:0},{date:"2026-09-30",level:0,count:0},{date:"2026-10-01",level:0,count:0},{date:"2026-10-02",level:0,count:0},{date:"2026-10-03",level:0,count:0},{date:"2026-10-04",level:0,count:0},{date:"2026-10-05",level:0,count:0},{date:"2026-10-06",level:0,count:0},{date:"2026-10-07",level:0,count:0},{date:"2026-10-08",level:0,count:0},{date:"2026-10-09",level:0,count:0},{date:"2026-10-10",level:0,count:0},{date:"2026-10-11",level:0,count:0},{date:"2026-10-12",level:0,count:0},{date:"2026-10-13",level:1,count:1},{date:"2026-10-14",level:0,count:0},{date:"2026-10-15",level:0,count:0},{date:"2026-10-16",level:0,count:0},{date:"2026-10-17",level:0,count:0},{date:"2026-10-18",level:0,count:0},{date:"2026-10-19",level:0,count:0},{date:"2026-10-20",level:0,count:0},{date:"2026-10-21",level:1,count:1},{date:"2026-10-22",level:1,count:3},{date:"2026-10-23",level:0,count:0},{date:"2026-10-24",level:1,count:2},{date:"2026-10-25",level:1,count:3},{date:"2026-10-26",level:0,count:0},{date:"2026-10-27",level:0,count:0},{date:"2026-10-28",level:0,count:0},{date:"2026-10-29",level:0,count:0},{date:"2026-10-30",level:0,count:0},{date:"2026-10-31",level:0,count:0},{date:"2026-11-01",level:0,count:0},{date:"2026-11-02",level:1,count:1},{date:"2026-11-03",level:0,count:0},{date:"2026-11-04",level:1,count:1},{date:"2026-11-05",level:0,count:0},{date:"2026-11-06",level:1,count:1},{date:"2026-11-07",level:1,count:1},{date:"2026-11-08",level:1,count:2},{date:"2026-11-09",level:1,count:4},{date:"2026-11-10",level:0,count:0},{date:"2026-11-11",level:1,count:1},{date:"2026-11-12",level:1,count:1},{date:"2026-11-13",level:0,count:0},{date:"2026-11-14",level:0,count:0},{date:"2026-11-15",level:0,count:0},{date:"2026-11-16",level:0,count:0},{date:"2026-11-17",level:0,count:0},{date:"2026-11-18",level:0,count:0},{date:"2026-11-19",level:1,count:2},{date:"2026-11-20",level:1,count:7},{date:"2026-11-21",level:1,count:14},{date:"2026-11-22",level:1,count:1},{date:"2026-11-23",level:1,count:19},{date:"2026-11-24",level:1,count:19},{date:"2026-11-25",level:1,count:20},{date:"2026-11-26",level:1,count:12},{date:"2026-11-27",level:1,count:2},{date:"2026-11-28",level:2,count:43},{date:"2026-11-29",level:4,count:103},{date:"2026-11-30",level:3,count:77},{date:"2026-12-01",level:3,count:83},{date:"2026-12-02",level:4,count:99},{date:"2026-12-03",level:4,count:89},{date:"2026-12-04",level:4,count:109},{date:"2026-12-05",level:4,count:116},{date:"2026-12-06",level:3,count:79},{date:"2026-12-07",level:1,count:28}],f=[{repo:"itscallssh/omarchy-updateguard",sha:"7b0b9de",message:"Update Guard 2.0.1: one button, one spacing scale, no overlaps",date:"2026-12-07T14:42:15Z",url:"https://github.com/itscallssh/omarchy-updateguard/commit/7b0b9ded4e357389aab81c88c78a95ee61d4d213"},{repo:"itscallssh/omarchy-night-train-theme",sha:"34db093",message:"README: add the motion reel; remove build files pushed by mistake",date:"2026-12-07T13:10:49Z",url:"https://github.com/itscallssh/omarchy-night-train-theme/commit/34db093986d0d762b95a416cad50d77c1d4e475a"},{repo:"itscallssh/omarchy-updateguard",sha:"508f6cb",message:"Update Guard 2.0.0: a verdict before, a way back after",date:"2026-12-07T13:09:49Z",url:"https://github.com/itscallssh/omarchy-updateguard/commit/508f6cbf3ec0a3f3ced4128d5424f23796ca439c"},{repo:"itscallssh/omarchy-night-train-theme",sha:"cd41d31",message:"README: add the motion reel",date:"2026-12-07T13:09:12Z",url:"https://github.com/itscallssh/omarchy-night-train-theme/commit/cd41d31b8629e13d64941cdedee93f31f2954bf3"},{repo:"itscallssh/omarchy-night-train-theme",sha:"5d37735",message:"Night Train 1.0: eight plates, eight 4K loops, three intros",date:"2026-12-07T12:53:10Z",url:"https://github.com/itscallssh/omarchy-night-train-theme/commit/5d37735469c5f85a6fa63bd291632109abcc5d22"},{repo:"itscallssh/omarchy-updateguard",sha:"aaa63df",message:"Update Guard v1.0.0",date:"2026-12-07T11:56:09Z",url:"https://github.com/itscallssh/omarchy-updateguard/commit/aaa63df0514af72b5df74ccf71d0fc21cf868bc0"},{repo:"itscallssh/omarchy-keeper-theme",sha:"1eb1ec8",message:"Keeper: one night in a lighthouse",date:"2026-12-06T19:17:12Z",url:"https://github.com/itscallssh/omarchy-keeper-theme/commit/1eb1ec813d3119ae343d95cf81a0eb0b0c45616f"},{repo:"itscallssh/omarchy-keeper-theme",sha:"7709f91",message:"Initial commit",date:"2026-12-06T19:07:32Z",url:"https://github.com/itscallssh/omarchy-keeper-theme/commit/7709f91e52fd7d2c2cf204c41d04a88e47163cba"},{repo:"itscallssh/omarchy-campfire",sha:"7d35e03",message:"Campfire 1.2.1: a bigger, calmer fire on the clearing",date:"2026-12-06T18:47:02Z",url:"https://github.com/itscallssh/omarchy-campfire/commit/7d35e03cab660196389cc15b5e728a18890c54e0"},{repo:"itscallssh/omarchy-campfire",sha:"703eaca",message:"Campfire 1.2.0: Lakeside wallpaper",date:"2026-12-06T18:35:10Z",url:"https://github.com/itscallssh/omarchy-campfire/commit/703eacacc466ade6651ba66471221ea7b3efd36e"},{repo:"itscallssh/omarchy-campfire",sha:"339e0d6",message:"README: remove the picture",date:"2026-12-06T17:55:55Z",url:"https://github.com/itscallssh/omarchy-campfire/commit/339e0d688406904827dff0fb007e0ede40b09677"},{repo:"itscallssh/omarchy-update-party",sha:"82913b3",message:"Update Party 1.2.0: the party in five named chapters, bigger type, tidy greetz",date:"2026-12-06T14:30:56Z",url:"https://github.com/itscallssh/omarchy-update-party/commit/82913b3e2ebf96b619e12c5e7e19750180581d99"},{repo:"itscallssh/omarchy-update-party",sha:"7bd9a1f",message:"Update Party 1.1.0: What's new after the party (every highlight, feature and fix)",date:"2026-12-06T14:15:35Z",url:"https://github.com/itscallssh/omarchy-update-party/commit/7bd9a1f14f5e6d3a5713bcfcf3a7e3d06defd56b"},{repo:"itscallssh/omarchy-update-party",sha:"4288e1a",message:"Update Party 1.0.0",date:"2026-12-06T13:28:09Z",url:"https://github.com/itscallssh/omarchy-update-party/commit/4288e1aef6f867fd8e1046ceb50828e61c0a6d36"}],h={generatedAt:u,user:p,repos:m,calendar:g,feed:f},b=new Map(h.repos.map(n=>[n.fullName.toLowerCase(),n.readme??""]));function w(n){return b.get(n.toLowerCase())??""}var k=h.calendar,T=h.feed;export{y as a,v as i,k as n,w as r,T as t};
