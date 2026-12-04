import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Product } from '../data';

type ProductDrawerProps = {
  product: Product | null;
  onClose: () => void;
};

const COLORS = [
  { id: 'cream', name: 'Cream / Sand', hex: '#E8D19B' },
  { id: 'black', name: 'Obsidian Black', hex: '#171717' },
  { id: 'brown', name: 'Rust Brown', hex: '#95613D' },
] as const;

const SIZES = [
  { size: 'S', chest: '42', length: '27' },
  { size: 'M', chest: '44', length: '28' },
  { size: 'L', chest: '46', length: '29' },
  { size: 'XL', chest: '48', length: '30' },
  { size: 'XXL', chest: '50', length: '31' },
];

export default function ProductDrawer({ product, onClose }: ProductDrawerProps) {
  const [view, setView] = useState<'front' | 'back' | 'fabric'>('front');
  const [color, setColor] = useState<(typeof COLORS)[number]['id']>('cream');
  const [size, setSize] = useState('M');
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  useEffect(() => {
    if (!product) return;
    setView('front');
    setColor('cream');
    setSize('M');
    setSizeChartOpen(false);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;
  const currentColor = COLORS.find((item) => item.id === color) ?? COLORS[0];
  const currentImage = product.gallery[view];

  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <aside className="product-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <header className="drawer-header">
          <span className="mono-label">UNIPARC / PRODUCT FILE</span>
          <button className="icon-button" onClick={onClose} aria-label="Close product details"><X size={20} /></button>
        </header>
        <div className="drawer-content">
          <div className="drawer-gallery">
            <div className="drawer-image-frame" style={{ '--garment-tone': currentColor.hex } as CSSProperties}>
              <img src={currentImage} alt={`${product.name} — ${view} view`} />
              <span className="drawer-image-index">VIEW / {view.toUpperCase()}</span>
            </div>
            <div className="gallery-tabs" role="group" aria-label="Product image views">
              {(['front', 'back', 'fabric'] as const).map((tab) => (
                <button key={tab} className={view === tab ? 'is-active' : ''} onClick={() => setView(tab)} aria-pressed={view === tab}>
                  {tab === 'fabric' ? 'FABRIC DETAIL' : tab.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="drawer-details">
            <p className="section-kicker">{product.series} · DROP {product.drop}</p>
            <h2 id="drawer-title">{product.name}</h2>
            <div className="drawer-price-row"><strong>₹1,299</strong><span>HEAVYWEIGHT / 250 GSM</span></div>
            <p className="product-lore">{product.lore}</p>
            <div className="spec-list">
              <div><span>FABRIC</span><strong>250 GSM · 100% COMBED COTTON</strong></div>
              <div><span>FIT</span><strong>DROP-SHOULDER · BOXY OVERSIZED</strong></div>
              <div><span>FINISH</span><strong>DTF GRAPHIC · SOFT HAND FEEL</strong></div>
            </div>
            <div className="choice-block">
              <div className="choice-heading"><span>COLOR</span><strong>{currentColor.name}</strong></div>
              <div className="color-swatches" role="group" aria-label="Select tee color">
                {COLORS.map((item) => <button key={item.id} className={color === item.id ? 'swatch is-selected' : 'swatch'} onClick={() => setColor(item.id)} aria-label={item.name} aria-pressed={color === item.id} title={item.name} style={{ '--swatch-color': item.hex } as React.CSSProperties}><span /></button>)}
              </div>
            </div>
            <div className="choice-block">
              <div className="choice-heading"><span>SIZE</span><button className="size-chart-link" onClick={() => setSizeChartOpen((open) => !open)} aria-expanded={sizeChartOpen}>SIZE GUIDE {sizeChartOpen ? '−' : '+'}</button></div>
              <div className="size-options" role="group" aria-label="Select tee size">
                {SIZES.map((item) => <button key={item.size} className={size === item.size ? 'is-selected' : ''} onClick={() => setSize(item.size)} aria-pressed={size === item.size}>{item.size}</button>)}
              </div>
              {sizeChartOpen && <div className="size-chart">
                <p>GARMENT MEASUREMENTS · INCHES</p>
                <table><thead><tr><th>SIZE</th><th>CHEST</th><th>LENGTH</th></tr></thead><tbody>{SIZES.map((item) => <tr key={item.size}><td>{item.size}</td><td>{item.chest}</td><td>{item.length}</td></tr>)}</tbody></table>
                <small>Relaxed oversized fit. Measurements are a fit guide; verify against the final production sample. Allow ±1 in tolerance.</small>
              </div>}
            </div>
            <div className="marketplace-actions">
              <a href={product.marketplaces.amazon} target="_blank" rel="noreferrer" className="marketplace-button">BUY ON AMAZON <ArrowUpRight size={16} /></a>
              <a href={product.marketplaces.flipkart} target="_blank" rel="noreferrer" className="marketplace-button marketplace-secondary">BUY ON FLIPKART <ArrowUpRight size={16} /></a>
            </div>
            <p className="marketplace-note">Marketplace opens a product search for this drop. Confirm the selected color and size on the marketplace before checkout. Delivery, payment and returns are handled by the marketplace seller.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
