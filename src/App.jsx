import { useState } from "react";
import { fetchWeather, fetchForecast } from "./lib/weatherApi";
import WeatherSearch from "./components/WeatherSearch";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import ErrorBox from "./components/ErrorBox";
import { Loader2 } from "lucide-react";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async (params) => {
    setLoading(true);
    setError("");
    try {
      const [w, f] = await Promise.all([
        fetchWeather(params),
        fetchForecast(params),
      ]);
      setWeather(w);
      setForecast(f.forecast);
    } catch (e) {
      setError(e.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4 border gap-4 mt-4">
      <WeatherSearch onSearch={search} loading={loading} />

      {loading && (
        <div className="flex justify-center items-center my-4">
          <Loader2 className="animate-spin" />
        </div>
      )}

      {error && <ErrorBox message={error} />}

      {weather && <WeatherCard data={weather} />}
      {forecast && <ForecastList forecast={forecast} />}
    </div>
  );
}
