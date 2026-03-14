import React from 'react';
import Listing from './components/Listing';
import itemsData from './data/etsy.json';
import type { ListingItem } from './types/etsy';
import './app.css';

const typedItems = itemsData as ListingItem[];

function App() {
  return <Listing items={typedItems} />;
}

export default App;