# Comparing the portfolio on a Mac

Use a stable machine on mains power, with Low Power Mode off. Close other workloads. Keep the browser version, OS, power mode, Node version and machine fixed for the comparison. Record them alongside the results. The cloud run used Linux and emulation. The Mac run is an independent check.

## Prepare two local builds

Use Node 24, npm, Python 3 and an installed Chrome. Extract the P2B and P2C source archives separately. In the commands below the folders containing package.json are named `P2B` and `P2C`. Start in their parent directory. Leave SITE_URL unset.

```sh
(cd P2B && npm ci && npm run validate)
(cd P2C && npm ci && npm run validate)
```

Create a separate tools directory, copy `paired.mjs` from the P2C measurement archive into it and install the pinned audit tools there. These are independent of the portfolio.

```sh
mkdir -p audit-tools
(cd audit-tools && npm install --no-save --no-package-lock lighthouse@13.9.1 chrome-launcher@1.2.3)
```

## Run once

Serve uncompressed files on loopback. Use the same terminal for the following commands. Confirm the two servers started and both pages load. Close any manual browser checks before running the sequence. Avoid captures, builds and other work until the script exits.

```sh
python3 -m http.server 4186 --bind 127.0.0.1 --directory P2B/dist >audit-tools/p2b.log 2>&1 &
before_pid=$!
python3 -m http.server 4187 --bind 127.0.0.1 --directory P2C/dist >audit-tools/p2c.log 2>&1 &
after_pid=$!
sleep 2
curl -fsS http://127.0.0.1:4186/ | cmp - P2B/dist/index.html
curl -fsS http://127.0.0.1:4187/ | cmp - P2C/dist/index.html
export CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
node audit-tools/paired.mjs audit-tools/mac-results
kill "$before_pid" "$after_pid"
```

The script launches a fresh headless browser for each sample. Its three rounds rotate the starting page and alternate the first build in each pair. It retains the reports, available traces and any failures. It refuses to overwrite an existing report. Leave CLOUD_CHROME unset on macOS. The Linux quota counters are unavailable there.

For each build and route report all three results and medians. In each JSON file, multiply the four category scores by 100. Read numericValue for largest-contentful-paint, cumulative-layout-shift, total-blocking-time and total-byte-weight. LCP and TBT are in milliseconds. Record the CPU benchmark, warnings and failures. Keep the full range, including slow runs. Compare paired timings before attributing changes. Traces can include local environment details, so keep them private.

The targets are medians of at least 95 in all categories, LCP under 2,500 ms and CLS below 0.1. Review slow traces in Chrome DevTools Performance. Compare layout, image decode and paint with main-thread time. A long task can include time the thread was waiting. Local lab results cannot establish real-user performance.
