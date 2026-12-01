# Car TV

Play YouTube on a car screen (built for a Soueast S06) and use your phone as the remote.

- **Car screen:** https://yasserbahaa98.github.io/car-tv/
- **Phone remote:** https://yasserbahaa98.github.io/car-tv/remote.html
- **Setup guide and options:** https://yasserbahaa98.github.io/car-tv/guide.html

## Why not just an iPhone CarPlay app?

CarPlay apps can only use Apple's fixed templates. None of them show video, and App Store CarPlay
apps need an entitlement from Apple. iOS 26 added AirPlay video in CarPlay while parked, but the
car's maker has to enable it. Sideloaded apps like CarTube need TrollStore or a jailbreak, which
only work on old iOS versions.

So this project puts the video on something that *can* play it, and uses the phone only to
control it. That can be:

1. **A CarPlay "AI box"** (Carlinkit, Ottocast, …) plugged into the car's CarPlay USB port. It runs
   Android, so open this site in its browser or use the YouTube app directly. *(Most reliable.)*
2. **The head unit's own browser**, if the S06's system has one.

See [`docs/guide.html`](docs/guide.html) for the full comparison, plus Shortcuts / share-menu setup.

## How it works

- `docs/index.html` is the car screen. It runs a full-screen YouTube IFrame player with big touch
  controls and a queue, and shows a 6-character pairing code and a QR code.
- `docs/remote.html` is the phone remote. Paste or share a YouTube link, then play/pause, seek,
  skip, set volume, edit the queue, and go full screen.
- The two pages talk directly over a WebRTC data channel ([PeerJS](https://peerjs.com), whose free
  cloud server only does the initial handshake). There's no backend to run. It's a static site on
  GitHub Pages.
- `?url=` / `?text=` on the remote auto-sends a link. An iOS Shortcut and the Android PWA share
  target use this for one-tap sharing from the YouTube app.

## Run locally

```sh
cd docs && python3 -m http.server 8000
# car: http://localhost:8000/   phone remote: http://localhost:8000/remote.html
```

> Watching video while driving is dangerous and illegal in many places. This is for passengers
> or while parked.
