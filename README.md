# Portfolio

A plain HTML, CSS and JavaScript site. There is nothing to install or build.

## Test it on your computer

Double-click `index.html`. It opens in your browser and everything works from there.

To test it the way GitHub will serve it, open a terminal in this folder and run:

```
python -m http.server 8000
```

Then go to http://localhost:8000. Press Ctrl+C in the terminal to stop it. On Mac or Linux the command may be `python3`.

To check it on your phone, stay on the same Wi-Fi and open `http://YOUR-COMPUTER-IP:8000`.

## Put it on GitHub Pages

1. Make a new public repository. Name it `YOUR-USERNAME.github.io` to get that exact address.
2. Upload everything in this folder, with `index.html` at the top level of the repository.
3. Go to Settings, then Pages. Under Source choose "Deploy from a branch", then pick `main` and `/ (root)`.
4. Wait a minute or two and open the address it shows you.

## Where things are

- `index.html` is the home page
- `grocery.html`, `bikes.html` and `fortnite.html` are the class projects
- `style.css` has the colors at the top
- `mods.js` runs the three mod demos on the home page
- `favorites.js` runs the Recently Played comparison on the Fortnite page
- `audio` has the two songs for the Music Bypass demo
- `img` and `slides` hold the pictures and PDFs

The typeface is Overpass, under the SIL Open Font License in `fonts/OFL.txt`.
