# Jordan Connor’s Christening — online invitation

A mobile-first invitation website for **Jordan Connor P. Magalong’s Christening**
(Saturday, December 19, 2026, 10:00 AM). It is plain HTML, CSS and JavaScript,
with no build step, so it runs on any static host (GitHub Pages, Netlify and so on).

## What’s inside

| File / folder | What it is |
|---|---|
| `index.html` | The page itself, plus the link-preview tags (Facebook, Messenger, X) |
| **`config.js`** | **All the words, names, dates, addresses, map links, colours, music, gallery list, QR image and RSVP link. Edit this file.** |
| `styles.css` | Look and animations |
| `app.js` | Envelope, countdown, gallery, lightbox, music button, RSVP form |
| `Code.gs` | Google Apps Script that saves RSVPs into a Google Sheet |
| `photos/` | Gallery photos (add the studio photos here) |
| `images/` | Cover photo, watercolour art, gift photos, link-preview picture |
| `music/` | Background music |
| `fonts/` | Great Vibes, Marcellus, Cormorant Garamond (self-hosted, so they load fast and look the same everywhere) |
| `screens/` | Test screenshots, not needed online (you can delete this folder before publishing) |

## Editing with config.js

Open `config.js` in any text editor (Notepad or TextEdit is fine). Everything is
grouped and commented: `child`, `event`, `countdown`, `verse`, `locations`,
`dressCode`, `gifts`, `protocol`, `godparents`, `gallery`, `rsvp`, `closing`,
`colors` and `music`.

Rules: keep the quotes around text, and keep the comma at the end of each line.
After saving, refresh the page.

* **Countdown time:** `event.dateTimeISO` is `"2026-12-19T10:00:00+08:00"`. The
  `+08:00` means Philippine time, so the countdown is right for guests anywhere.
* **Godparents:** add or remove names in `godparents.ninongs` or `godparents.ninangs`.
* **Nickname:** `child.nickname` ("Concon") and `child.nicknameLine` ("Baby Concon", shown on the cover
  under the full name). The nickname is also written into a few lines (countdown, schedule, gifts,
  gallery, RSVP thank-you, closing). Search config.js for "Concon" to change them all.
* **Schedule / timeline:** `schedule.items`, with one line per moment (time, title, detail, optional
  `who` tag such as "Godparents" or "Guests", and `place`: "church" or "reception").
  The arrival notes on the Ceremony and Reception cards are `locations.ceremony.note` and
  `locations.reception.note`.
* **Parents’ names:** `closing.parents` ("Princess & JM"), `closing.parentsLabel`, and the footer line
  `closing.footerLine`.
* **Section titles:** each one has a handwritten `script` word and a big `main` word.
* **Colours:** change the hex codes in `colors`.

### Adding the studio photos
The gallery shows Jordan’s main photo followed by five empty “Photo coming soon” frames.
1. Copy each photo into `photos/`, e.g. `photos/studio-01.jpg`.
   Keep it about 1200–1600 px wide and under about 300 KB (squoosh.app → MozJPEG, quality 75 works well).
2. In `config.js` → `gallery.photos`, replace one `{ placeholder: true },` line with
   `{ file: "studio-01.jpg", caption: "Our little angel" },`
   Line order = slide order. Delete leftover `{ placeholder: true },` lines when you no longer want empty frames.
   Empty frames can’t be tapped open; real photos open in the full-screen viewer.

### Adding the QR code for monetary gifts
Save the QR image as `images/qr.jpg` (or `.png`), then set
`gifts.qrImage: "images/qr.jpg"`. While it is `""`, the page shows
“QR code coming soon”.

### Changing the music
Put an `.mp3` file in `music/` and set `music.file`, `music.credit` and
`music.creditUrl`. Music starts only after the guest taps the envelope, because
phones block sound until a tap, and there is a play/pause button in the corner.

## RSVP → Google Sheet

1. Create a Google Sheet, e.g. “Jordan Christening RSVPs”.
2. In the Sheet, choose **Extensions → Apps Script**, paste all of `Code.gs`, and save.
3. Choose **Deploy → New deployment → Web app**. Set *Execute as*: **Me** and
   *Who has access*: **Anyone**, then click Deploy and allow the permissions.
4. Copy the **Web app URL** (it ends in `/exec`) into `config.js` → `rsvp.rsvpUrl`.
5. Optional: set `rsvp.deadline`, e.g. `"December 10, 2026"`. While it is blank,
   the section just says “Kindly RSVP”.

Responses appear in a tab called **RSVPs** with these columns: Received, Name,
Attending, Guests, Role, Message for Jordan, and Sent from page.
Until `rsvpUrl` is filled in, the form is shown greyed out with
“RSVP opening soon”. The site posts with `fetch(..., { mode: "no-cors" })` and
`text/plain`. That works from a static site, but the browser cannot read Google’s
reply, so the thank-you screen appears once the request has been sent. Check the
Sheet after a test RSVP.

## Link previews (Facebook / Messenger)

The preview picture is `images/og-preview.jpg` (1200×630). After the site is
online at its final address, edit the `<head>` of `index.html`:
* set `og:url` to the full address, e.g. `https://USERNAME.github.io/jordan-invite/`
* change `og:image` and `twitter:image` to full addresses, e.g.
  `https://USERNAME.github.io/jordan-invite/images/og-preview.jpg`
  (Facebook needs an absolute image URL).
Then paste the link into the Facebook Sharing Debugger
(developers.facebook.com/tools/debug) and click “Scrape Again” to refresh the preview.

## Testing locally

```
cd jordan-invite-site
python3 -m http.server 8000
```
Open http://localhost:8000. Adding `?open=1` to the address skips the envelope,
which is useful while editing; music won’t start without a tap.

## Credits and licences

* **Music:** “Carefree” by **Kevin MacLeod** (incompetech.com), licensed under
  **Creative Commons: By Attribution 3.0 (CC BY 3.0)** — https://creativecommons.org/licenses/by/3.0/
  Source: https://commons.wikimedia.org/wiki/File:Carefree_(ISRC_USUAN1400037).mp3
  Trimmed to the first ~2 minutes with a gentle fade-out (it loops), volume-normalised, 112 kbps MP3.
  The credit also appears in the page footer, as the licence requires.
* **Fonts:** Great Vibes, Marcellus and Cormorant Garamond, under the SIL Open Font
  License (Google Fonts).
* **Gift photos:** product photos of NAN INFINIPRO HA Two (cphnmilkshop.ph) and
  Rascals Premium Diaper Pants L / XL (babycompany.ph), used only to show which
  products are suggested. The Terno Clothes / Onesie (`images/gift-clothes.jpg`) and Learning Toys
  (`images/gift-learning-toys.jpg`) example photos are AI-generated for this invitation
  (no brands or logos), so there are no third-party rights to credit.
* **Watercolour baby art** and **Jordan’s photos:** the family’s own invitation artwork.
* **Bible verse:** Numbers 6:24–26, New International Version (NIV).

The baby-boy baptism characters (a peek-a-boo bear that waves, an angel bear with a cross, a teddy
floating on blue balloons, a flying dove, bubbles, swaying bunting and a waving bear) are drawn
as small inline SVGs in `app.js`, so they need no extra downloads.
Animations use only transform and opacity, so they stay smooth on budget Android
phones. If a phone has “reduce motion” turned on, the floating balloons, clouds and
other animations are switched off.
