![JavaScript Mini Projects by Manoj Mohite](assets/banner.svg)

<div align="center">

[![Checks](https://github.com/ManojMohite2002/JavaScript-Mini-Projects/actions/workflows/gallery.yml/badge.svg)](https://github.com/ManojMohite2002/JavaScript-Mini-Projects/actions/workflows/gallery.yml) &nbsp; **Vanilla JS / Chromium** &nbsp; · &nbsp; [**Explore the expanded guide →**](GUIDE.md)

</div>

<div align="center">

**20 projects** &nbsp; / &nbsp; **3 categories** &nbsp; / &nbsp; **13 Chromium checks**

[Project guides](#project-guides) · [Practice](exercises/README.md) · [Add a project](CONTRIBUTING.md)

</div>

## Open the gallery

Download and extract this repository, then open **index.html** in your browser. Search by skill, switch themes or filter by category. Each project also runs independently inside the extracted folder.

For consistent task and theme storage, use Node.js 22 and run `npm start` from the root. Visit [localhost:4173](http://127.0.0.1:4173/). No package installation is required to use the gallery. Browser storage on file URLs may behave differently.

### Three quick checks for the gallery

| Open | Try | Expected behavior |
| --- | --- | --- |
| Calculator | Add 0.1 and 0.2, then try dividing by zero | The sum displays as 0.3 and division by zero shows a warning |
| Tic-tac-toe | Finish a winning row, click another square and restart | The win locks the board until restart |
| Gallery | Search for something that matches no projects, then clear the search | An empty state appears and the cards return |

[See the corresponding Playwright assertions](tests/gallery.spec.js)

## Project guides

| Project | Category | Practice | Level |
| --- | --- | --- | --- |
| [Three in a row](projects/games/three-in-a-row/README.md) | games | State and win detection | Intermediate |
| [Calculator](projects/calculators/calculator/README.md) | calculators | Numeric input and error handling | Beginner |
| [Stopwatch](projects/utilities/stopwatch/README.md) | utilities | Monotonic time and events | Intermediate |
| [Rock paper scissors](projects/games/hand-duel/README.md) | games | Random choices and modular arithmetic | Beginner |
| [Temperature](projects/calculators/temperature/README.md) | calculators | Unit conversion and rounding | Beginner |
| [Task list](projects/utilities/tasks/README.md) | utilities | DOM updates and local storage | Intermediate |
| [JavaScript quiz](projects/games/quiz/README.md) | games | Arrays and control flow | Beginner |
| [Age calculator](projects/calculators/age/README.md) | calculators | Calendar boundaries and validation | Intermediate |
| [World clock](projects/utilities/clock/README.md) | utilities | Time zones | Beginner |
| [Countdown](projects/utilities/countdown/README.md) | utilities | Timers | Beginner |
| [Pomodoro](projects/utilities/pomodoro/README.md) | utilities | Timers | Beginner |
| [Notes pad](projects/utilities/notes/README.md) | utilities | Local storage | Beginner |
| [Color studio](projects/utilities/color/README.md) | utilities | Hexadecimal | Beginner |
| [Weather widget](projects/utilities/weather/README.md) | utilities | Object lookup | Beginner |
| [Currency practice](projects/calculators/currency/README.md) | calculators | Exchange ratios | Beginner |
| [Distance converter](projects/calculators/distance/README.md) | calculators | Unit factors | Beginner |
| [Expense splitter](projects/calculators/split/README.md) | calculators | Integer division | Beginner |
| [Typing sprint](projects/games/typing/README.md) | games | Text comparison | Intermediate |
| [Memory pairs](projects/games/pairs/README.md) | games | State machines | Intermediate |
| [Signal trail](projects/games/trail/README.md) | games | Grid coordinates | Intermediate |

## How the projects work

Each project owns its HTML and JavaScript. The [shared stylesheet](assets/style.css) handles layout and color, while [gallery.js](assets/gallery.js) filters the catalog. These are fresh implementations. No external APIs or credentials are required.

- The stopwatch measures elapsed time with a monotonic clock.
- The age calculator uses March 1 for a February 29 birthday in non-leap years.
- Tasks stay in the current browser. Use sample data and remove it when finished.
- Calculator results use 12 significant digits for display.

## Run the browser suite

Stop the local server before testing. From the root with Node.js 22 and npm installed, run

```sh
npm ci
npx playwright install chromium
npm test
```

[Read the test scenarios](tests/gallery.spec.js) · [Roadmap](ROADMAP.md)

## Learning library

[Java Learning](https://github.com/ManojMohite2002/Java-Learning) · [Spring Framework Learning](https://github.com/ManojMohite2002/Spring-Framework-Learning) · [Web Development Learning](https://github.com/ManojMohite2002/Web-Development-Learning) · [SQL Learning](https://github.com/ManojMohite2002/SQL-Learning) · [Computer Science Fundamentals](https://github.com/ManojMohite2002/Computer-Science-Fundamentals)

[Manoj Mohite](https://github.com/ManojMohite2002) · [NetSuite field notes](https://github.com/ManojMohite2002/NetSuite-Learning)

### Credits and reuse

This collection contains AI-assisted teaching examples and exercises revisiting earlier personal projects. It uses fictional scenarios. The [MIT License](LICENSE-CODE.txt) applies to original source code, tests and scripts only. Standalone lessons, prose, datasets and artwork are excluded. Dependencies retain their own licenses.
