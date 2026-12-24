# Comparing the portfolio on a Mac

Use a stable machine on mains power, with Low Power Mode off. Close other workloads. Keep the browser version, OS, power mode, Node version and machine fixed for the comparison. Record them alongside the results. The cloud run used Linux and emulation. The Mac run is an independent check.

## Single revision on the owner’s Mac

Use the exact candidate from the acceptance handoff. Check out that revision locally and compare `git rev-parse HEAD` with the full supplied hash before starting. The original P4 record for `4870cfb` is historical. Keep each revision’s results separate.

Before measuring, check the production preview in native Safari and Brave on macOS. Record browser and OS versions, keyboard settings and Shields state. Exercise both themes, narrow and wide windows, keyboard focus, the ridge and study links, reduced motion, scripts disabled and 404 recovery. Close these browsers before the sequential Chrome measurements.

Start at the repository root with Node 24, Python 3 and installed Google Chrome. Use a clean copy of the candidate. The example below prepares that copy from Git, serves uncompressed files on loopback and installs pinned tools only in a new temporary directory. It has not been run on the owner’s Mac. Use a private working directory with enough disk space for the traces. Keep other browser tests and builds closed. Run in Bash on mains power with Low Power Mode off.

```bash
(
  set -euo pipefail
  test "$(uname -s)" = Darwin
  revision=$(git rev-parse --verify HEAD)
  export CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  test -x "$CHROME_PATH"
  unset SITE_URL
  base=$(mktemp -d "$HOME/portfolio-audit.XXXXXXXX")
  echo "Private reports in $base/results"
  mkdir "$base/site" "$base/tools" "$base/results"
  git archive "$revision" | tar -x -C "$base/site"
  cd "$base"
  (cd site && npm ci && npm run validate)
  (cd tools && npm install --no-save --no-package-lock lighthouse@13.9.1 chrome-launcher@1.2.3)
  { echo "$revision"; sw_vers; uname -m; node -v; "$CHROME_PATH" --version; pmset -g batt; } > results/environment.txt
  python3 -m http.server 4187 --bind 127.0.0.1 --directory site/dist > results/server.log 2>&1 &
  pid=$!
  trap 'kill "$pid" 2>/dev/null || true' EXIT
  sleep 2
  kill -0 "$pid"
  origin=http://127.0.0.1:4187
  curl -fsS "$origin/" | cmp - site/dist/index.html
  routes=(/ /work/sentriface-edge/ /work/android-rescue/ /work/gnss-command/)
  names=(home edge rescue gnss)
  for round in 0 1 2; do
    for offset in 0 1 2 3; do
      i=$(( (round + offset) % 4 ))
      sample="results/${names[$i]}-$((round + 1))"
      mkdir "$sample"
      tools/node_modules/.bin/lighthouse "$origin${routes[$i]}" \
        --form-factor=mobile --throttling-method=simulate \
        --chrome-flags="--headless --disable-gpu" \
        --only-categories=performance,accessibility,best-practices,seo \
        --save-assets --output=json --output-path="$sample/report.json" \
        > "$sample/audit.log" 2>&1 || echo "Failed" > "$sample/FAILED"
    done
  done
)
```

Each CLI invocation starts a fresh Chrome profile. The rotating order keeps one audit active at a time. Retain all 12 directories, even for slow or failed samples. Inspect the JSON configuration, final URL, runtime errors, warnings and trace files before calculating medians. If a page lacks three valid samples, label it pending. Apply the scoring rules at the end of this document. Keep private reports outside the repository. Only a reproducible issue in the traces warrants a targeted change, followed by at most one verification cycle.

## Historical paired comparison

### Prepare two local builds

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

### Run once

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
