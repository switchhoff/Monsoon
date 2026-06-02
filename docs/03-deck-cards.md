# Monsoon — Deck Cards
*All cards with full schema. Verify each row against physical copy.*
*✓ = confirmed | ? = needs check*

## Schema
```
SAIL     = agent effect (card played face-down — "Sail" phase)
HARBOUR  = effect when flipped in reveal phase ("Harbour" phase)
TRASH    = alternative: trash this card for listed benefit (if any)
PRESTIGE = buying power this card generates
LEV      = combat swords generated on Harbour
```

## Location Colour Codes
```
[BLUE]     = Letter of Marque · Yeoman of York · Market Purchase · Naval Acquisition · Leadenhall Street
[PURPLE]   = Muscat · Bombay · Lamu · Zanzibar
[ORANGE]   = Cape Town · Fort Providence · Flor de la Mar · Sell Ivory · Receive Commission
[FACTION]  = any of the 8 faction-specific spaces
```

---

## SPECIAL CARDS

| # | Name | Dune Original | Qty | Cost | Faction | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | Notes | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| S1 | Exclusive Trading Rights | Spice Must Flow | 10 | 9 | — | — | `[LGY]` on purchase | — | 0 | 0 | Buy for VP; Minotaur reduces cost by `[GLD][GLD][GLD]` | ? |
| S2 | Company Charter | Foldspace | 6 | 0 | — | `[DRAW]` at Charter Rights space | return to supply | — | 0 | 0 | Free; burns agent on Charter Rights space | ? |

---

## STARTERS
*Each player starts with these. Cost 0, no faction.*

| # | Name | Dune Original | Qty | Locations | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|
| T1 | Trader's Chit | Dagger | 8 | `[BLUE]` | — | — | — | 0 | 1 | ? |
| T2 | Inland Expedition | Reconnaissance | 4 | `[PURPLE]` | — | `[TRUST]` | — | 0 | 0 | ? |
| T3 | Common Ground | Seek Allies | 4 | `[FACTION]` | — | `[BURN]` → `[ANY][ANY]` | — | 1 | 0 | ? |
| T4 | Hunting Party | Dune: The Desert Planet | 8 | `[ORANGE]` | — | `[TRUST]` | — | 0 | 0 | ? |
| T5 | Family Name | Signet Ring | 4 | `[BLUE][PURPLE][ORANGE]` | `[SGN]` | `[TRUST]` | — | 0 | 0 | ? |
| T6 | Fraternal Bond | Diplomacy | 4 | `[FACTION]` | — | `[TRUST]` | — | 0 | 0 | ? |
| T7 | Charismatic Appeal | Convincing Argument | 8 | — | — | `[ANY][ANY]` | — | 2 | 0 | ? |

---

## 🔴 CROWN / ENGLAND

| # | Name | Dune Original | Qty | Cost | Locations | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | Notes | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C1 | Royal Treasury | Opulence | 1 | 6 | `[LOC:ROYAL-EXCHANGE]` `[LOC:CROWN-LEVY]` | `[GLD][GLD][GLD]` | `[TRUST:CR]` + `[CGO]×6` | — | 0 | 0 | CHECK: "Trust and 6 troops" exact split | ? |
| C2 | Colonial Power | Firm Grip | 1 | 4 | `[LOC:ROYAL-EXCHANGE]` `[LOC:CROWN-LEVY]` `[BLUE]` | `[GLD][GLD]` if more than opponents | `[ALLY:CR]` bonus | — | 0 | 0 | | ? |
| C3 | Crown Loyalist | Imperial Spy | 2 | 2 | `[LOC:ROYAL-EXCHANGE]` `[LOC:CROWN-LEVY]` | `[BURN]` → `[SCR]` | `[TRUST:CR]` | — | 0 | 1 | | ? |
| C4 | Member of Parliament | Sardaukar Legion | 2 | 5 | `[LOC:ROYAL-EXCHANGE]` `[LOC:CROWN-LEVY]` `[BLUE]` | `[CGO][CGO]` | `[TRUST:CR]` + deploy `[CGO]` | — | 0 | 0 | | ? |
| C5 | English Merchant | Sardaukar Infantry | 2 | 1 | — | — | `[TRUST:CR]` | — | 1 | 2 | | ? |
| C6 | Lord Nicholas Childs | Liet Kynes | 1 | 5 | `[LOC:SECRET-CHANNEL]` `[LOC:UNCHARTED-WATERS]` `[PURPLE]` | — | `[TRUST:SW]` per `[TRUST:SW]` Trust held | — | 0 | 0 | Bridges Crown/Swallow | ? |
| C7 | Governor of Zanzibar | Rev. Mother Mohiam | 1 | 6 | `[LOC:ROYAL-EXCHANGE]` `[LOC:POLITICAL-PURGE]` `[LOC:COURT-WHISPERS]` | if 2+ Omani allies → `[OM][OM]` + `[IVR][IVR]` | — | — | 0 | 0 | Bridges Crown/Omani | ? |

---

## 🟢 EAST INDIA

| # | Name | Dune Original | Qty | Cost | Locations | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | Notes | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| E1 | Shipping Manifest | Space Travel | 2 | 3 | `[LOC:TRADING-EXP]` `[LOC:CHARTER-RIGHTS]` | `[DRAW]` | `[EI][EI]` | — | 0 | 0 | | ? |
| E2 | East Indiaman | Smuggler's Thopter | 2 | 4 | `[ORANGE]` | if 2+ EI allies → `[DRAW][DRAW]` | `[TRUST:EI]` + `[IVR]` | — | 0 | 0 | | ? |
| E3 | The Seraph | Guild Ambassador | 1 | 4 | `[BLUE]` | `[TRUST:EI]` OR `[IVR][IVR]` | `[ALLY:EI]` → `[EI][EI][EI]` | — | 0 | 0 | | ? |
| E4 | Company Officer | Guild Admin | 2 | 2 | `[LOC:TRADING-EXP]` `[LOC:CHARTER-RIGHTS]` `[ORANGE]` | `[BURN]` a card from hand | `[TRUST:EI]` | — | 0 | 0 | | ? |
| E5 | Illicit Sales | Spice Smuggler | 2 | 2 | `[PURPLE]` | `[IVR][IVR]` → bonus if above threshold | `[TRUST:EI]` | — | 0 | 1 | Bridges EI/Swallow | ? |
| E6 | The Minotaur | Guild Bankers | 1 | 3 | `[LOC:ROYAL-EXCHANGE]` `[LOC:TRADING-EXP]` `[LOC:CHARTER-RIGHTS]` `[BLUE]` | — | `[TRUST:EI]` + Exclusive Trading Rights costs `[GLD][GLD][GLD]` less | — | 0 | 0 | Combo with S1 | ? |

---

## 🔵 THE SWALLOW / PIRATES

| # | Name | Dune Original | Qty | Cost | Locations | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | Notes | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| W1 | Swallow Crew | Arrakis Liaison | 8 | 2 | `[BLUE][PURPLE]` | — | `[SW][SW]` | — | 0 | 0 | Qty 8 — backbone card | ? |
| W2 | Aboli | Chani | 1 | 5 | `[LOC:SECRET-CHANNEL]` `[LOC:UNCHARTED-WATERS]` `[PURPLE][ORANGE]` | — | `[SW][SW]` + recall agent + `[CHT]` | — | 0 | 0 | | ? |
| W3 | Alf Wilson | Worm Riders (SPLIT A) | 1 | 6 | `[PURPLE][ORANGE]` | `[IVR][IVR]` | `[ALLY:SW]` → `[SW][SW]` | — | 0 | 4 | SPLIT card | ? |
| W4 | Luke Jervis | Worm Riders (SPLIT B) | 1 | 6 | `[PURPLE][ORANGE]` | `[IVR][IVR]` | `[ALLY:SW]` → `[SW][SW]` | — | 0 | 4 | SPLIT card, same mechanics | ? |
| W5 | Lozi Village | Fremen Camp | 2 | 4 | `[ORANGE]` | `[IVR][IVR]` → `[CGO][CGO][CGO]` | `[SW][SW]` | — | 0 | 1 | | ? |
| W6 | Dr Reynolds | Fedaykin Death (SPLIT A) | 1 | 3 | `[PURPLE][ORANGE]` | `[BURN]` a card | `[TRUST:SW]` + if Swallow bond → `[LEV][LEV][LEV]` | — | 0 | 0 | SPLIT pair | ? |
| W7 | Jim Smiley | Fedaykin Death (SPLIT B) | 1 | 3 | `[PURPLE][ORANGE]` | `[BURN]` a card | `[TRUST:SW]` + if Swallow bond → `[LEV][LEV][LEV]` | — | 0 | 0 | SPLIT pair | ? |
| W8 | Lozi Warrior | Spice Hunter | 2 | 2 | `[LOC:SECRET-CHANNEL]` `[LOC:UNCHARTED-WATERS]` `[ORANGE]` | — | `[TRUST:SW]` + `[LEV]` + if Swallow bond → `[IVR]` | — | 0 | 1 | | ? |
| W9 | Sarah Beatty | Chrysknife | 1 | 3 | `[LOC:SECRET-CHANNEL]` `[LOC:UNCHARTED-WATERS]` `[ORANGE]` | `[GLD]` | `[LEV]` + if Swallow bond → advance `[TRUST:SW]` track | — | 0 | 1 | | ? |
| W10 | Ned Tyler | Stilgar | 1 | 5 | `[LOC:SECRET-CHANNEL]` `[LOC:UNCHARTED-WATERS]` `[PURPLE][ORANGE]` | `[CHT]` | `[SW][SW]` | — | 0 | 3 | | ? |

---

## 🟡 OMANI EMPIRE

| # | Name | Dune Original | Qty | Cost | Locations | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | Notes | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| O1 | Raid African Coast | Genetic Manipulation | 2 | 3 | `[BLUE][PURPLE]` | `[BURN]` + if another Omani in play → `[OM][OM]` | `[OM][OM]` | — | 0 | 0 | | ? |
| O2 | Arab Merchants | BG Sister | 3 | 3 | `[LOC:POLITICAL-PURGE]` `[LOC:COURT-WHISPERS]` `[BLUE]` | — | `[OM][OM]` | — | 0 | 2 | | ? |
| O3 | Prince Al-Malik | Kwisatz Haderach | 1 | 8 | — | remove any opponent's agent from a space | — | — | 0 | 0 | Requires Omani alliance to buy | ? |
| O4 | Ben Abram | Sietch Rev. Mother | 1 | 4 | `[LOC:POLITICAL-PURGE]` `[LOC:COURT-WHISPERS]` `[LOC:SECRET-CHANNEL]` `[LOC:UNCHARTED-WATERS]` | `[BURN]` | if Swallow bond → `[OM][OM][OM]` | — | 0 | 0 | | ? |
| O5 | Yasmini | Lady Jessica | 1 | 7 | `[LOC:POLITICAL-PURGE]` `[LOC:COURT-WHISPERS]` `[BLUE][PURPLE]` | `[DRAW][DRAW]` | `[OM][OM][OM]` | — | 0 | 1 | | ? |
| O6 | Zayn | Other Memory | 2 | 4 | `[PURPLE][ORANGE]` | `[DRAW]` OR draw from Omani ally discard | `[OM][OM]` | — | 0 | 0 | | ? |
| O7 | Desert Tribe | BG Initiate | 2 | 3 | `[BLUE][PURPLE][ORANGE]` | `[DRAW]` | `[TRUST:OM]` | — | 0 | 0 | All colour types — most flexible | ? |
| O8 | Reciprocal Tariff | Test of Humanity | 1 | 3 | `[LOC:POLITICAL-PURGE]` `[LOC:COURT-WHISPERS]` `[BLUE][PURPLE]` | all opponents discard a card | `[OM][OM]` | — | 0 | 0 | | ? |
| O9 | Trade Embargo | The Voice | 2 | 2 | `[PURPLE][ORANGE]` | name a space — no agent may go there this round | `[OM][OM]` | — | 0 | 0 | | ? |
| O10 | Imam | Missionaria Protectiva | 2 | 1 | `[PURPLE]` | if another Omani played this round → bonus | `[TRUST:OM]` | — | 1 | 0 | | ? |

---

## ⚪ NEUTRAL

| # | Name | Dune Original | Qty | Cost | Locations | SAIL | HARBOUR | TRASH | PRESTIGE | LEV | Notes | ✓? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | Bounty | Assassin Mission | 2 | 1 | — | — | `[GLD]` | `[GLD][GLD][GLD][GLD]` | 1 | 1 | | ? |
| N2 | Bribery | Gun Thopter | 2 | 4 | `[PURPLE][ORANGE]` | opponent loses 1 garrison unit | `[CGO]` deploy | — | 0 | 3 | | ? |
| N3 | Double-Cross | Shifting Alliances | 2 | 3 | `[BLUE][ORANGE]` | drop 1 on any track + `[IVR][IVR]` → advance 2 on any track | `[ANY][ANY]` | — | 0 | 0 | | ? |
| N4 | Under the Table | Thufir Hawat | 1 | 5 | `[FACTION][PURPLE]` | `[DRAW]` | `[TRUST]` + `[SCR]` | — | 0 | 0 | | ? |
| N5 | Promises Kept | Power Play | 3 | 5 | `[FACTION]` | — | `[ANY][ANY]` | — | 0 | 0 | Split freely between factions | ? |
