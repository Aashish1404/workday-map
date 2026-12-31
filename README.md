# Workday Map

Count forward or backward in working days and see every date skipped.


## Quick start

Download and extract the repository. Open `index.html` in a modern browser and select **Try example**. All processing happens in the tab. There are no network requests, cookies or application storage. Use **Print** to save a PDF from your browser.

Use a negative number to plan backwards. The start date is excluded except for a zero offset. A holiday overlapping a weekly day off counts once. For example, three working days from Friday 8 January 2027 with Monday off lands on Thursday 14 January.

Dates use UTC calendar arithmetic. Supply your own holiday list. This general planning tool has no official calendars or jurisdiction-specific deadline rules.

## Development

Edit `core.js` for the algorithm, `app.js` for browser interactions and `style.css` for layout. Run `node test.js` with Node.js 18+ from the repository root. No packages or build step required.

To host a demo, publish the repository root as a static site with GitHub Pages. Keep the HTML, CSS and both application scripts together.

Contributions welcome. Include a small reproducible example with synthetic data and a regression test for logic changes.

## License

MIT. See [LICENSE](LICENSE).
