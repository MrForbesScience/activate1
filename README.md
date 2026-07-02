# Year 7 Science Revision

A static revision and homework website for Year 7 Activate 1 Science.

## Included

- Biology, Chemistry and Physics topic sections
- 11 topic cards
- Hover key words with definitions
- 10-question multiple choice quizzes generated from 30-question banks
- Saved last score for each topic on the current device
- Password-protected teacher reset button to clear saved quiz scores
- Expandable and zoomable knowledge organisers
- Direct BBC Bitesize and Cognito links

## Topics

Biology:
- Cells
- Structure and Function of Body Systems
- Reproduction

Chemistry:
- Particles and Their Behaviour
- Elements, Atoms and Compounds
- Reactions
- Acids and Alkalis

Physics:
- Forces
- Sound
- Light
- Space

## Run Locally

Open `index.html` in a browser, or serve the folder with any static file server.

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages

This repository includes a GitHub Actions workflow that publishes the site to GitHub Pages from the repository root.

After pushing to GitHub:

1. Open the repository settings.
2. Go to `Pages`.
3. Set the source to `GitHub Actions`.
4. Push to the `main` branch.

## File Structure

```text
.
├── .github/workflows/pages.yml
├── assets/
│   ├── year7-biology-ko.png
│   ├── year7-chemistry-ko.png
│   └── year7-physics-ko.png
├── app.js
├── index.html
├── style.css
├── .gitignore
├── LICENSE
└── README.md
```
