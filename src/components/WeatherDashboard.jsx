import WeatherCard from "./WeatherCard";
import ForecastList from "./ForecastList";
import WeeklyForecast from "./WeeklyForecast";

export default function WeatherDashboard({ weather, forecast }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT SIDE */}
      <div className="lg:col-span-2 space-y-6">
        <WeatherCard data={weather} />
        <ForecastList forecast={forecast.hourly} />
      </div>

      {/* RIGHT SIDE */}
      <WeeklyForecast forecast={forecast.daily} />
    </div>
  );
}
