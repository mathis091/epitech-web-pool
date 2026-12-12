# Epitech Web Pool

> My first-year Epitech web pool in one repository: eleven days of HTML/CSS, Shell, JavaScript, SQL and PHP exercises, each kept with its full git history.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?logo=php&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)
![Bash](https://img.shields.io/badge/Bash-4EAA25?logo=gnubash&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

---

## Overview

The **Web Pool** (*piscine*) is an intensive, day-by-day bootcamp in the first year of the Epitech Bachelor program. Each day brings a new topic and a set of small, graded tasks.

This repository brings the pool's daily repositories together (module `B-WEB-100`, Montpellier, October 2025). Each `dXX/` folder is one day. It was imported with its **full original commit history**, so you can still follow how each day's work progressed. Days 04 and 05 are not included because their repositories were not available.

## What each day covers

| Day | Dates | Topic | What was built |
|-----|-------|-------|----------------|
| [`d01`](d01/day01) | 2025-10-13 → 14 | **HTML & CSS basics** | "CodingPedia", a small multi-page site built up over 8 tasks: semantic tags, links between pages (`index` / `php` / `sql`), an external stylesheet, a flexbox + grid layout, a full HTML form (text, email, number, tel, radio, color, date, select, textarea) and a CSS `@keyframes` animation (a square moving in a loop and changing colour) |
| [`d02`](d02/day02) | 2025-10-14 → 15 | **Responsive design** | A page with header, nav, articles and footer, made responsive with media queries (mobile `< 768px`, tablet `768–1023px`, desktop) and flexbox; then a one-page profile built with the **Materialize** CSS framework (grid, cards) |
| [`d03`](d03/day03) | 2025-10-15 → 16 | **Shell & Bash scripting** | Shell commands (`man`, `ls`) and Bash scripts: creating and writing files, `mkdir -p`, `grep` with arguments, batch `find` + `sed` replacement, conditionals (`$PWD` vs `$HOME`), pipelines, `for` loops, and `my_automate.sh`, which generates the `dayXX/taskYY` folder structure |
| [`d06`](d06/day06) | 2025-10-20 → 21 | **JavaScript fundamentals (Node.js, ES modules)** | Exported functions in `.mjs` files with matching `*_tester.mjs` scripts: hello world, triangle drawing, array equality, character counting, FizzBuzz, `range(start, end, step)`, a custom `filter`, and deep object comparison (recursive) |
| [`d07`](d07/day07) | 2025-10-21 → 22 | **DOM manipulation & events** | 11 browser exercises: click counter, `prompt`/`confirm`/`alert`, keyboard capture, font size and background controls, a `<canvas>` audio player, a draggable canvas square with coordinates, cookies (set/get/delete), link styling, hiding elements, dynamic list items, hover/click class toggling |
| [`d08`](d08/day08) | 2025-10-22 → 23 | **Async JavaScript & Web APIs** | `fetch` + `async/await`, Base64 image caching in `localStorage`, JSON download via `Blob`, a live BTC-EUR price indicator (CoinDesk API), file type checks with Promises, async image loading with `new Image()`, a drag-and-drop image zone, a date picker that saves its value, and a tiny jQuery-like `$()` selector helper |
| [`d09`](d09/day09) | 2025-10-23 → 24 | **SQL (SQLite) – queries** | 17 `SELECT` queries on a cinema database (`movies.db`): sorting, aliases, `LIMIT`, `JOIN`, `LIKE` / `GLOB`, `COUNT` / `AVG` / `ROUND`, `CASE`, string functions, `strftime`, `GROUP BY` |
| [`d10`](d10/day10) | 2025-10-24 → 26 | **PHP basics** | Typed functions: string interpolation, loops, finding the shortest string, a calculator with error handling, averages, and the *look-and-say* sequence |
| [`d11`](d11/day11) | 2025-10-27 → 28 | **PHP & the web** | Server-side rendering: a menu built in PHP, page loading with a whitelist via `file_get_contents`, routing with `$_GET['page']`, form handling with `$_POST` and input validation |
| [`d12`](d12/day12) | 2025-10-28 | **SQL (SQLite) – advanced** | Aggregations with `HAVING`, date maths (`julianday`), `SUBSTR` / `REPLACE` / `BETWEEN`, subqueries, `INSERT` / `UPDATE` / `DELETE`, and CSV import and export with `sqlite3` dot-commands |
| [`d13`](d13/day13) | 2025-10-29 → 30 | **AJAX: JS ⇄ PHP with JSON** | **Bootstrap 5** front-ends calling PHP endpoints with `fetch`: a GET name echo, a POST e-mail validation (`filter_var`, HTTP 400 on error), and a table of countries loaded from a JSON file |

## Tech stack

- **Markup & styling:** HTML5, CSS3 (flexbox, grid, media queries, keyframe animations), Materialize CSS, Bootstrap 5 (both loaded from CDN)
- **Scripting:** JavaScript (browser DOM and Web APIs, Node.js ES modules)
- **Server side:** PHP (functions, `$_GET` / `$_POST`, JSON responses)
- **Database:** SQLite (`movies.db`)
- **Shell:** Bash

## Project structure

```text
epitech-web-pool/
├── d01/day01/task01..task08/   # HTML/CSS site "CodingPedia" (index, php, sql pages)
├── d02/day02/task01..task05/   # Responsive layouts + Materialize profile page
├── d03/day03/task01..task12/   # Shell commands and Bash scripts
├── d06/day06/                  # taskXX.mjs + taskXX_tester.mjs (Node.js)
├── d07/day07/                  # taskXX.html, JS (script/ and root), style/
├── d08/day08/                  # taskXX.html, scripts/, style/
├── d09/day09/                  # movies.db + task01..17.sql
├── d10/day10/                  # PHP functions + index.php runner
├── d11/day11/                  # PHP pages (indexXX.php) + function files (taskXX.php)
├── d12/day12/                  # movies.db + task01..20.sql
├── d13/day13/task01..task03/   # Bootstrap front-ends + PHP/JSON endpoints
└── docs/assets/                # README screenshots
```

## Getting started

### Prerequisites

You only need the tools for the days you want to try:

| Days | Requirement |
|------|-------------|
| d01, d02, d07, d08 | A web browser (d08 needs internet access for its remote APIs and images) |
| d03 | Bash (Linux, macOS, WSL or Git Bash) |
| d06 | [Node.js](https://nodejs.org/) |
| d09, d12 | [`sqlite3`](https://sqlite.org/download.html) CLI |
| d10, d11, d13 | [PHP](https://www.php.net/) CLI (it has a built-in web server) |

### Install

```bash
git clone https://github.com/mathis091/epitech-web-pool.git
cd epitech-web-pool
```

There are no dependencies to install.

## Usage

**Static pages (d01, d02, d07, d08):** open any `index.html` / `taskXX.html` in your browser, for example:

```bash
# d07 and d08 pages link to each other with "Previous / Next" buttons
open d07/day07/task01.html        # macOS  (use xdg-open on Linux, start on Windows)
```

**Bash scripts (d03):**

```bash
cd d03/day03/task12
bash my_automate.sh 5 3           # creates day03/task01 .. day03/task05
```

**JavaScript with Node.js (d06):** each task has a matching tester.

```bash
cd d06/day06
node task01_tester.mjs            # draws a 5-line triangle of '$'
node task04-tester.mjs            # FizzBuzz up to 15
node task07_tester.mjs            # deep object comparison
```

**SQL (d09, d12):** run a query against the bundled database.

```bash
cd d09/day09
sqlite3 -header -column movies.db < task05.sql
```

> Tasks 11 to 18 of `d12` run `INSERT` / `UPDATE` / `DELETE` statements, and tasks 19 and 20 import from and export to `/tmp`. Run them on a copy of `movies.db` if you want to keep the original data.

**PHP CLI (d10):**

```bash
cd d10/day10
php index.php                     # prints the look-and-say sequence
```

**PHP web pages (d11, d13):** start PHP's built-in server in the day's folder.

```bash
cd d11/day11
php -S localhost:8000
# then open http://localhost:8000/index03.php?page=php
#      or   http://localhost:8000/index05.php (form)

cd d13/day13
php -S localhost:8000
# then open http://localhost:8000/task01/task01.html
```

## Screenshots

| Responsive layout, desktop (d02) | Responsive layout, mobile (d02) |
|:---:|:---:|
| ![Desktop layout](docs/assets/d02-responsive-layout.png) | ![Mobile layout](docs/assets/d02-responsive-mobile.png) |

| DOM exercise: font size & background controls (d07) | Drag & drop image zone (d08) |
|:---:|:---:|
| ![d07 task 04](docs/assets/d07-dom-exercise.png) | ![d08 task 07](docs/assets/d08-async-exercise.png) |

## Author

- **Mathis Monnin** ([@mathis091](https://github.com/mathis091))

## Context

This is a school project from **Epitech** (Montpellier campus, Bachelor promo 2028), done during the first-year web pool (`B-WEB-100`). The exercises follow the subjects provided by Epitech. They are meant for learning and are kept here as a record of the pool.
