#!/bin/sh
set -eu
mkdir -p dist
tar -xzf kodco-assets.tar.gz -C dist
cp kodco.css kodco.js dist/
rev=$(cksum < kodco.js | awk '{print $1}')
test -n "$rev"
cp kodco.js dist/kodco-$rev.js
sed "s/kodco[.]js/kodco-$rev.js/" kodco.html > dist/index.html
cp leverans.html leverans.js leverans-*.bin leverans-*.webp dist/
