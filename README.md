# ArchRinse · product design portfolio

A one-page case study of my ME 392M (UT Austin) redesign of the Waterpik water flosser for people with braces.

Live site: https://msulleiman.github.io/

## How to edit

You never need to touch the code to update the story.

| What you want to change | File |
|---|---|
| Any text, caption, link or image (each section is a list of “blocks”: picture on one side, writing on the other) | `content.js` |
| Survey numbers behind the charts | `data/survey.js` |
| House of Quality (needs, requirements, relationships) | `data/hoq.js` |
| Pugh ratings and reasons (the +/0/− marks update themselves) | `data/pugh.js` |
| Colors and fonts | the few variables at the top of `styles.css` |

**Editing on GitHub:** open the file, click the pencil icon, make the change, then click **Commit changes**. The site updates in about a minute.

**Adding an image:** open `assets/img`, choose **Add file → Upload files**, then put the new path (for example `assets/img/my-photo.jpg`) in `content.js`.

**Contact links:** fill in `email`, `linkedin` and `resume` at the top of `content.js`. Empty ones stay hidden.

**Functional models:** the editable diagrams are in `assets/files/*.drawio`. Open them at https://app.diagrams.net (File → Open from → Device), or use the “Open in diagrams.net” button on the site.

## Files

```
index.html        page skeleton
content.js        all the words  ← edit here
styles.css        look and feel
app.js            charts, House of Quality, Pugh chart, lightbox
data/             survey, House of Quality and Pugh data
assets/img/       photos, sketches, renders, diagrams
assets/files/     House of Quality spreadsheet and .drawio diagrams
```

No build step: GitHub Pages serves these files as they are.
