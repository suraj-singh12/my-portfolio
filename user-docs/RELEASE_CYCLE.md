# Portfolio · release cycle

[Owner guide](README.md) · [Tracker](../docs/STATE.md)

```mermaid
flowchart TD
  Pin[Pin exact main revision] --> Rights[Verify claims and image permissions]
  Rights --> Links[Test public destinations signed out]
  Links --> Mac[Native browser and Lighthouse checks]
  Mac --> Owner[Approve revision and destination]
```

Retain results with the tested revision. Linux checks cannot establish native Safari behavior. [Performance procedure](../docs/PERFORMANCE.md) · [Outstanding decisions](../docs/STATE.md)
