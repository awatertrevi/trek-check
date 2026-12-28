#!/usr/bin/env bash
# Rebuilds every raster icon in public/ from public/logo.svg and public/favicon.svg.
# Needs rsvg-convert (librsvg) and magick (ImageMagick): brew install librsvg imagemagick
set -euo pipefail
cd "$(dirname "$0")/../public"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# favicon.svg has rounded corners. Home-screen icons get their corners from the OS,
# and maskable icons also need the mark inside the middle 80%.
sed 's/rx="14"/rx="0"/' favicon.svg > "$tmp/square.svg"
sed 's/translate(4.6 6.4) scale(0.82)/translate(11.5 12.5) scale(0.62)/' "$tmp/square.svg" > "$tmp/maskable.svg"

render() { rsvg-convert -w "$2" -h "$2" "$1" -o "$3"; }

for size in 16 32 96; do render favicon.svg "$size" "favicon-${size}x${size}.png"; done
for size in 16 32 48; do render favicon.svg "$size" "$tmp/ico-$size.png"; done
magick "$tmp/ico-16.png" "$tmp/ico-32.png" "$tmp/ico-48.png" favicon.ico

for size in 36 48 72 96 144 192; do render favicon.svg "$size" "android-icon-${size}x${size}.png"; done
for size in 192 512; do render "$tmp/maskable.svg" "$size" "android-chrome-${size}x${size}.png"; done

for size in 57 60 72 76 114 120 144 152 180; do render "$tmp/square.svg" "$size" "apple-icon-${size}x${size}.png"; done
render "$tmp/square.svg" 192 apple-icon.png
render "$tmp/square.svg" 192 apple-icon-precomposed.png

for size in 70 144 150 310; do render "$tmp/square.svg" "$size" "ms-icon-${size}x${size}.png"; done

render logo.svg 512 logo.png
