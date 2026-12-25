![JavaScript Mini Projects by Manoj Mohite](assets/banner.svg)

<div align="center">

**8 projects** &nbsp; / &nbsp; **3 categories** &nbsp; / &nbsp; **11 Chromium checks**

[Project guides](#project-guides) · [Practice](exercises/README.md) · [Add a project](CONTRIBUTING.md)

</div>

## Open the gallery

Download and extract this repository, then open **index.html** in your browser. Search by skill, switch themes or filter by category. Each project also runs independently inside the extracted folder.

For consistent task and theme storage, use Node.js 22 and run `npm start` from the root. Visit [localhost:4173](http://127.0.0.1:4173/). No package installation is required to use the gallery. Browser storage on file URLs may behave differently.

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
