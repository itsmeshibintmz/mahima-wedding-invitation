# Mahima’s invitation

Static HTML, CSS and JavaScript. Run `python3 -m http.server 8080` from this folder and open http://localhost:8080.

- `/` shows the wedding.
- `/?event=engagement` shows the engagement.
- `/?event=both` shows both events in chronological order, engagement first.

## Before sharing with guests

This preview adapts the [Martin and Silpa invitation](https://martin-weds-silpa.netlify.app/?event=engagement). Its names, addresses, dates, photos and music are sample content. Replace these or confirm permission before distributing.

1. Edit `details.js` for the couple, families, dates (both formats), map queries, directions links and invitation text.
2. Update the title and social metadata in `index.html`, including the absolute preview image URL once the live domain is known.
3. Replace `wedding/image3.jpg` for the hero and the six other JPEGs for the gallery. The gallery order is in `index.html`. Replace `audio/bgm.mp3` for the soundtrack.
4. Check all three links on a phone, including audio and directions.

The page retains the reference's default mobile viewport scaling. Google Fonts and embedded Google Maps require internet access.
