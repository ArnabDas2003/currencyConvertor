import { useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState(1)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const convert = () => {
    if (currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to])
    }
  }

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat relative"
      style={{
        backgroundImage: `url("https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg")`,
      }}
    >
      {/* Dark overlay for better readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto border border-gray-200 rounded-2xl p-5 backdrop-blur-md bg-white/30 shadow-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}
        >
          {/* From Currency */}
          <div className="w-full mb-4">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              selectCurrency={from}
              onAmountChange={(amt) => setAmount(amt)}
            />
          </div>

          {/* Swap Button */}
          <div className="relative w-full flex justify-center my-3">
            <button
              type="button"
              className="border-2 border-white rounded-md bg-blue-600 text-white px-4 py-1 font-medium shadow-md hover:bg-blue-700 transition"
              onClick={swap}
            >
              swap
            </button>
          </div>

          {/* To Currency */}
          <div className="w-full mb-6">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
              amountDisable
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-blue-700 transition"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
