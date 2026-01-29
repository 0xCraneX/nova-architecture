---
mermaid:
  theme: default
  flowchart:
    curve: basis
---

# Nova Value Chains: What Enables What

This diagram shows **FEEDS INTO** and **ENABLES** relationships between Nova features.
- **FEEDS INTO**: Feature A provides direct value/users to Feature B
- **ENABLES**: Feature A makes Feature B possible or valuable

Arrow direction: FROM enabler TO enabled feature (A enables B means A --> B)

```mermaid
flowchart LR
    %% ============================================
    %% LEGEND
    %% ============================================
    subgraph Legend["Legend"]
        direction TB
        L1[Key Enabler]:::enabler
        L2[Value Multiplier]:::multiplier
        L3[Standard Feature]
        L1 -->|"FEEDS INTO"| L3
        L2 -->|"ENABLES"| L3
    end

    %% ============================================
    %% FINANCIAL LAYER - User Acquisition & Revenue
    %% ============================================
    subgraph Financial["Financial Layer"]
        direction TB
        PaymentRails["Payment Rails"]:::enabler
        NovaShotsF2P["Nova Shots F2P"]:::enabler
        Swaps["Swaps"]
        Lending["Lending"]
        Staking["Staking"]
        YieldOptV1["Yield Optimizer V1"]
        YieldOptV2["Yield Optimizer V2"]
    end

    %% Nova Shots F2P feeds into all monetizable features
    NovaShotsF2P -->|"FEEDS INTO"| Swaps
    NovaShotsF2P -->|"FEEDS INTO"| Lending
    NovaShotsF2P -->|"FEEDS INTO"| Staking
    NovaShotsF2P -->|"FEEDS INTO"| SocialPayments
    NovaShotsF2P -->|"FEEDS INTO"| YieldOptV1

    %% Payment Rails feeds into Social Layer
    PaymentRails -->|"FEEDS INTO"| SocialPayments

    %% ============================================
    %% SOCIAL LAYER - Engagement & Network Effects
    %% ============================================
    subgraph Social["Social Layer"]:::multiplier
        direction TB
        Chat["Chat"]
        Contacts["Contacts"]
        Groups["Groups"]
        SocialPayments["Social Payments"]
    end

    %% Chat enables cosmetics value and social payments
    Chat -->|"ENABLES"| Cosmetics
    Chat -->|"ENABLES"| SocialPayments

    %% Contacts enables social payments and discovery
    Contacts -->|"ENABLES"| SocialPayments
    Contacts -->|"ENABLES"| Discovery

    %% Groups enables community
    Groups -->|"ENABLES"| Community["Community Building"]
    Groups -->|"ENABLES"| Retention["User Retention"]

    %% ============================================
    %% IDENTITY LAYER - Trust & Access
    %% ============================================
    subgraph Identity["Identity Layer"]
        direction TB
        Credentials["Credentials"]
        ProofOfPersonhood["Proof of Personhood"]
        DID["DID"]
        Reputation["Reputation"]
    end

    %% Credentials enables token-gated groups
    Credentials -->|"ENABLES"| Groups

    %% Proof of Personhood enables fair airdrops and trust
    ProofOfPersonhood -->|"ENABLES"| FairAirdrops["Fair Airdrops"]
    ProofOfPersonhood -->|"ENABLES"| TrustedInteractions["Trusted Interactions"]

    %% ============================================
    %% CUSTOMIZATION LAYER - Monetization & Lock-in
    %% ============================================
    subgraph Customization["Customization Layer"]
        direction TB
        Cosmetics["Cosmetics"]
        Themes["Wallet Themes"]
        Badges["Badges & Frames"]
        Stickers["Stickers & Emojis"]
    end

    %% CRITICAL: Social Layer enables Customization value
    Social -->|"ENABLES"| Customization

    %% ============================================
    %% XP SYSTEM - Steering Mechanism
    %% ============================================
    subgraph XPSystem["XP System"]:::enabler
        direction TB
        XP["XP Core"]:::enabler
        Quests["Quests"]
        Leaderboards["Leaderboards"]
    end

    %% XP System enables cosmetics, status, and rewards
    XP -->|"ENABLES"| Cosmetics
    XP -->|"ENABLES"| Status["Status"]
    XP -->|"ENABLES"| RafflesRewards["Raffles & Rewards"]

    %% ============================================
    %% DISCOVERY LAYER - Daily Opens
    %% ============================================
    subgraph DiscoveryLayer["Discovery Layer"]
        direction TB
        Discovery["Discovery"]
        DAppBrowser["DApp Browser"]
        NewsFeed["News Feed"]
    end

    %% ============================================
    %% STYLING
    %% ============================================
    classDef enabler fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef multiplier fill:#d4edda,stroke:#27ae60,stroke-width:2px
    classDef default fill:#f8f9fa,stroke:#6c757d,stroke-width:1px

    %% Apply styles to key enablers
    class PaymentRails,NovaShotsF2P,XP enabler
    class Social multiplier
```

## Key Insights

### Critical Enablers (Yellow)
1. **Nova Shots F2P** - User acquisition funnel that feeds ALL monetizable features
2. **Payment Rails** - Enables social payments context
3. **XP System** - Steering mechanism that enables cosmetics, status, and rewards

### Value Multipliers (Green)
1. **Social Layer** - Makes cosmetics valuable ("the flex factor")
   - "Discord makes money from profile customizations because others see them"
   - Without social, customization has less value

### Key Value Chains
1. **Nova Shots F2P --> [Swaps, Lending, Staking, Social Payments]** - User acquisition funnel
2. **Social Layer --> Customization Layer** - Value enabler (CRITICAL dependency)
3. **XP System --> [Cosmetics, Status, Raffles]** - Engagement steering
4. **Identity Layer --> Social Layer** - Trust and access control
