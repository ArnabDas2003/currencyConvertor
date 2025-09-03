export default function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false
}) {
  return (
    <div className="bg-white rounded-lg p-3 flex justify-between items-center shadow-sm">
      <div className="flex flex-col">
        <label className="text-gray-500 text-sm mb-1">{label}</label>
        <input
          type="number"
          className="bg-transparent outline-none text-lg font-medium"
          placeholder="0"
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
          disabled={amountDisable}
        />
      </div>

      <div className="flex flex-col items-end">
        <label className="text-gray-500 text-sm mb-1">Currency Type</label>
        <select
          className="bg-transparent outline-none text-lg font-medium"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
