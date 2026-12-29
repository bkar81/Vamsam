<img src="source/logo/full.webp" width="260" alt="Vamsam Family Tree">

# Vamsam · வம்சம்

A private family tree app that works fully offline. One HTML file, no account, no ads, no tracking. By **BYK**.

![Tree](screenshots/tree-computer.png)

## What it does
- **Everyone appears once**, even when relatives marry each other. A gold line shows how the couple is related.
- **Full details for each person**: photos, name in local language, dates, time of birth, star, rasi, gothram, sharma, kuladeivam, contacts, work, life events, story, and your own details.
- **You choose what shows** on the card and in the tooltip.
- **Views**: full family, descendants, ancestors, both sides, fan chart and list. Any branch can be closed or opened.
- **Relation finder**: what two people call each other, in your own words. Every word can be changed, with Tamil Brahmin, Tamil and English lists built in.
- **Dates**: birthdays, wedding days, remembrance days and a timeline.
- **Export**: PNG, JPG, SVG, PDF, poster of many pages, family book, JSON, CSV and GEDCOM.
- **Backup, and merge** with a relative's file after comparing the differences.

## Put it online
1. Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. On a free GitHub plan the repo must be public.
2. Open the page link in Chrome and choose **Install app** or **Add to Home screen**.

The app needs only these files: `index.html`, `manifest.json`, `sw.js`, and the PNG icons beside them.

**Never upload your real family file here.** Your family lives only on your device and in your own backup files. Everyone in `sample data` is made up.

## Change the app
Edit the files in `source`, then run `python3 source/build.py`. It joins them into `index.html` and updates `sw.js`, so installed copies get the new version.

© 2026 BYK. All Rights Reserved. Permission requests: bkar.dev@gmail.com
