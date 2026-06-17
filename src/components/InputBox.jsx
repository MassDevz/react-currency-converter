function InputBox({
  label,
  amount,
  currency,
  setCurrency,
  setAmount,
  readOnly,
  keys,
}) {
  return (
    <div className="bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10 md:gap-20 px-4 sm:px-8 md:px-10 py-6 md:py-8 w-full max-w-[800px] rounded-xl text-base sm:text-xl md:text-2xl">
      
      <div className="flex items-start flex-col justify-center gap-3 sm:gap-6 w-full">
        <label className="text-gray-500">{label}</label>

        <input
          readOnly={readOnly}
          min={0}
          onChange={(e) => !readOnly && setAmount(Number(e.target.value))}
          className="bg-gray-200 px-2 py-2 rounded-lg w-full sm:w-[200px] font-semibold outline-none"
          type="number"
          value={amount}
        />
      </div>

      <div className="flex items-start sm:items-end flex-col justify-center gap-3 sm:gap-6 w-full">
        <label className="text-gray-500">Currency Type</label>

        <select
          onChange={(e) => setCurrency(e.target.value)}
          value={currency}
          className="bg-gray-200 px-2 py-2 rounded-lg font-semibold w-full sm:w-[200px] outline-none"
        >
          {keys.map((currency) => (
            <option key={currency} value={currency.toUpperCase()}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;