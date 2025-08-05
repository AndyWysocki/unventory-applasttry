import React, { useState } from 'react';

const sampleInventory = [
  { barcode: '123456789', name: 'Golabki', quantity: 20, price: '$10.99' },
  { barcode: '987654321', name: 'Pierogi', quantity: 50, price: '$8.49' }
];

export default function App() {
  const [scanInput, setScanInput] = useState('');
  const [items, setItems] = useState(sampleInventory);
  const foundItem = items.find(item => item.barcode === scanInput);

  return (
    <div style={{ padding: 20 }}>
      <h1>Black Sheep Inventory</h1>
      <input
        type="text"
        value={scanInput}
        placeholder="Scan or type barcode..."
        onChange={(e) => setScanInput(e.target.value)}
        style={{ padding: 8, width: 300 }}
      />
      <div style={{ marginTop: 20 }}>
        {foundItem ? (
          <div>
            <h3>{foundItem.name}</h3>
            <p>Qty: {foundItem.quantity}</p>
            <p>Price: {foundItem.price}</p>
            <p><em>Prompt: restock, deduct, set count</em></p>
          </div>
        ) : scanInput ? (
          <p>Item not found. Add new?</p>
        ) : null}
      </div>
    </div>
  );
}
