# Geotech Video Library

A streaming-style catalog of geotechnical engineering classes: YouTube videos organized by course and topic, with watch progress.

Topics include bearing capacity, piles, settlement, lateral earth pressure, slope stability and shear strength.

## Run

```powershell
python -m http.server 8000 --directory dist
```

The videos belong to their authors and are played through the YouTube embedded player.

This copy runs without sign-in. Each video shows the percentage watched, and videos watched past 80% are marked "Visto". Only time actually played counts: skipping ahead does not add progress. That progress is saved in this browser (localStorage). Saving it to an account needs the sign-in hub of [geotech-practice-platform](https://github.com/cbastianM/geotech-practice-platform).

The user interface is in Spanish.
