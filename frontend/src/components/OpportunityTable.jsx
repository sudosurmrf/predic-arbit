import './OpportunityTable.css';

const OpportunityTable = ({ opportunities, onExecute }) => {
  const formatPrice = (price) => `$${price.toFixed(3)}`;
  const formatProfit = (profit) => `${(profit * 100).toFixed(2)}%`;

  if (opportunities.length === 0) {
    return (
      <div className="no-opportunities">
        No arbitrage opportunities found at the moment.
      </div>
    );
  }

  return (
    <div className="opportunity-table-container">
      <table className="opportunity-table">
        <thead>
          <tr>
            <th>Market</th>
            <th>Buy YES on</th>
            <th>YES Price</th>
            <th>Buy NO on</th>
            <th>NO Price</th>
            <th>Total Cost</th>
            <th>Profit</th>
            <th>Volume</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {opportunities.map((opp) => (
            <tr key={opp.id} className={opp.profit > 0.03 ? 'high-profit' : ''}>
              <td className="market-name">{opp.marketName}</td>
              <td>{opp.buyYesOn}</td>
              <td className="price">{formatPrice(opp.yesPrice)}</td>
              <td>{opp.buyNoOn}</td>
              <td className="price">{formatPrice(opp.noPrice)}</td>
              <td className="total-cost">{formatPrice(opp.totalCost)}</td>
              <td className="profit">
                <span className={opp.profitable ? 'positive' : 'negative'}>
                  {formatProfit(opp.profit)}
                </span>
              </td>
              <td className="volume">${opp.volume.toLocaleString()}</td>
              <td>
                <button
                  className="execute-btn"
                  onClick={() => onExecute(opp)}
                  disabled={!opp.profitable}
                >
                  Execute
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OpportunityTable;