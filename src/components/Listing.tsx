import React from 'react';
import type { ListingItem } from '../types/etsy';

interface ListingProps {
  items?: ListingItem[];
}

const Listing: React.FC<ListingProps> = ({ items = [] }) => {
  const truncateTitle = (title: string | undefined): string => {
    if (!title) return '';
    if (title.length <= 50) return title;
    return title.slice(0, 50) + '…';
  };

  const formatPrice = (currency_code: string, price: string): string => {
    const numericPrice = parseFloat(price).toFixed(2);
    switch (currency_code) {
      case 'USD': return `$${numericPrice}`;
      case 'EUR': return `€${numericPrice}`;
      case 'GBP': return `£${numericPrice}`;
      default: return `${currency_code} ${numericPrice}`;
    }
  };

  const getStockLevel = (quantity: number): 'low' | 'medium' | 'high' => {
    if (quantity <= 10) return 'low';
    if (quantity <= 20) return 'medium';
    return 'high';
  };

  return (
    <div className="product-grid"> {/* изменено с "listing" на "product-grid" */}
      {items.map(item => (
        <div key={item.listing_id} className="product-card">
          <img
            src={item.MainImage?.url_570xN || 'https://via.placeholder.com/570xN?text=No+Image'}
            alt={item.title}
            className="product-image"
          />
          <div className="product-info">
            <h3 className="product-title">{truncateTitle(item.title)}</h3>
            <div className="price-container">
              <div className="product-price">{formatPrice(item.currency_code, item.price)}</div>
              <span className={`stock-badge stock-${getStockLevel(item.quantity)}`}>
                {item.quantity} left
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Listing;