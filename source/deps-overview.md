---
mermaid:
  theme: default
  flowchart:
    curve: basis
    nodeSpacing: 50
    rankSpacing: 60
---

# Nova Layer Dependencies

This diagram shows high-level dependencies between Nova's 8 architectural layers and 3 external systems. Solid arrows indicate internal dependencies between Nova layers. Dotted arrows indicate external dependencies on third-party systems.

```mermaid
flowchart TB
    %% Legend
    subgraph Legend[" Legend "]
        direction LR
        L1[Layer A] --> L2[Layer B]
        L3[Layer C] -.-> L4[External]
    end

    %% External Systems
    subgraph External[" External Systems "]
        Hydration([Hydration]):::external
        Parity([Parity Primitives]):::external
        Legal([Legal Structure]):::external
    end

    %% Nova Layers
    Financial[Financial Layer]:::layer
    Social[Social Layer]:::layer
    Identity[Identity Layer]:::layer
    Customization[Customization Layer]:::layer
    Discovery[Discovery Layer]:::layer
    Entertainment[Entertainment Layer]:::layer
    XP[XP System]:::layer
    Wallet[Core Wallet]:::layer

    %% External Dependencies (dotted)
    Financial -.->|DeFi| Hydration
    Financial -.->|Predictions| Legal
    Social -.->|Messaging| Parity
    Identity -.->|DID| Parity

    %% Internal Dependencies (solid)
    Customization -->|value from| Social
    Entertainment -->|rewards| XP
    Social -->|payments| Financial

    %% Styling
    classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
    classDef layer fill:#e3f2fd,stroke:#1976d2
```
