---
mermaid:
  theme: default
  flowchart:
    curve: basis
---

# Nova Dependencies: What Blocks What

This diagram shows all DEPENDS ON, REQUIRES, and BLOCKED BY relationships across Nova features. Red nodes indicate features currently blocked by external dependencies. Gray nodes are external systems outside Nova's control.

```mermaid
flowchart LR
    %% Legend
    subgraph Legend[" Legend "]
        direction TB
        LB[Blocked]:::blocked
        LL[Live]:::live
        LE([External]):::external
    end

    %% External Systems
    subgraph Ext[" External Systems "]
        Hydration([Hydration]):::external
        Parity([Parity Primitives]):::external
        Legal([Legal Structure]):::external
    end

    %% Financial Layer - DeFi
    subgraph DeFi[" Financial: DeFi "]
        Swaps[Swaps LIVE]:::live
        Lending[Lending NEW]:::blocked
        LP[LP Provision]:::blocked
        Bridges[Bridges LIVE]:::live
        YieldV1[Yield V1]:::blocked
        YieldV2[Yield V2]:::blocked
    end

    %% Financial Layer - Predictions
    subgraph Predictions[" Financial: Predictions "]
        ShotsF2P[Nova Shots F2P]:::live
        ShotsReal[Nova Shots Real-Money]:::blocked
    end

    %% Social Layer
    subgraph SocialL[" Social Layer "]
        Chat[Chat]
        Contacts[Contacts]
        Groups[Groups]
        SocialPay[Social Payments]
    end

    %% Identity Layer
    subgraph IdentityL[" Identity Layer "]
        DID[DID]
        Creds[Credentials]
        Rep[Reputation]
        PoP[Proof of Personhood]
    end

    %% Customization Layer
    subgraph CustomL[" Customization Layer "]
        Themes[Themes]
        Profiles[Profiles]
        Stickers[Stickers]
    end

    %% DeFi Dependencies
    Swaps -.->|revenue| Hydration
    Lending -.->|BLOCKED BY| Hydration
    LP -.->|BLOCKED BY| Hydration
    YieldV1 -->|REQUIRES| Swaps
    YieldV1 -->|REQUIRES| Lending
    YieldV1 -->|REQUIRES| LP
    YieldV1 -.->|DEPENDS ON| Hydration
    YieldV2 -->|REQUIRES| YieldV1
    YieldV2 -->|REQUIRES| Bridges

    %% Prediction Dependencies
    ShotsReal -.->|BLOCKED BY| Legal

    %% Social Dependencies
    Chat -.->|DEPENDS ON| Parity
    Contacts -.->|DEPENDS ON| Parity
    Groups -.->|DEPENDS ON| Parity
    Groups -->|REQUIRES| DID
    SocialPay -->|DEPENDS ON| Chat
    SocialPay -->|DEPENDS ON| Contacts

    %% Identity Dependencies
    DID -.->|DEPENDS ON| Parity
    Creds -.->|DEPENDS ON| Parity
    Rep -.->|DEPENDS ON| Parity
    PoP -.->|DEPENDS ON| Parity

    %% Customization Dependencies
    Themes -->|value from| SocialL
    Profiles -->|value from| SocialL
    Stickers -->|value from| SocialL

    %% Styling
    classDef blocked fill:#ffcccc,stroke:#e74c3c,stroke-width:3px
    classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
    classDef live fill:#d4edda,stroke:#27ae60
```
