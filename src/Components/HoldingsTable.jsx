import React from 'react';

const HoldingsTable = ({ holdings, selectedIds, onToggle }) => {
  // Guard clause to prevent crash if holdings is undefined
  if (!holdings || !Array.isArray(holdings)) return <div>No data available</div>;

  return (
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
        {holdings.map((item) => (
          <tr key={item.id} style={{ 
            borderBottom: '1px solid #F3F4F6',
            backgroundColor: selectedIds.includes(item.id) ? '#F2F6FF' : 'transparent' 
          }}>
            <td style={{ padding: '15px 24px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <input 
                type="checkbox" 
                checked={selectedIds.includes(item.id)} 
                onChange={() => onToggle(item.id)} 
              />
              <div>
                <div style={{ fontWeight: '700' }}>{item.asset}</div>
                <div style={{ fontSize: '11px', color: '#8C919E' }}>{item.symbol}</div>
              </div>
            </td>
            <td style={{ textAlign: 'right', padding: '15px' }}>
              <div style={{ fontWeight: '700' }}>{item.holdings} {item.symbol}</div>
            </td>
            <td style={{ textAlign: 'right', padding: '15px', fontWeight: '700' }}>
              ${item.value.toLocaleString()}
            </td>
            <td style={{ textAlign: 'right', padding: '15px', fontWeight: '700', color: item.stcg < 0 ? 'red' : 'green' }}>
              {item.stcg > 0 ? '+' : ''}${item.stcg.toLocaleString()}
            </td>
            <td style={{ textAlign: 'right', padding: '15px', fontWeight: '700', color: item.ltcg < 0 ? 'red' : 'green' }}>
              {item.ltcg > 0 ? '+' : ''}${item.ltcg.toLocaleString()}
            </td>
            <td style={{ textAlign: 'right', padding: '15px 24px' }}>
              {selectedIds.includes(item.id) ? `${item.holdings} ${item.symbol}` : '-'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default HoldingsData;