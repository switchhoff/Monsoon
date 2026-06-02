# Monsoon — Card Ground Truth
*Complete card schema with symbols. Verify mechanics against physical copy.*

---

## SYMBOL LEGEND

### Resources
| Symbol | Meaning | Replaces |
|---|---|---|
| `[IVR]` | 🐘 Ivory | Spice |
| `[CHT]` | 🗺️ Charts | Water |
| `[GLD]` | 🪙 Gold | Solari |
| `[CGO]` | 📦 Cargo | Troops |

### Actions & Tokens
| Symbol | Meaning | Visual |
|---|---|---|
| `[DRAW]` | Draw a card | green box |
| `[SWD]` | Sword / combat strength | crossed blades |
| `[SCR]` | Secrets card | sealed letter |
| `[LGY]` | Legacy Point (VP) | compass |
| `[SGN]` | Take Signet action | signet ring |
| `[AGT]` | Place an agent | figure |
| `[TRASH]` | Trash this card | flame |
| `[ALLY]` | Faction alliance bonus | handshake |

### Influence
| Symbol | Meaning |
|---|---|
| `[CR]` | 👑 Crown influence |
| `[EI]` | 🏭 East India influence |
| `[SW]` | ⚓ Swallow influence |
| `[OM]` | 🌙 Omani influence |
| `[ANY]` | Any one faction influence |

### Board Location Colours
*Colour icons appear on cards — agent can go to any space of that colour.*

| Symbol | Colour | Spaces it unlocks |
|---|---|---|
| `[GRN]` | 🟩 Green | any Indian Ocean space: Letter of Marque · Yeoman of York · Market Purchase · Naval Acquisition · Leadenhall Street |
| `[PUR]` | 🟣 Purple | Muscat · Bombay · Lamu · Zanzibar |
| `[YEL]` | 🟡 Yellow | Cape Town · Fort Providence · Flor de la Mar |
| `[FACTION]` | all 4 | any of the 8 faction-specific spaces |

### Board Location Spaces (named)
*Send your agent specifically here when you play this card.*

**Faction Spaces (2 per faction — only accessible via that faction's cards or colour match):**
| Symbol | Space Name | Faction |
|---|---|---|
| `[LOC:TRADING-EXP]` | Trading Expedition | 🟢 East India |
| `[LOC:CHARTER-RIGHTS]` | Charter Rights | 🟢 East India |
| `[LOC:POLITICAL-PURGE]` | Political Purge | 🟡 Omani |
| `[LOC:COURT-WHISPERS]` | Court Whispers | 🟡 Omani |
| `[LOC:ROYAL-EXCHANGE]` | Royal Exchange | 🔴 Crown |
| `[LOC:CROWN-LEVY]` | Crown Levy | 🔴 Crown |
| `[LOC:SECRET-CHANNEL]` | Secret Channel | 🔵 Swallow |
| `[LOC:UNCHARTED-WATERS]` | Uncharted Waters | 🔵 Swallow |

**Indian Ocean Spaces (5 — green):**
| Symbol | Space Name |
|---|---|
| `[LOC:LETTER-OF-MARQUE]` | Letter of Marque |
| `[LOC:YEOMAN-OF-YORK]` | Yeoman of York |
| `[LOC:MARKET-PURCHASE]` | Market Purchase |
| `[LOC:NAVAL-ACQUISITION]` | Naval Acquisition |
| `[LOC:LEADENHALL-ST]` | Leadenhall Street |

**Market Spaces (2):**
| Symbol | Space Name |
|---|---|
| `[LOC:SELL-IVORY]` | Sell Ivory |
| `[LOC:RECEIVE-COMMISSION]` | Receive Commission |

**Ivory Collection Spaces (3 — yellow):**
| Symbol | Space Name |
|---|---|
| `[LOC:CAPE-TOWN]` | Cape Town |
| `[LOC:FORT-PROV]` | Fort Providence |
| `[LOC:FLOR]` | Flor de la Mar |

**Purple Spaces (4):**
| Symbol | Space Name |
|---|---|
| `[LOC:MUSCAT]` | Muscat |
| `[LOC:BOMBAY]` | Bombay |
| `[LOC:LAMU]` | Lamu |
| `[LOC:ZANZIBAR]` | Zanzibar |

---

## CARD SCHEMA
```
### Card Name  *(Dune: Original)*
> Qty: N | Cost: N | Faction: symbol

Locations: colour icons + named spaces where agent can go
Agent:     effect when played face-down as agent
Reveal:    effect when flipped during reveal phase
Persuasion: N
Notes:     anything uncertain or worth flagging
```

---

## SPECIAL CARDS

---
### Spice Must Flow  *(Dune: Spice Must Flow)*
> Qty: 10 | Cost: 9 | Faction: —

```
Locations: — (not played as agent)
Agent:     —
Reveal:    [LGY] on purchase; immediate Victory
Persuasion: 0
Notes:     Bought from market for VP; Minotaur card reduces cost by [GLD][GLD][GLD]
```

---
### Company Charter  *(Dune: Foldspace)*
> Qty: 6 | Cost: 0 | Faction: — (available to all)

```
Locations: [LOC:CHARTER-RIGHTS]
Agent:     [DRAW]
Reveal:    return card to supply (not discard)
Persuasion: 0
Notes:     Charter Rights board space is an East India space — free but burns your agent
```

---

## STARTERS

---
### Trader's Chit  *(Dune: Dagger)*
> Qty: 8 | Cost: 0 | Faction: —

```
Locations: [GRN]
Agent:     —
Reveal:    [SWD]
Persuasion: 0
```

---
### Inland Expedition  *(Dune: Reconnaissance)*
> Qty: 4 | Cost: 0 | Faction: —

```
Locations: [PUR]
Agent:     —
Reveal:    [ANY]
Persuasion: 0
```

---
### Common Ground  *(Dune: Seek Allies)*
> Qty: 4 | Cost: 0 | Faction: —

```
Locations: [FACTION]
Agent:     —
Reveal:    [TRASH] → [ANY][ANY]
Persuasion: 1
```

---
### Hunting Party  *(Dune: Dune, The Desert Planet)*
> Qty: 8 | Cost: 0 | Faction: —

```
Locations: [YEL]
Agent:     —
Reveal:    [ANY]
Persuasion: 0
Notes:     Yellow = ivory collection spaces (Cape Town, Fort Providence, Flor de la Mar)
```

---
### Family Name  *(Dune: Signet Ring)*
> Qty: 4 | Cost: 0 | Faction: —

```
Locations: [GRN] [PUR] [YEL]
Agent:     [SGN] take your leader's signet ability
Reveal:    [ANY]
Persuasion: 0
```

---
### Fraternal Bond  *(Dune: Diplomacy)*
> Qty: 4 | Cost: 0 | Faction: —

```
Locations: [FACTION]
Agent:     —
Reveal:    [ANY]
Persuasion: 0
```

---
### Charismatic Appeal  *(Dune: Convincing Argument)*
> Qty: 8 | Cost: 0 | Faction: —

```
Locations: —
Agent:     —
Reveal:    [ANY][ANY]
Persuasion: 2
```

---

## IMPERIUM DECK — 🔴 CROWN / ENGLAND

---
### Royal Treasury  *(Dune: Opulence)*
> Qty: 1 | Cost: 6 | Faction: 🔴 Crown

```
Locations: [LOC:ROYAL-EXCHANGE] [LOC:CROWN-LEVY]
Agent:     [GLD][GLD][GLD]
Reveal:    [CR] + [CGO][CGO][CGO][CGO][CGO][CGO]
Persuasion: 0
Notes:     "3 solari; influence and 6 troops" — CHECK exact split
```

---
### Colonial Power  *(Dune: Firm Grip)*
> Qty: 1 | Cost: 4 | Faction: 🔴 Crown

```
Locations: [LOC:ROYAL-EXCHANGE] [LOC:CROWN-LEVY] [GRN]
Agent:     [GLD][GLD] → gain more gold than any opponent shows
Reveal:    [ALLY:CR] bonus if Crown alliance held
Persuasion: 0
Notes:     "2 solari > other factions; emperor alliance bonus"
```

---
### Crown Loyalist  *(Dune: Imperial Spy)*
> Qty: 2 | Cost: 2 | Faction: 🔴 Crown

```
Locations: [LOC:ROYAL-EXCHANGE] [LOC:CROWN-LEVY]
Agent:     [TRASH] → [SCR]
Reveal:    [CR] + [SWD]
Persuasion: 0
```

---
### Member of Parliament  *(Dune: Sardaukar Legion)*
> Qty: 2 | Cost: 5 | Faction: 🔴 Crown

```
Locations: [LOC:ROYAL-EXCHANGE] [LOC:CROWN-LEVY] [GRN]
Agent:     [CGO][CGO]
Reveal:    [CR] + deploy [CGO] to conflict
Persuasion: 0
```

---
### English Merchant  *(Dune: Sardaukar Infantry)*
> Qty: 2 | Cost: 1 | Faction: 🔴 Crown

```
Locations: —
Agent:     —
Reveal:    [CR] + [SWD][SWD]
Persuasion: 1
```

---
### Lord Nicholas Childs  *(Dune: Liet Kynes)*
> Qty: 1 | Cost: 5 | Faction: 🔴 Crown + 🔵 Swallow

```
Locations: [LOC:SECRET-CHANNEL] [LOC:UNCHARTED-WATERS] [PUR]
Agent:     —
Reveal:    [SW] per [SW] influence you hold (doubles up)
Persuasion: 0
Notes:     "2x inf per Fremen" — bridges Crown/Swallow. Checks at LOC:SW and purple.
```

---
### Governor of Zanzibar  *(Dune: Reverend Mother Mohiam)*
> Qty: 1 | Cost: 6 | Faction: 🔴 Crown + 🟡 Omani

```
Locations: [LOC:ROYAL-EXCHANGE] [LOC:POLITICAL-PURGE] [LOC:COURT-WHISPERS]
Agent:     if 2+ Omani allies in play → [OM][OM] + [IVR][IVR]
Reveal:    —
Persuasion: 0
Notes:     "if 2x BG in play: 2 inf, 2 spice" — bridges Crown/Omani
```

---

## IMPERIUM DECK — 🟢 EAST INDIA

---
### Shipping Manifest  *(Dune: Space Travel)*
> Qty: 2 | Cost: 3 | Faction: 🟢 East India

```
Locations: [LOC:TRADING-EXP] [LOC:CHARTER-RIGHTS]
Agent:     [DRAW]
Reveal:    [EI][EI]
Persuasion: 0
```

---
### East Indiaman  *(Dune: Smuggler's Thopter)*
> Qty: 2 | Cost: 4 | Faction: 🟢 East India

```
Locations: [YEL]
Agent:     if 2+ East India allies → [DRAW][DRAW]
Reveal:    [EI] + [IVR]
Persuasion: 0
Notes:     Yellow = ivory spaces; "if 2 SG: draw 2 cards"
```

---
### The Seraph  *(Dune: Guild Ambassador)*
> Qty: 1 | Cost: 4 | Faction: 🟢 East India

```
Locations: [GRN]
Agent:     [EI] OR [IVR][IVR]
Reveal:    [ALLY:EI] → [EI][EI][EI]
Persuasion: 0
Notes:     "SG OR 2 spice; SG alliance: 3 inf"
```

---
### Company Officer  *(Dune: Guild Admin)*
> Qty: 2 | Cost: 2 | Faction: 🟢 East India

```
Locations: [LOC:TRADING-EXP] [LOC:CHARTER-RIGHTS] [YEL]
Agent:     [TRASH] a card from hand
Reveal:    [EI]
Persuasion: 0
```

---
### Illicit Sales  *(Dune: Spice Smuggler)*
> Qty: 2 | Cost: 2 | Faction: 🟢 East India + 🔵 Swallow

```
Locations: [PUR]
Agent:     [IVR][IVR] → gain bonus ivory above threshold
Reveal:    [EI] + [SWD]
Persuasion: 0
Notes:     "2 spice > ^; SG + inf, sword" — bridges EI/Swallow via purple spaces
```

---
### The Minotaur  *(Dune: Guild Bankers)*
> Qty: 1 | Cost: 3 | Faction: 🟢 East India

```
Locations: [LOC:ROYAL-EXCHANGE] [LOC:TRADING-EXP] [LOC:CHARTER-RIGHTS] [GRN]
Agent:     —
Reveal:    [EI] + Spice Must Flow costs [GLD][GLD][GLD] less this turn
Persuasion: 0
Notes:     "SMF costs 3 less" — combo enabler for Spice Must Flow rush
```

---

## IMPERIUM DECK — 🔵 THE SWALLOW / PIRATES

---
### Swallow Crew  *(Dune: Arrakis Liaison)*
> Qty: 8 | Cost: 2 | Faction: 🔵 Swallow + 🟡 Omani

```
Locations: [GRN] [PUR]
Agent:     —
Reveal:    [SW][SW]
Persuasion: 0
Notes:     Qty 8 — backbone Swallow card; green + purple access
```

---
### Aboli  *(Dune: Chani)*
> Qty: 1 | Cost: 5 | Faction: 🔵 Swallow + 🟡 Omani + 🔴 Crown

```
Locations: [LOC:SECRET-CHANNEL] [LOC:UNCHARTED-WATERS] [PUR] [YEL]
Agent:     —
Reveal:    [SW][SW] + recall one of your agents + [CHT]
Persuasion: 0
Notes:     "2 inf + retreat an agent + water" — strong tempo card
```

---
### Alf Wilson  *(Dune: Worm Riders — SPLIT card A)*
> Qty: 1 | Cost: 6 | Faction: 🔵 Swallow + 🟡 Omani

```
Locations: [PUR] [YEL]
Agent:     [IVR][IVR]
Reveal:    [ALLY:SW] → [SW][SW] + [SWD][SWD][SWD][SWD]
Persuasion: 0
Notes:     SPLIT — unique card, unique art from Luke Jervis
```

---
### Luke Jervis  *(Dune: Worm Riders — SPLIT card B)*
> Qty: 1 | Cost: 6 | Faction: 🔵 Swallow + 🟡 Omani

```
Locations: [PUR] [YEL]
Agent:     [IVR][IVR]
Reveal:    [ALLY:SW] → [SW][SW] + [SWD][SWD][SWD][SWD]
Persuasion: 0
Notes:     SPLIT — unique card, unique art from Alf Wilson. Same mechanics.
```

---
### Lozi Village  *(Dune: Fremen Camp)*
> Qty: 2 | Cost: 4 | Faction: 🔵 Swallow

```
Locations: [YEL]
Agent:     [IVR][IVR] → [CGO][CGO][CGO]
Reveal:    [SW][SW] + [SWD]
Persuasion: 0
Notes:     Yellow = ivory/Swallow spaces; "2 spice > 3 troops; 2 inf, sword"
```

---
### Dr Reynolds  *(Dune: Fedaykin Death Squad — SPLIT card A)*
> Qty: 1 | Cost: 3 | Faction: 🔵 Swallow + 🟡 Omani

```
Locations: [PUR] [YEL]
Agent:     [TRASH] a card from hand
Reveal:    [SW] + if ally bonded → [SWD][SWD][SWD]
Persuasion: 0
Notes:     "trash; inf + bond? = 3 swords"
```

---
### Jim Smiley  *(Dune: Fedaykin Death Squad — SPLIT card B)*
> Qty: 1 | Cost: 3 | Faction: 🔵 Swallow + 🟡 Omani

```
Locations: [PUR] [YEL]
Agent:     [TRASH] a card from hand
Reveal:    [SW] + if ally bonded → [SWD][SWD][SWD]
Persuasion: 0
Notes:     Same mechanics as Dr Reynolds, unique art. SPLIT pair.
```

---
### Lozi Warrior  *(Dune: Spice Hunter)*
> Qty: 2 | Cost: 2 | Faction: 🔵 Swallow + 🔴 Crown

```
Locations: [LOC:SECRET-CHANNEL] [LOC:UNCHARTED-WATERS] [YEL]
Agent:     —
Reveal:    [SW] + [SWD] + if Swallow bond → [IVR]
Persuasion: 0
```

---
### Sarah Beatty  *(Dune: Chrysknife)*
> Qty: 1 | Cost: 3 | Faction: 🔵 Swallow + 🔴 Crown

```
Locations: [LOC:SECRET-CHANNEL] [LOC:UNCHARTED-WATERS] [YEL]
Agent:     [GLD]
Reveal:    [SWD] + if Swallow bond → advance on Swallow influence track
Persuasion: 0
```

---
### Ned Tyler  *(Dune: Stilgar)*
> Qty: 1 | Cost: 5 | Faction: 🔵 Swallow + 🟡 Omani + 🔴 Crown

```
Locations: [LOC:SECRET-CHANNEL] [LOC:UNCHARTED-WATERS] [PUR] [YEL]
Agent:     [CHT]
Reveal:    [SW][SW] + [SWD][SWD][SWD]
Persuasion: 0
Notes:     "water; 2 inf, 3 swords" — best combat Swallow card
```

---

## IMPERIUM DECK — 🟡 OMANI EMPIRE

---
### Raid African Coast  *(Dune: Genetic Manipulation)*
> Qty: 2 | Cost: 3 | Faction: 🟡 Omani + 🔵 Swallow

```
Locations: [GRN] [PUR]
Agent:     [TRASH] AND if another Omani card in play → [OM][OM]
Reveal:    [OM][OM]
Persuasion: 0
Notes:     "trash AND if another → 2 inf"
```

---
### Arab Merchants  *(Dune: Bene Gesserit Sister)*
> Qty: 3 | Cost: 3 | Faction: 🟡 Omani + 🟢 East India

```
Locations: [LOC:POLITICAL-PURGE] [LOC:COURT-WHISPERS] [GRN]
Agent:     —
Reveal:    [OM][OM] + [SWD][SWD]
Persuasion: 0
Notes:     "BG, green" location — bridges Omani/East India
```

---
### Prince Al-Malik  *(Dune: Kwisatz Haderach)*
> Qty: 1 | Cost: 8 | Faction: 🟡 Omani

```
Locations: — (no location requirement)
Agent:     remove any opponent's agent from a board space
Reveal:    —
Persuasion: 0
Notes:     Must hold Omani alliance to purchase. "send anyone from —"
           Most powerful Omani card.
```

---
### Ben Abram  *(Dune: Sietch Reverend Mother)*
> Qty: 1 | Cost: 4 | Faction: 🟡 Omani + 🔵 Swallow

```
Locations: [LOC:POLITICAL-PURGE] [LOC:COURT-WHISPERS] [LOC:SECRET-CHANNEL] [LOC:UNCHARTED-WATERS]
Agent:     [TRASH] a card
Reveal:    if Swallow alliance → [OM][OM][OM]
Persuasion: 0
Notes:     "trash; FR bond? = 3 inf" — rewards holding both Omani + Swallow
```

---
### Yasmini  *(Dune: Lady Jessica)*
> Qty: 1 | Cost: 7 | Faction: 🟡 Omani + 🟢 East India + 🔵 Swallow (BG + green + purple)

```
Locations: [LOC:POLITICAL-PURGE] [LOC:COURT-WHISPERS] [GRN] [PUR]
Agent:     [DRAW][DRAW]
Reveal:    [OM][OM][OM] + [SWD]
Persuasion: 0
Notes:     "draw two cards; 3 inf, sword" — highest cost Omani card
```

---
### Zayn  *(Dune: Other Memory)*
> Qty: 2 | Cost: 4 | Faction: 🟡 Omani + 🔵 Swallow

```
Locations: [PUR] [YEL]
Agent:     [DRAW] OR draw from Omani ally's discard
Reveal:    [OM][OM]
Persuasion: 0
Notes:     "draw OR BG from —" — card draw variant
```

---
### Desert Tribe  *(Dune: Bene Gesserit Initiate)*
> Qty: 2 | Cost: 3 | Faction: 🟡 Omani + 🔵 Swallow + 🔴 Crown

```
Locations: [GRN] [PUR] [YEL]
Agent:     [DRAW]
Reveal:    [OM]
Persuasion: 0
Notes:     Goes to all three colour types — most flexible placement in game
```

---
### Reciprocal Tariff  *(Dune: Test of Humanity)*
> Qty: 1 | Cost: 3 | Faction: 🟡 Omani + 🔵 Swallow + 🔴 Crown

```
Locations: [LOC:POLITICAL-PURGE] [LOC:COURT-WHISPERS] [GRN] [PUR]
Agent:     opponents must each discard a card
Reveal:    [OM][OM]
Persuasion: 0
Notes:     "opponents disc—; 2 inf" — disruption card
```

---
### Trade Embargo  *(Dune: The Voice)*
> Qty: 2 | Cost: 2 | Faction: 🟡 Omani + 🔵 Swallow

```
Locations: [PUR] [YEL]
Agent:     name a board space — no agent may go there this round
Reveal:    [OM][OM]
Persuasion: 0
Notes:     "block a space from —; 2 inf" — strong board control
```

---
### Imam  *(Dune: Missionaria Protectiva)*
> Qty: 2 | Cost: 1 | Faction: 🟡 Omani

```
Locations: [PUR]
Agent:     if another Omani card already in play this round → bonus
Reveal:    [OM]
Persuasion: 1
Notes:     "if another BG, ^; 1 inf" — cheap Omani chain enabler
```

---

## IMPERIUM DECK — ⚪ NEUTRAL

---
### Bounty  *(Dune: Assassin Mission)*
> Qty: 2 | Cost: 1 | Faction: —

```
Locations: —
Agent:     —
Reveal:    [GLD] + [SWD]
Persuasion: 1
Notes:     [TRASH] → [GLD][GLD][GLD][GLD] (alternative use)
```

---
### Bribery  *(Dune: Gun Thopter)*
> Qty: 2 | Cost: 4 | Faction: —

```
Locations: [PUR] [YEL]
Agent:     opponent loses one garrison unit from current conflict
Reveal:    [SWD][SWD][SWD] + deploy [CGO]
Persuasion: 0
Notes:     "opp loses garrison; 3 swords, deploy"
```

---
### Double-Cross  *(Dune: Shifting Alliances)*
> Qty: 2 | Cost: 3 | Faction: —

```
Locations: [GRN] [YEL]
Agent:     drop 1 step on any influence track + pay [IVR][IVR] → advance 2 steps on any influence track
Reveal:    [ANY][ANY]
Persuasion: 0
Notes:     Trade depth on one faction for a double-step on another — pivoting card
```

---
### Under the Table  *(Dune: Thufir Hawat)*
> Qty: 1 | Cost: 5 | Faction: —

```
Locations: [FACTION] [PUR]
Agent:     [DRAW]
Reveal:    [ANY] + [SCR]
Persuasion: 0
Notes:     "draw; inf, intrigue" — goes to any faction space + purple spaces
```

---
### Promises Kept  *(Dune: Power Play)*
> Qty: 3 | Cost: 5 | Faction: —

```
Locations: [FACTION]
Agent:     —
Reveal:    [ANY][ANY]  (split freely between factions)
Persuasion: 0
Notes:     "gain two inf/trust" — strong late-game pivot; goes any faction space
```

---

## SECRETS CARDS
*Numbered. Split: Exploration / Auction / Endgame.*

### Exploration Secrets
| ID | Dune Original | Effect |
|---|---|---|
| SEC-E01 | Bribery | Pay [GLD][GLD] → [ANY][ANY][ANY] |
| SEC-E02 | Calculated Hire | Pay [GLD] → place [CGO] in conflict |
| SEC-E03 | Dispatch an Envoy | Place an extra [AGT] this turn |
| SEC-E04 | Infiltrate | Look at opponent's hand; discard 1 |
| SEC-E05 | Secrets Best Kept | Opponent cannot play Secrets this round |
| SEC-E06 | Shifting Allegiances | Swap your influence marker with another player's |
| SEC-E07 | Truthtrance | Reveal top 3 market cards; buy one free |
| SEC-E08 | Windfall | Gain [GLD][GLD][GLD] |

### Auction Secrets
| ID | Dune Original | Effect |
|---|---|---|
| SEC-A01 | Ambush | + [SWD][SWD] to your conflict strength |
| SEC-A02 | Counterattack | Negate opponent's combat Secrets card |
| SEC-A03 | Rapid Mobilization | Deploy [CGO][CGO] to conflict immediately |

### Endgame Secrets
| ID | Dune Original | Effect |
|---|---|---|
| SEC-G01 | Choam Favour | [LGY] if you hold most [GLD] |
| SEC-G02 | The Sleeper Must Awaken | Gain [LGY] immediately |
| SEC-G03 | ? | CHECK against physical copy |

*All Secrets effects approximate — verify against your copy.*

---

## MARKET DAYS
*Numbered. Tiered 1–3.*

| ID | Tier | 1st | 2nd | 3rd |
|---|---|---|---|---|
| MKT-1A | 1 | [LGY][LGY] + flag | — | — |
| MKT-1B | 1 | [LGY][LGY] + flag | — | — |
| MKT-1C | 1 | [LGY][LGY] + flag | — | — |
| MKT-2A | 2 | [SCR] + [GLD][GLD] | [IVR][IVR][IVR][IVR][IVR] | — |
| MKT-2B | 2 | [IVR][IVR][IVR][IVR][IVR] | — | — |
| MKT-2C | 2 | [SCR] + [IVR][IVR][IVR] | — | — |
| MKT-3A | 3 | [LGY][LGY] + flag:[SCR][IVR][IVR][GLD][GLD] | [LGY] + flag:[IVR][IVR][IVR][IVR][IVR] | — |
| MKT-3B | 3 | [LGY][LGY] + flag:[IVR][IVR][IVR][IVR][IVR] | [LGY] + flag:[IVR][IVR][IVR] | — |
| MKT-3C | 3 | [LGY][LGY] + flag:[SCR][IVR][IVR][IVR] | [LGY] + flag:[IVR][IVR][IVR] | — |

---

## LEADER BOARDS (People)

| Monsoon Leader | Dune House | Signet A | Monsoon A | Signet B | Monsoon B |
|---|---|---|---|---|---|
| Tom Courtney | Thorvald | Trader | Sailor | Captain | Hunter |
| Guy Courtney | Atreides | Savvy Accounting | Art of the Deal | Plan Ahead | Second Pick |
| Baron William Courtney | Harkonnen | Vested Interest | Money Talks | Inheritance | Nobility |
| Dorian Courtney | Richese | Desert Gold | Blood Money | Royal Privilege | Early Promotion |

---

## OPEN ITEMS
- [ ] **Verify SEC-G03** and total Endgame Secrets count against physical copy
- [ ] **Market Days tier 2 rewards** — 2nd/3rd place reward columns unclear from sheet view
