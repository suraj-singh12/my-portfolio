# Portfolio · deployment cycle

[Owner guide](README.md) · [Tracker](../docs/STATE.md)

```mermaid
flowchart TD
  Approval[Approved source and target] --> Build[Generate target-specific static output]
  Build --> Target{Approved host}
  Target --> Firebase[Firebase Hosting]
  Target --> Pages[Manual Pages workflow]
  Firebase --> Check[Check live paths and assets]
  Pages --> Check
  Check -->|Failure| Stop[Record impact and agree rollback]
```

Choose one intended destination. Preserve its last verified version and origin. A legacy Git branch alone cannot identify a live deployment. Follow [delivery and rollback](../docs/DEPLOYMENT.md) with separate owner authority.
