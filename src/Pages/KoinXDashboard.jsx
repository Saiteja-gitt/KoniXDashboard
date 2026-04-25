import React, { useState } from 'react';
import { initialGains, holdingsData } from '../Data/MockData';

const KoinXDashboard = () => {
  // State for toggling disclaimer text
 const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const [isExpanded, setIsExpanded] = useState(false);

  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);  

  const getAssetIcon = (assetName) => {
    switch (assetName) {
      case 'Bitcoin':
        return <svg width="24" height="24" viewBox="0 0 32 32"><path fill="#F7931A" d="M31.13 15.17c.56-3.74-2.31-5.74-6.24-7.08l1.28-5.11l-3.11-.78l-1.24 5c-.82-.2-1.66-.4-2.48-.59l1.25-5.02l-3.11-.77l-1.28 5.12c-.68-.15-1.34-.3-1.99-.46l.01-.04l-4.29-1.07l-.83 3.33s2.31.53 2.26.56c1.26.32 1.49 1.15 1.45 1.82l-1.46 5.84c.09.02.2.05.32.09l-.33-.08l-2.04 8.18c-.15.38-.55.95-1.44.73c.03.05-2.26-.56-2.26-.56l-1.55 3.56l4.05 1.01c.75.19 1.5.39 2.24.57l-1.3 5.23l3.11.78l1.28-5.13c.85.23 1.68.44 2.49.64l-1.27 5.09l3.11.78l1.3-5.21c5.31 1 9.3.6 10.98-4.2c1.35-3.87-.07-6.1-2.86-7.55c2.04-.47 3.57-1.81 3.98-4.57zm-7.12 9.97c-.96 3.87-7.48 1.78-9.6 1.25l1.71-6.86c2.12.53 8.89 1.58 7.89 5.61zm1.07-10.02c-.88 3.52-6.31 1.74-8.08 1.3l1.55-6.22c1.77.44 7.44 1.27 6.53 4.92z"/></svg>;
      case 'Ethereum':
        return <svg width="24" height="24" viewBox="0 0 32 32"><path fill="#62688F" d="M16 2l-.27.91v17.58l.27.27l8.13-4.8z"/><path fill="#454A75" d="M16 2L7.87 15.96l8.13 4.8V2.91z"/><path fill="#62688F" d="M16 22.14l-.15.18V30l.15.44L24.14 17l-8.14 5.14z"/><path fill="#454A75" d="M16 30.44V22.14L7.87 17l8.13 13.44z"/><path fill="#8C91B1" d="M16 20.76l8.13-4.8L16 12.2z"/><path fill="#717696" d="M7.87 15.96l8.13 4.8V12.2L7.87 15.96z"/></svg>;
      case 'Tether':
        return <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#26A17B"/><path fill="#FFF" d="M17.9 14.1h4.4V11h-12.6v3.1h4.4c.1 2.3.9 4.3 2.1 5.4c-1.1.2-2.3.4-3.5.4c-1.4 0-2.8-.2-4.1-.5l-.6 2.4c1.6.4 3.3.7 5.1.7c1.3 0 2.5-.1 3.7-.4c1 1.1 2.2 2.7 3.2 5.1l2.6-1c-1-2.3-2.2-3.9-3.4-5.1c2.4-1.2 4.1-4 4.1-7.1v-.1zm-1.9 0c-.1 2.8-1.5 5.1-3.2 6c-1.6-.9-3-3.2-3.2-6h6.4z"/></svg>;
      case 'Polygon':
        return <svg width="24" height="24" viewBox="0 0 32 32"><path fill="#8247E5" d="M16 32C7.163 32 0 24.837 0 16S7.163 0 16 0s16 7.163 16 16-7.163 16-16 16zm7.662-20.932l-4.52-2.613a2.26 2.26 0 0 0-2.284 0l-4.52 2.613a2.26 2.26 0 0 0-1.13 1.958v5.226a2.26 2.26 0 0 0 1.13 1.957l4.52 2.614a2.26 2.26 0 0 0 2.284 0l4.52-2.614a2.26 2.26 0 0 0 1.13-1.957v-5.226a2.26 2.26 0 0 0-1.13-1.958z"/></svg>;
      case 'Solana':
        return <svg width="24" height="24" viewBox="0 0 32 32"><path fill="#14F195" d="M25.7 18.5h-20c-.4 0-.7.3-.7.7l-2 3.5c-.2.3-.2.7 0 1l2 3.5c.2.4.5.6.9.6h20c.4 0 .7-.3.7-.7l2-3.5c.2-.3.2-.7 0-1l-2-3.5c-.2-.4-.5-.6-.9-.6z"/><path fill="#9945FF" d="M25.7 3.5h-20c-.4 0-.7.3-.7.7l-2 3.5c-.2.3-.2.7 0 1l2 3.5c.2.4.5.6.9.6h20c.4 0 .7-.3.7-.7l2-3.5c.2-.3.2-.7 0-1l-2-3.5c-.2-.4-.5-.6-.9-.6z"/></svg>;
      case 'Cardano':
        return <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#0033AD"/><circle cx="16" cy="7" r="1.5" fill="white"/><circle cx="16" cy="25" r="1.5" fill="white"/><circle cx="7" cy="16" r="1.5" fill="white"/><circle cx="25" cy="16" r="1.5" fill="white"/></svg>;
      case 'Chainlink':
        return <svg width="24" height="24" viewBox="0 0 32 32"><path fill="#2A5ADA" d="M16 32C7.163 32 0 24.837 0 16S7.163 0 16 0s16 7.163 16 16-7.163 16-16 16zm7.5-23.3l-7.5-4.4-7.5 4.4v8.8l7.5 4.4 7.5-4.4v-8.8z"/></svg>;
      case 'Avalanche':
        return <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#E84142"/><path fill="white" d="M16 8l-8 14h16l-8-14zm0 5l4.5 8h-9l4.5-8z"/></svg>;
      case 'Dogecoin':
        return <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#C2A633"/><text x="16" y="21" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">Ð</text></svg>;
      case 'Polkadot':
        return <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#E6007A"/><circle cx="16" cy="16" r="4" fill="white"/></svg>;
      default:
        return <svg width="24" height="24"><circle cx="12" cy="12" r="10" fill="#eee"/></svg>;
    }
  };

  // 2. ADDED: Toggle function for checkboxes
const handleToggle = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };
  // 3. ADDED: Calculation Logic to define totalAfterGains
  const selectedHoldings = holdingsData.filter(item => selectedIds.includes(item.id));
 // Calculate specific losses from selected rows
  const harvestedStcgLoss = selectedHoldings.reduce((acc, item) => acc + (item.stcg < 0 ? Math.abs(item.stcg) : 0), 0);
  const harvestedLtcgLoss = selectedHoldings.reduce((acc, item) => acc + (item.ltcg < 0 ? Math.abs(item.ltcg) : 0), 0);

  // Define values for the "After Harvesting" card
  const finalStcgLoss = initialGains.stcg.losses + harvestedStcgLoss;
  const finalLtcgLoss = initialGains.ltcg.losses + harvestedLtcgLoss;

  // This defines the variable that the error was complaining about
  const totalAfterGains = (initialGains.stcg.profits - finalStcgLoss) + (initialGains.ltcg.profits - finalLtcgLoss);
// 3. NEW: Calculate Savings from selected rows. Savings cannot exceed total initial profits.
  const potentialSavingsFromHarvesting = harvestedStcgLoss + harvestedLtcgLoss;
  const totalInitialProfits = initialGains.stcg.profits + initialGains.ltcg.profits;
  const actualSavingsValue = Math.min(potentialSavingsFromHarvesting, totalInitialProfits);

  const visibleData = isExpanded ? holdingsData : holdingsData.slice(0, 5);
  return (
    <div style={{ backgroundColor: '#F7F8FA', minHeight: '100vh', padding: '30px', fontFamily: '"Inter", sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Title */}
        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#0F1629' }}>Tax Harvesting </span>
          <span 
            style={{ color: '#0052FE', fontSize: '13px', textDecoration: 'underline', marginLeft: '10px', cursor: 'pointer', position: 'relative' }}
            onMouseEnter={() => setIsHowItWorksOpen(true)}
            onMouseLeave={() => setIsHowItWorksOpen(false)}
          >
            How it works?

            {/* Tooltip Box - Now nested inside the span to ensure it anchors to the text */}
            {isHowItWorksOpen && (
              <div style={{
                position: 'absolute',
                top: '25px', // Positioned below the text
                left: '0',
                backgroundColor: '#0F1629',
                color: '#fff',
                padding: '12px 16px',
                borderRadius: '8px',
                fontSize: '12px',
                width: '300px',
                zIndex: 9999, // Extremely high z-index to stay on top
                boxShadow: '0px 8px 24px rgba(0,0,0,0.2)',
                pointerEvents: 'none' // Prevents the tooltip from flickering when the mouse moves over it
              }}>
                <div style={{ lineHeight: '1.6', fontWeight: '400', textDecoration: 'none', textAlign: 'left' }}>
                  Lorem ipsum dolor sit amet consectetur. Euismod id posuere nibh semper mattis scelerisque tellus. 
                  {/* <span style={{ color: '#0052FE', cursor: 'pointer', marginLeft: '5px', fontWeight: '600' }}>Know More</span> */}
                </div>
                {/* Tooltip Arrow */}
                <div style={{
                  position: 'absolute',
                  top: '-6px',
                  left: '20px',
                  width: '0',
                  height: '0',
                  borderLeft: '6px solid transparent',
                  borderRight: '6px solid transparent',
                  borderBottom: '6px solid #0F1629'
                }}></div>
              </div>
            )}
          </span>
        </div>

        {/* 1. COLLAPSIBLE DISCLAIMER SECTION */}
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E9EBF0', marginBottom: '30px', overflow: 'hidden' }}>
          <div 
            style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', cursor: 'pointer', alignItems: 'center' }}
            onClick={() => setIsDisclaimerOpen(!isDisclaimerOpen)}
          >
            <div style={{ color: '#0052FE', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
              <span style={{ backgroundColor: '#0052FE', color: '#fff', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' }}>i</span>
              Important Notes & Disclaimers
            </div>
            <span style={{ transition: '0.3s', transform: isDisclaimerOpen ? 'rotate(180deg)' : 'none', color: '#616E85', fontSize: '18px' }}>⌄</span>
          </div>
          
          {isDisclaimerOpen && (
            <div style={{ padding: '0 20px 20px 20px', color: '#616E85', fontSize: '13px', borderTop: '1px solid #F7F8FA', paddingTop: '15px' }}>
              <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.8' }}>
                <li>Tax-loss harvesting is currently not allowed under Indian tax regulations.</li>
                <li>Price and market value data is fetched from Coingecko.</li>
                <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
                <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
                <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
              </ul>
            </div>
          )}
        </div>

        {/* 2. HARVESTING CARDS */}
        <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', gap: '24px', width: '100%', marginBottom: '40px' }}>
          
          <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: '24px', padding: '28px', border: '1px solid #E9EBF0' }}>
            <p style={{ fontSize: '11px', fontWeight: '700', color: '#8C919E', textTransform: 'uppercase', marginBottom: '25px' }}>Pre Harvesting</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', textAlign: 'right', fontSize: '10px', fontWeight: '700', color: '#8C919E', marginBottom: '15px' }}>
              <div></div><div>SHORT-TERM</div><div>LONG-TERM</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', textAlign: 'right', marginBottom: '12px' }}>
              <div style={{ textAlign: 'left', fontSize: '14px' }}>Profits</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>${initialGains.stcg.profits}</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>${initialGains.ltcg.profits}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', textAlign: 'right', marginBottom: '35px' }}>
              <div style={{ textAlign: 'left', fontSize: '14px' }}>Losses</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>-${initialGains.stcg.losses}</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>-${initialGains.ltcg.losses}</div>
            </div>
            <div style={{ borderTop: '1px solid #F3F4F6', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#8C919E' }}>Realised Capital Gains:</span>
              <span style={{ fontSize: '32px', fontWeight: '800' }}>
                ${(initialGains.stcg.profits - initialGains.stcg.losses) + (initialGains.ltcg.profits - initialGains.ltcg.losses)}
              </span>
            </div>
          </div>

          <div style={{ flex: 1, backgroundColor: '#0052FE', color: '#fff', borderRadius: '24px', padding: '28px' }}>
            <p style={{ fontSize: '11px', fontWeight: '700', opacity: 0.7, textTransform: 'uppercase', marginBottom: '25px' }}>After Harvesting</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', textAlign: 'right', fontSize: '10px', fontWeight: '700', opacity: 0.7, marginBottom: '15px' }}>
              <div></div><div>SHORT-TERM</div><div>LONG-TERM</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', textAlign: 'right', marginBottom: '12px' }}>
              <div style={{ textAlign: 'left', fontSize: '14px' }}>Profits</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>${initialGains.stcg.profits}</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>${initialGains.ltcg.profits}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', textAlign: 'right', marginBottom: '35px' }}>
              <div style={{ textAlign: 'left', fontSize: '14px' }}>Losses</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>-${finalStcgLoss}</div>
              <div style={{ fontWeight: '700', fontSize: '18px' }}>-${finalLtcgLoss}</div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Effective Capital Gains:</span>
              <span style={{ fontSize: '32px', fontWeight: '800' }}>
                ${totalAfterGains.toLocaleString()}
              </span>
            </div>
            {selectedIds.length > 0 && actualSavingsValue > 0 && (
              <div style={{ fontSize: '13px', marginTop: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>🎉</span>
                <span>You are going to save upto <span style={{fontWeight: '800'}}>${actualSavingsValue.toLocaleString()}</span></span>
              </div>
            )}

          </div>
        </div>

        {/* 3. HOLDINGS TABLE */}
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #E9EBF0', overflow: 'hidden' }}>
          <div style={{ padding: '20px', fontWeight: '700', fontSize: '18px' }}>Holdings</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#F9FAFB' }}>
              <tr style={{ textAlign: 'right', fontSize: '11px', color: '#8C919E' }}>
                <th style={{ padding: '15px 24px', textAlign: 'left' }}>ASSET</th>
                <th style={{ padding: '15px' }}>HOLDINGS</th>
                <th style={{ padding: '15px' }}>TOTAL VALUE</th>
                <th style={{ padding: '15px' }}>SHORT-TERM</th>
                <th style={{ padding: '15px' }}>LONG-TERM</th>
                <th style={{ padding: '15px 24px' }}>AMOUNT TO SELL</th>
              </tr>
            </thead>
            <tbody>
              {visibleData.map((item) => {
                // Calculation Logic within Map
                const isSelected = selectedIds.includes(item.id);
                const amountToSellCalculation = isSelected 
                    ? `${item.holdings} ${item.symbol}` 
                    : '-';
                return (

                <tr key={item.id} style={{ borderBottom: '1px solid #F3F4F6', backgroundColor: selectedIds.includes(item.id) ? '#F2F6FF' : 'transparent' }}>
                  <td style={{ padding: '15px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => handleToggle(item.id)} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {getAssetIcon(item.asset)}
                    <div>
                      <div style={{ fontWeight: '700' }}>{item.asset}</div>
                      <div style={{ fontSize: '11px', color: '#8C919E' }}>{item.symbol}</div>
                    </div>
                    </div>
                  </td>
                  {/* Re-added Holdings & Value columns below */}
                  <td style={{ textAlign: 'right', padding: '15px' }}>
                    <div style={{ fontWeight: '700' }}>{item.holdings} {item.symbol}</div>
                    <div style={{ fontSize: '11px', color: '#8C919E' }}>${item.rate}</div>
                  </td>
                  <td style={{ textAlign: 'right', padding: '15px', fontWeight: '700' }}>
                    ${item.value.toLocaleString()}
                  </td>
                  <td style={{ textAlign: 'right', padding: '15px', fontWeight: '700', color: item.stcg >= 0 ? '#00A669' : '#FF4D4D' }}>
                    {item.stcg >= 0 ? `+$${item.stcg.toLocaleString()}` : `-$${Math.abs(item.stcg).toLocaleString()}`}
                  </td>
                  <td style={{ textAlign: 'right', padding: '15px', fontWeight: '700', color: item.ltcg >= 0 ? '#00A669' : '#FF4D4D' }}>
                    {item.ltcg >= 0 ? `+$${item.ltcg.toLocaleString()}` : `-$${Math.abs(item.ltcg).toLocaleString()}`}
                  </td>
                  <td style={{ textAlign: 'right', padding: '15px 24px', fontWeight: '700', color: isSelected ? '#0F1629' : '#8C919E' }}>
                    {amountToSellCalculation}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>

          {/* 4. ADDED: "See More" Button UI */}
         {holdingsData.length > 5 && (
            <div 
              style={{ padding: '15px', textAlign: 'center', color: '#0052FE', fontWeight: '700', cursor: 'pointer', borderTop: '1px solid #F3F4F6' }}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'See Less ⌃' : 'See More ⌄'}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default KoinXDashboard;