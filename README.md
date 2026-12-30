# A Year in the Universe

A celestial New Year and anniversary website for Keerthi, from Naitik.

## Preview locally

Open `index.html` in a browser. The pages use relative paths, so the opening, letter, soundtrack and ending can be visited in order.

The Spotify players and optional Google Fonts need an internet connection. The page typography falls back to local fonts when Google Fonts is unavailable.

## Upload to GitHub Pages

1. Create or open your GitHub repository.
2. Upload the contents of this folder to the repository root. Keep the `css` and `js` folders intact. The four HTML files should sit beside this README.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose your branch (usually `main`) and `/ (root)`, then save.
6. Open the URL shown in the Pages settings once deployment finishes.

GitHub Pages is public. The letter and names will be visible to anyone with the site link.

## Edit the site

- `letter.html` contains the letter inside `.letter-copy`. Keep its wording unchanged unless you want to edit it.
- `music.html` contains eight Spotify embeds and direct links for opening them in Spotify. To change a track, update the ID in both its iframe URL and its direct link. Card headings can be renamed when you know the song names.
- `ending.html` contains the final message.
- `css/style.css` controls the colours, layout and animations.
- `js/stars.js` draws the star field, `js/main.js` opens the envelope, and `js/reveal.js` reveals cards as they enter the screen.
