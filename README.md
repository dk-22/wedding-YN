# Ziyaad & Nameera — Wedding Invitation

An original, mobile-first single-page wedding invitation with:

- a full-screen portrait envelope with the supplied geometric gold monogram set into the original burgundy wax;
- an interactive wax-seal transition with expanding gold rings, sparks, glow, and a portal reveal;
- a pearl-curtain reveal;
- bespoke garden-reception artwork;
- a wedding details dialog;
- looping Einaudi background music with pause/play control, plus replay, calendar, and map controls;
- responsive desktop and mobile layouts;
- reduced-motion and keyboard support.

The same custom monogram is used consistently on the wax, invitation badge, details popup, footer, and browser icon.

## Test it

### iPhone, iPad, or direct ChatGPT preview

Open `Ziyaad-Nameera-Invitation-OPEN-ME.html`. It is a completely self-contained version with the artwork, styling, and JavaScript embedded, so it does not lose its design when opened by itself.

### Computer or web hosting

Double-click `index.html`, or open a terminal in this folder and run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Wedding details included

- Friday, 14 August 2026
- Nikah at Jummah Masjid at 5:00 PM
- Dinner reception at Taher Bagh, Champ de Mars at 6:30 PM

The calendar button begins with the Nikah at 5:00 PM and currently reserves the celebration through 11:00 PM. Update the end time when the official finishing time is confirmed.

## Make later changes

Open `app.js` and edit only the `invitationConfig` section at the top. It includes examples for the date, time, venue, Google Maps link, RSVP line, and Google Calendar times.

After editing, run `node build-standalone.mjs` to refresh the self-contained `OPEN-ME` file.

No framework, installation, build command, or external service is required.
