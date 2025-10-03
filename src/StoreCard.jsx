import React from 'react';

const StoreCard = ({ store, areaCode }) => {
  // Check if any product triggers an OOS or DOI alert (DOI < 3 days)
  const needsAlert = store.products.some(p => 
    p.status === 'OOS' || (p.doi !== 'N/A' && p.doi < 3)
  );

  const handleWhatsAppAlert = (productName, status) => {
    // --- WhatsApp Alert Simulation ---
    const message = `
      🚨 OOS/Low Stock Alert: Refill Now!
      Area: ${areaCode}
      Store: ${store.store_name} (${store.store_id})
      Product: ${productName} 
      Status: ${status}
    `;
    
    // REQUIREMENT: Print to console to simulate the alert action
    console.log("------------------------------------------");
    console.log("🔔 Faking WhatsApp Alert (Check Console) 🔔");
    console.log(message);
    console.log("------------------------------------------");
  };

  return (
    <div className={`store-card ${needsAlert ? 'alert-active' : ''}`}>
      <h3>{store.store_name} ({store.store_id})</h3>
      
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>DOI (Days)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {store.products.map((product, index) => {
            // Determine if this specific product needs an alert
            const isAlert = product.status === 'OOS' || (product.doi !== 'N/A' && product.doi < 3);
            
            return (
              <tr key={index} className={isAlert ? 'row-alert' : ''}>
                <td>{product.name}</td>
                <td>
                  <strong>{product.status}</strong>
                </td>
                <td>{product.doi}</td>
                <td>
                  {/* Button to fake the WhatsApp alert */}
                  {isAlert && (
                    <button 
                      className="alert-button"
                      onClick={() => handleWhatsAppAlert(product.name, product.status)}
                    >
                      Alert WhatsApp
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StoreCard;