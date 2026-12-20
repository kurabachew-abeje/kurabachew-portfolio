import { ArrowDownRight, Leaf, MapPin, Search, ShoppingBasket, Ticket } from 'lucide-react'

function MarketPreview() {
  return (
    <div className="preview-window market-window" aria-label="Illustrative agricultural marketplace interface">
      <div className="preview-topbar"><span className="preview-brand"><Leaf size={13} /> AgriMarket</span><span className="preview-avatar">KA</span></div>
      <div className="market-welcome"><div><span className="preview-eyebrow">FRESH FROM THE FARM</span><strong>Good morning,<br />Abebe</strong></div><span className="market-sun">☼</span></div>
      <div className="preview-search"><Search size={12} /><span>Find fresh produce</span></div>
      <div className="preview-category-row"><span>Vegetables</span><span>Grains</span><span>Fruit</span></div>
      <div className="produce-row">
        <div className="produce-art produce-tomato">●</div><div className="produce-copy"><b>Tomatoes</b><span>Fresh harvest · 2 km</span><strong>ETB 45 <small>/ kg</small></strong></div><ShoppingBasket size={16} />
      </div>
      <div className="produce-row second-produce">
        <div className="produce-art produce-grain">✳</div><div className="produce-copy"><b>Teff grain</b><span>Local farm · 4 km</span><strong>ETB 82 <small>/ kg</small></strong></div><ShoppingBasket size={16} />
      </div>
    </div>
  )
}

function TransitPreview() {
  return (
    <div className="preview-window transit-window" aria-label="Illustrative bus booking interface">
      <div className="preview-topbar"><span className="preview-brand"><Ticket size={13} /> BusExpress</span><span className="preview-menu">☰</span></div>
      <div className="transit-title"><span className="preview-eyebrow">PLAN YOUR NEXT TRIP</span><strong>Where to<br />next?</strong></div>
      <div className="route-search-card"><div className="route-fields"><span><i className="route-dot origin" /><span><small>FROM</small>Debre Markos</span></span><ArrowDownRight size={14} /><span><i className="route-dot destination" /><span><small>TO</small>Addis Ababa</span></span></div><div className="route-date"><span>TRAVEL DATE</span><b>May 28, 2026</b><span className="search-submit">Search buses <span>↗</span></span></div></div>
      <div className="trip-result"><div className="trip-logo">DM</div><div className="trip-copy"><b>Highland Express</b><span><MapPin size={10} /> 6h 20m · 08:30 AM</span></div><div className="trip-price"><span>FROM</span><b>ETB 680</b></div></div>
    </div>
  )
}

export default function ProjectPreview({ type }) {
  return type === 'market' ? <MarketPreview /> : <TransitPreview />
}
