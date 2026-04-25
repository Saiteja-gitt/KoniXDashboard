const GainsCard = ({ title, data, variant, savings }) => {
  const isBlue = variant === 'blue';
  const netSTCG = data.stcg.profits - data.stcg.losses;
  const netLTCG = data.ltcg.profits - data.ltcg.losses;
  const total = netSTCG + netLTCG;

  return (
    <div className={`p-8 rounded-3xl border ${isBlue ? 'bg-[#0052fe] text-white border-transparent shadow-xl' : 'bg-white text-slate-900 border-gray-200'}`}>
      <h2 className={`text-sm font-bold uppercase tracking-wider mb-8 ${isBlue ? 'text-white/70' : 'text-slate-400'}`}>
        {title}
      </h2>
      
      {/* Grid for Profits/Losses */}
      <div className="space-y-4 mb-10">
        <div className="grid grid-cols-3 text-right text-xs font-bold uppercase opacity-60">
          <div></div><div>Short-term</div><div>Long-term</div>
        </div>
        <div className="grid grid-cols-3 text-right items-center">
          <div className="text-left text-sm font-medium">Profits</div>
          <div className="font-bold text-lg">${data.stcg.profits.toLocaleString()}</div>
          <div className="font-bold text-lg">${data.ltcg.profits.toLocaleString()}</div>
        </div>
        <div className="grid grid-cols-3 text-right items-center">
          <div className="text-left text-sm font-medium">Losses</div>
          <div className="font-bold text-lg">-${data.stcg.losses.toLocaleString()}</div>
          <div className="font-bold text-lg">-${data.ltcg.losses.toLocaleString()}</div>
        </div>
        <div className="grid grid-cols-3 text-right items-center pt-2 border-t border-black/5">
          <div className="text-left text-sm font-medium">Net Capital Gains</div>
          <div className="font-bold text-lg">${netSTCG.toLocaleString()}</div>
          <div className="font-bold text-lg">${netLTCG.toLocaleString()}</div>
        </div>
      </div>

      <div className="pt-6 border-t border-black/10 flex justify-between items-center">
        <span className="text-base font-semibold opacity-80">
          {isBlue ? 'Effective Capital Gains:' : 'Realised Capital Gains:'}
        </span>
        <span className="text-4xl font-black">${total.toLocaleString()}</span>
      </div>

      {isBlue && savings > 0 && (
        <div className="mt-6 bg-white/10 border border-white/20 rounded-xl p-3 text-center text-sm font-bold">
          🎉 You are going to save upto ${savings.toLocaleString()}
        </div>
      )}
    </div>
  );
};
export default GainsCard;