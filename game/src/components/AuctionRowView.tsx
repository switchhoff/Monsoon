import type { GameState } from '../types';
import { CARD_BY_ID, PERMANENT_AUCTION_IDS } from '../data/cards';
import { CardView } from './CardView';

interface Props {
  gameState: GameState;
  buyingPower: number;
  buyCardId: string | null;
  onSelectBuy?: (cardId: string | null) => void;
  canBuy: boolean;
}

export function AuctionRowView({ gameState, buyingPower, buyCardId, onSelectBuy, canBuy }: Props) {
  function renderSlot(cid: string | null, key: string | number, stockLabel?: string) {
    if (!cid) {
      return <div key={key} className="auction-slot-empty">Empty</div>;
    }
    const card = CARD_BY_ID[cid];
    if (!card) return null;
    const affordable = buyingPower >= card.cost;
    const isSelected = buyCardId === cid;
    return (
      <div key={cid + key} className={`auction-slot ${!canBuy || !affordable ? 'unaffordable' : ''}`}>
        <CardView
          card={card}
          selected={isSelected}
          onClick={canBuy && affordable && onSelectBuy ? () => onSelectBuy(isSelected ? null : cid) : undefined}
          disabled={!canBuy || !affordable}
          showPhase="both"
        />
        <div className="auction-cost-label">
          ✦{card.cost}
          {stockLabel && <span className="auction-stock-label"> · {stockLabel}</span>}
          {canBuy ? (affordable ? ' ✓' : ' ✗') : ''}
        </div>
      </div>
    );
  }

  const stocks = gameState.permanentStocks;

  return (
    <div className="auction-row-view">
      <div className="auction-row-header">
        <span className="auction-row-title">📜 Auction Row</span>
        {canBuy && (
          <span className="auction-row-hint">✦{buyingPower} — click to buy</span>
        )}
        <span className="auction-row-deck">Deck: {gameState.imperiumDeck.length} left</span>
      </div>

      {/* Regular rotating slots */}
      <div className="auction-row-cards">
        {gameState.auction.cards.map((cid, i) => renderSlot(cid, i))}
      </div>

      {/* Always-available section: LTR (10 supply) + Swallow Crew (8 supply) */}
      <div className="auction-permanent-section">
        <span className="auction-permanent-label">Always Available</span>
        <div className="auction-row-cards auction-permanent-cards">
          {PERMANENT_AUCTION_IDS
            .filter(cid => (stocks[cid] ?? 0) > 0)
            .map(cid => renderSlot(cid, `perm-${cid}`, `${stocks[cid]} left`))}
        </div>
      </div>
    </div>
  );
}
