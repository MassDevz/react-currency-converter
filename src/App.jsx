import { useState } from "react";
import bg from "./assets/bg.jpg";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");

  const data = useCurrencyInfo(from.toLowerCase());
  const keys = Object.keys(data);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    const rate = data[to.toLowerCase()];
    if (!rate) return;

    setConvertedAmount(Number((amount * rate).toFixed(4)));
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center gap-8 px-4 py-8"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center leading-tight">
        International Currency Converter
      </h1>

      <div className="w-full max-w-[900px] rounded-xl border border-white bg-white/10 backdrop-blur-lg shadow-2xl flex flex-col items-center justify-center gap-8 px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <div className="relative flex flex-col items-center justify-center gap-6 w-full">
          <InputBox
            keys={keys}
            readOnly={false}
            label="From"
            setAmount={setAmount}
            amount={amount}
            currency={from}
            setCurrency={setFrom}
          />

          <button
            onClick={swap}
            className="z-10 absolute bg-green-500 text-white px-4 py-2 rounded-xl font-semibold text-base sm:text-xl md:text-2xl border-2 border-white"
          >
            Swap
          </button>

          <InputBox
            keys={keys}
            readOnly={true}
            label="To"
            setAmount={setAmount}
            amount={convertedAmount}
            currency={to}
            setCurrency={setTo}
          />
        </div>

        <button
          onClick={convert}
          className="bg-blue-600 text-white w-full max-w-[800px] py-4 md:py-6 rounded-xl text-lg sm:text-xl md:text-2xl font-semibold"
        >
          Convert {from} to {to}
        </button>
      </div>
    </div>
  );
}

export default App;