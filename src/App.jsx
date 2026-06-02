import ForecastCard from "./components/Forecast/ForecastCard.jsx";
import { useWeather } from "./hooks/useWeather";

function App() {
  const { weatherData, isLoading, error } = useWeather();

  return (
    <main className="min-h-screen bg-[#d8d8d8] px-4 py-6 text-slate-900 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-center">
      <section className="mx-auto flex w-full max-w-[1400px] h-[90vh] min-h-[800px] flex-col overflow-hidden rounded-[40px] bg-[#f5f7fb] shadow-2xl">
        <div className="flex-1 overflow-hidden p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Forecast Preview</h1>
            <p className="mt-2 text-slate-500">Only the forecast layout and design are shown here.</p>
          </div>

          {isLoading && (
            <div className="text-center font-semibold text-slate-400 py-20">
              Fetching the latest weather...
            </div>
          )}

          {error && (
            <div className="rounded-[16px] bg-red-50 p-6 text-center text-red-600 font-bold">
              {error}
            </div>
          )}

          {weatherData?.daily && (
            <ForecastCard data={weatherData.daily} unit="C" onOpenOutlook={() => null} />
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
