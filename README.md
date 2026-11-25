# M5A1: Styling the Recipe

**Kind:** in-lab demo. You follow along while the instructor builds it, then you push it. It is worth 5 points. Searching, AI and helping each other are allowed, because this is practice; record what you used in `SOURCES-AND-ASSISTANCE.md`.

This is week 5, getting started with CSS. The page is finished and already linked to an empty `style.css`. You and the instructor write the style sheet: colors, a font stack, spacing, list markers and a card around each section, using type, class, id and descendant selectors.

## Before you start

Start the activity with the shared-lab launcher, exactly as in M1A0: follow the [setup guide](SETUP.md) to run the Mac launcher in Terminal or the Windows launcher in PowerShell, then clone your private repository `m5a1-CLASSCODE-USERNAME` in VS Code. Check that the repository name has your class code and your GitHub username before you continue.

```sh
npm ci
```

## What to build

Write your rules in `src/style.css`. Leave `src/index.html` as it is.

- **Body.** A `font-family` that ends in a generic family such as `serif` or `sans-serif`, and a text color that is not plain black.
- **Headings.** An `h1` larger than 32 pixels with a color of its own, and an `h2` that is not plain black.
- **Cards.** A class selector `.card` with padding of at least 12 pixels, a background color, a border or a box shadow, and a margin that spaces the cards apart.
- **Masthead.** A rule whose selector is `#masthead`, with at least two declarations.
- **Lists.** The `ul.ingredients` markers are not the default disc, and a descendant selector such as `.card li` spaces the items.
- Write at least eight rules in all.

## Concepts to follow in the demo

- The parts of a rule: selector, property and value.
- The difference between a type, class, id and descendant selector.
- Padding, border and margin on the box around an element.
- Reading the **Elements** and **Styles** panels in the developer tools.

## How it is graded

5 test points. The tests read your style sheet and check the computed styles of the page.

Every activity also checks `student.json`: fill in your full name, student number, school email, class code **2006**, GitHub username, `room` and `pcNumber`, all as text.

## Check and save your work

Open your page in the browser and look at it at phone size in the developer tools. Then run the checks:

```sh
npm test
```

The tests in your repository are a guide. The instructor grades from the course's own copy of the tests, so do not edit the tests to make them pass. In VS Code, open **Source Control**, commit your files with a short message, choose **Push**, and check that the commit appears on GitHub.

## Submit the exact commit link in Canvas

Open your repository's commit history on GitHub, open the commit with your finished work, copy its full URL (it contains **/commit/**), and submit it in the Canvas assignment for M5A1 using the Website URL option. Submit the commit page, not the repository home page or a screenshot.
