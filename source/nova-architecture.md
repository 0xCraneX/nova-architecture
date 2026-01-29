---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 300
  color:
    - "#e74c3c"
    - "#3498db"
    - "#9b59b6"
    - "#1abc9c"
    - "#f39c12"
    - "#e91e63"
    - "#2ecc71"
    - "#34495e"
---

# Nova 2.0 Super App Architecture

## Financial Layer

Revenue engine. Where the money comes from.

### DeFi Corner

- Hydration Dependency: Swaps, Lending, LP, V1 all depend on Hydration
- Revenue capped by fee split negotiation
- Analytics needed: Volume, swap frequency, yield tracking, user segments

#### Swaps [LIVE] $$$

- Current: ~$2.1M volume/month
- Current: ~$1.3k/month revenue (Hydration referral)
- Revenue: Hydration referral fees
- Potential: Batch fee addition (like MetaMask)
- Potential: At 0.85% fee = ~$18k/month

#### Lending/Borrow UI [NEW] $$$

- What: Reskin Hydration lending in Nova UI
- Revenue: Fee on each action (flat or % of position)
- BLOCKED BY: Hydration lending launch timeline

#### LP Provision UI [NEW] $$

- What: Reskin Hydration LP provision
- Revenue: Fee on deposits/withdrawals
- Question: Do mobile users want to LP?

#### Bridges [LIVE] $$

- XCM (410+ routes)
- Snowbridge (ETH-DOT)
  - Could add native UI with ~0.5% fee
- Chainflip (instant swaps, rev share possible)
- Houdini (has rev share model)
- Revenue: Fee on bridge transactions
- Analytics needed: Bridge volume through Nova (unknown)

#### Yield Optimizer V1 (Polkadot) [PLANNED] $$$$

- What: THE INTELLIGENCE LAYER
  - User says "I have 1000 USDC"
  - Nova scans ALL Polkadot options
  - Calculates net returns (IL, risk)
  - Recommends best, one-click deposit
- Revenue: Performance fee (X% of yield generated)
- Ceiling: Polkadot TVL
- REQUIRES: Swaps + Lending + LP all working
- DEPENDS ON: Hydration

#### Yield Optimizer V2 (Cross-Chain) [PLANNED] $$$$$

- What: Extends V1 across ALL chains via bridges
  - User has ETH on Ethereum
  - Nova scans Aave, Curve, Yearn, everything
  - Routes to best yield regardless of chain
- Revenue: Performance fee (same model)
  - Batch call: 99.5% to protocol, 0.5% captured
- Ceiling: ALL of DeFi (no Polkadot TVL cap)
- REQUIRES: V1 complete + Bridge infrastructure
- ESCAPES: Hydration dependency

### Staking [LIVE] $$$

- Analytics needed: Staker behavior, churn, revenue per user
- Strategic: More stake through Nova = more validators we can run

#### DOT/KSM Staking

- Current: 3M+ DOT in nomination pools
- Current: 3-4 validators
- Zero-fee = key differentiator
- Revenue Options:
  - A: Commission on rewards
  - B: Validators pay for routing ("kingmaking")
  - C: Expand validator set if profitable
- To Do: Review if Kusama validators make sense
- To Do: Can we increase commission 5% to 7%?
- To Do: Check competitor pool commissions

#### Parachain Staking [LIVE] $

- Multiple networks supported
- Needs cost review (collators, indexers)
- To Do: Remove dead networks (Zeitgeist = noob trap)
- To Do: Talk to projects about grants/collator revenue

### Payments & Fiat [LIVE] $

#### On/Off Ramps

- Partners: Mercuryo, Banxa, MoonPay
- Revenue: Rev-share (unknown %)
- Question: Room to renegotiate?

#### Polkadot Debit Card

- Via Mercuryo/Mastercard
- EEA only
- Revenue: Interchange fees
- Analytics needed: Active cards, volume

#### Payment Rails [PLANNED]

- What: "Send crypto to anyone"
- Reframe of Crypto Gifts
- Social payments with context
- FEEDS INTO: Social Layer

### Prediction Markets

- Legal: Singapore Ltd, jurisdictions, KYC requirements
- "This is the biggest bet in the doc"

#### Nova Shots (Free-to-Play) [LIVE] - Cost Center

- Performance: 21k wallets, 2.8M transactions
- Prize pool: ~$25k USDC per event
- User retention: 89% repeat rate
- BLAST Partnership (ends June 2026, 3 events left)
- Purpose: User acquisition funnel
  - Users onboarded here use all other features
- How it works:
  - Free 1000 BLAST tokens per tournament
  - Trade team tokens (XYK pools on Hydration)
  - Prices move based on demand
  - Winners share prize pool
- FEEDS INTO: All monetizable features

#### Nova Shots (Real-Money) [PLANNED] $$$$$ - HIGHEST CEILING

- What: Convert F2P to real deposits
- Revenue:
  - Trading fees on every swap
  - Spread capture on pools
  - Rake on prize pool distributions
- Why esports: Polymarket owns politics, sports betting saturated
- Advantage: We control pools, fees, experience end-to-end
- Expansion: Beyond BLAST to any CS/Dota match
- BLOCKED BY: Legal structure
  - Singapore Ltd activation
  - Jurisdiction decisions
  - KYC implementation
  - Geo-blocking
- To Do: Founder decision on exploring further

## Social Layer

Daily engagement. Makes cosmetics valuable. Network effects. (~6 months out)

- Source: Parity Primitives (external dependency)
- Positioning: "Secure and encrypted" - reason to switch from Telegram
- Strategic: Features don't monetize directly but MULTIPLY everything else
- "If user opens app 5x/day instead of 5x/week, transaction volume follows"

### Chat [PLANNED - PARITY]

- Encrypted messaging
- Context-rich (see sender's badges, status, cosmetics)
- ENABLES: Cosmetics value (the "flex factor")

### Contacts [PLANNED - PARITY]

- On-chain contact book
- ENABLES: Social payments, discovery

### Groups [PLANNED - PARITY]

- Community spaces
- Token-gated access (requires Identity layer)
- ENABLES: Community building, retention

### Social Payments [PLANNED]

- Send crypto with context
- Activity feed (like Venmo)
- "Venmo for crypto"
- DEPENDS ON: Chat + Contacts

## Identity Layer

Lock-in through portable reputation. Trust without doxxing. (~6 months out)

- Source: Parity Primitives (external dependency)

### DID (Decentralized Identity) [PLANNED - PARITY]

- Own your identity across apps

### Credentials [PLANNED - PARITY]

- Verifiable claims
- ENABLES: Token-gated groups

### Reputation [PLANNED - PARITY]

- On-chain history builds trust
- Portable across ecosystem

### Proof of Personhood [PLANNED - PARITY]

- Human verification without full KYC
- Anti-bot, anti-sybil
- ENABLES: Fair airdrops, trusted interactions

## Customization Layer

Revenue + Engagement + Lock-in all at once.

- CRITICAL: Value depends on Social Layer existing
  - "Discord makes money from profile customizations because others see them"
  - "Themes only you see are less valuable"
- Economics: Zero marginal cost after creation
- Lock-in: Time invested in cosmetics = emotional attachment

### Wallet Themes [PLANNED]

- Dark mode variants
- Color schemes (Polkadot pink, Kusama black, seasonal)
- Partner branded themes
- Minimalist vs detailed options

### Profile Customization [PLANNED]

- Badges (achievement-based, status-based)
- Frames and borders
- Animated elements
- Custom backgrounds

### Stickers & Emojis [PLANNED]

- Custom packs (pay to unlock)
- Sender uses, recipient sees but must pay to use
- Viral acquisition mechanic

### Rarity Tiers [PLANNED]

- Common, Rare, Legendary
- Time-limited exclusives create urgency

### Acquisition Paths

- Earn via XP (time investment)
- Purchase directly (financial investment)
- Some items XP-only
- Some items cash-only
- Some items either
- Privacy option: hide if preferred

## Discovery Layer

Daily opens. Find opportunities.

### DApp Browser [LIVE] $

- 100+ networks supported
- Best Polkadot discoverability platform
- Revenue: Sponsored placements, featured badges
- To Do: Popular section = only revenue-generating dApps
- To Do: "Featured" partnerships for money/rev share
- To Do: Block/redirect competitors (e.g., staking dashboard)

### News Feed [NEW]

- Ecosystem news
- Daily engagement driver
- Partner content opportunities

### Alerts & Opportunities [PARTIAL]

- Price alerts
- Yield opportunities
- Governance notifications

### Banner Ads [NEW] $

- CPM/CPC model
- Promote revenue features internally
- Requires: Analytics to know reach

### Push Notifications [LIVE] $

- Feature promotion
- Partner announcements (paid)
- To Do: Determine acceptable frequency

### Asset Screen [LIVE] $

- Sponsored token placements
- To Do: Remove non-beneficial defaults
- To Do: "Add more networks" button
- To Do: Prioritize active networks over dead chains

## Entertainment Layer

Onboarding. Daily engagement. Fun.

### Nova Shots

- See Prediction Markets in Financial Layer

### Quests [PLANNED]

- Daily quests
- Weekly quests
- Tournament/event quests
- PART OF: XP System

## XP System

The connective tissue. The steering mechanism.

- "XP is not a reward. XP is how we direct user behavior."
- Every feature can award XP. We decide the weights.
- Weights are tunable to drive whatever behavior matters most.

### Core Mechanics

#### Points / Levels

- Visible progression

#### Decay (10% monthly)

- Keeps users engaged, can't hit level and stop

#### Lifetime Score (separate)

- Permanent, rewards long-term loyalty

### XP Sources (what earns XP)

- Staking earns XP
- Trading/Swaps earn XP
- DeFi actions earn XP
- Nova Shots participation earns XP
- Governance voting earns XP
- Social actions earn XP (when Social Layer exists)
- Referrals earn XP (with anti-gaming measures)

### XP Unlocks (what XP gets you)

- Cosmetics (themes, badges, frames, animated)
- Status (leaderboard position, visible rank)
- Raffles & Rewards (prize drawings, airdrops)
- Temporary sticker/emoji usage

### Quests

- Daily
- Weekly
- Tournament/Event-based

### Leaderboards

- Social proof, competition

### Partner Task Integration [PLANNED] $$

- Partners pay for task inclusion

## Core Wallet

The free footpath. Table stakes. Everything else sits on this.

### Account Management [LIVE]

- Create wallet
- Import wallet
- Cloud backup (Google/Apple)
- Multi-account support

### Network Support [LIVE]

- 100+ networks (Substrate + EVM)
- To Do: Add popular ETH L2s
- To Do: Feasibility of Solana, etc.

### Connectivity [LIVE]

- WalletConnect v2
- DApp browser integration

### Hardware Wallets [LIVE]

- Ledger support
- Polkadot Vault integration

### Governance [LIVE] $

- Full OpenGov support
- Voting interface
- Delegation registry
- Potential: Premium governance tools

### Address Book [PLANNED]

- UX improvement

### Multi-chain History [PLANNED]

- UX improvement

### Light Clients [PLANNED]

- Trustless, censorship-resistant
