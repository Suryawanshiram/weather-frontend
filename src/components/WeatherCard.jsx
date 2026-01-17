export default function WeatherCard({ data }) {
  if (!data) return null;

  const { location, current } = data;

  const conditionIcons = {
    Clear: "/icons/sunny-icon.png",
    Sunny: "/icons/sunny-icon.png",
    Clouds: "/icons/normal-icon.png",
    Overcast: "/icons/normal-icon.png",
    Rain: "/icons/rainy-icon.png",
    Drizzle: "/icons/rainy-icon.png",
  };

  const weatherIcon =
    conditionIcons[current.condition] || "/icons/normal-icon.png";

  return (
    <div className="bg-blue-900 text-white rounded-xl p-6 space-y-4">
      {/* LOCATION */}
      <h2 className="text-xl font-semibold">
        {location.city}, {location.country}
      </h2>

      {/* TEMP + ICON */}
      <div className="flex items-center gap-4">
        <img src={weatherIcon} alt={current.condition} className="w-14 h-14" />
        <div className="text-5xl font-bold">{current.tempC}°C</div>
      </div>

      <p className="opacity-80">{current.condition}</p>

      {/* AIR CONDITIONS */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <img
            src="/icons/sunny-icon.png"
            className="w-6 h-6"
            alt="Feels like"
          />
          <p>Feels like: {current.feelsLikeC}°C</p>
        </div>

        <div className="flex items-center gap-2">
          <img src="/icons/humidity.svg" className="w-6 h-6" alt="Humidity" />
          <p>Humidity: {current.humidity}%</p>
        </div>

        <div className="flex items-center gap-2">
          <img src="/icons/normal.png" className="w-6 h-6" alt="Wind" />
          <p>Wind: {current.windKph} km/h</p>
        </div>

        <p className="opacity-70">
          Updated: {new Date(current.updatedAt).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}

// export default function WeatherCard({ data }) {
//   const { location, current } = data;

//   return (
//     <div className="border rounded p-4 space-y-2">
//       <h2 className="text-lg font-semibold">
//         {location.city}, {location.country}
//       </h2>

//       <div className="text-3xl font-bold">{current.tempC}°C</div>
//       <p>{current.condition}</p>

//       <div className="grid grid-cols-2 gap-2 text-sm">
//         <p>Feels like: {current.feelsLikeC}°C</p>
//         <p>Humidity: {current.humidity}%</p>
//         <p>Wind: {current.windKph} km/h</p>
//         <p>Updated: {new Date(current.updatedAt).toLocaleTimeString()}</p>
//       </div>
//     </div>
//   );
// }
