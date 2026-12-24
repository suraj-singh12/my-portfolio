# Portfolio · architecture

[Owner guide](README.md) · [Tracker](../docs/STATE.md)

```mermaid
flowchart TD
  Data[Typed project records] --> Page[Shared page layout]
  Page --> HTML[Static HTML and CSS]
  HTML --> Browser[Visitor browser]
  Browser -->|Optional script| Theme[Saved appearance preference]
```

Navigation works with scripts off. Internal links stay in the current tab. External and document links use protected tabs. [Source map](../docs/ARCHITECTURE.md)
