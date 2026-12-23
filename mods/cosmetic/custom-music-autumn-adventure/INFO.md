# Custom Music! Autumn Adventure!

- **Creator:** RedTurtle ([@RedTurtle](https://bloxdhub.com/@RedTurtle))
- **Link:** https://bloxdhub.com/workshop/custom-music-autumn-adventure-m5348
- **Date collected:** 2026-12-22
- **Version:** 1.0.0
- **Category:** cosmetic

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

Plays a custom 32-beat melodic track ("Autumn Adventure") looping in the background using Bloxd sound effects (`harp_pling`, `harp`, `bass`, `bassattack`, `bd`, `snare`, `hat`) pitched to musical note frequencies. Sets player music volume to 0.75 on join.

## Problems / Watch out for

- Loops continuously using `api.broadcastSound`, which is audible globally across the world.
- Overrides `onPlayerJoin` and `tick`.

## Permission

None found (Creator attribution in code: `//Made by _RedTurtle_, Enjoy :)`)
