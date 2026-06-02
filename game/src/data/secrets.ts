import type { SecretsCard } from '../types';

export const SECRETS_CARDS: SecretsCard[] = [
  // ─── EXPLORATION ─────────────────────────────────────────────────────────────
  { id: 'SEC-E01', secretsType: 'EXPLORATION', duneOriginal: 'Bribery',              effect: 'Pay GLD×2 → gain any resource ×3' },
  { id: 'SEC-E02', secretsType: 'EXPLORATION', duneOriginal: 'Calculated Hire',      effect: 'Pay GLD×1 → place CGO in conflict' },
  { id: 'SEC-E03', secretsType: 'EXPLORATION', duneOriginal: 'Dispatch an Envoy',    effect: 'Place an extra agent this turn' },
  { id: 'SEC-E04', secretsType: 'EXPLORATION', duneOriginal: 'Infiltrate',           effect: "Look at opponent's hand; discard 1 card" },
  { id: 'SEC-E05', secretsType: 'EXPLORATION', duneOriginal: 'Secrets Best Kept',    effect: 'Opponent cannot play Secrets cards this round' },
  { id: 'SEC-E06', secretsType: 'EXPLORATION', duneOriginal: 'Shifting Allegiances', effect: "Swap your Trust marker with another player's on any track" },
  { id: 'SEC-E07', secretsType: 'EXPLORATION', duneOriginal: 'Truthtrance',          effect: 'Reveal top 3 market cards; buy one for free' },
  { id: 'SEC-E08', secretsType: 'EXPLORATION', duneOriginal: 'Windfall',             effect: 'Gain GLD×3' },

  // ─── AUCTION ─────────────────────────────────────────────────────────────────
  { id: 'SEC-A01', secretsType: 'AUCTION', duneOriginal: 'Ambush',             effect: '+LEV×2 to your market strength this round' },
  { id: 'SEC-A02', secretsType: 'AUCTION', duneOriginal: 'Counterattack',      effect: "Negate opponent's Auction Secrets card this round" },
  { id: 'SEC-A03', secretsType: 'AUCTION', duneOriginal: 'Rapid Mobilisation', effect: 'Deploy CGO×2 to conflict immediately' },

  // ─── ENDGAME ─────────────────────────────────────────────────────────────────
  { id: 'SEC-G01', secretsType: 'ENDGAME', duneOriginal: 'Choam Favour',               effect: 'Gain LGY×1 if you hold most GLD at game end' },
  { id: 'SEC-G02', secretsType: 'ENDGAME', duneOriginal: 'The Sleeper Must Awaken',    effect: 'Gain LGY×1 immediately' },
  { id: 'SEC-G03', secretsType: 'ENDGAME', duneOriginal: '? — verify vs physical copy', effect: 'UNCONFIRMED — check physical copy' },
];

export const SECRET_BY_ID = Object.fromEntries(SECRETS_CARDS.map(s => [s.id, s])) as Record<string, SecretsCard>;
