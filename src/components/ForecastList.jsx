export default function ForecastList({ forecast }) {
  const conditionIcons = {
    Clear: "/icons/sunny-icon.png",
    Clouds: "/icons/normal-icon.png",
    Rain: "/icons/rainy-icon.png",
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 ">
      {forecast.map((item) => (
        <div
          key={item.time}
          className="border p-2 text-center bg-blue-900 text-white rounded-md"
        >
          <p className="text-xs">
            {new Date(item.time).toLocaleTimeString([], { hour: "2-digit" })}
          </p>
          <img
            src={conditionIcons[item.condition] || conditionIcons["Clear"]}
            alt={item.condition}
            className="w-8 h-8 mx-auto"
          />
          <p className="font-semibold">{item.tempC}°C</p>
          <p className="text-xs">{item.condition}</p>
        </div>
      ))}
    </div>
  );
}

// export default function ForecastList({ forecast }) {
//   return (
//     <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
//       {forecast.map((item) => (
//         <div key={item.time} className="border rounded p-2 text-center">
//           <p className="text-xs">
//             {new Date(item.time).toLocaleTimeString([], { hour: "2-digit" })}
//           </p>
//           <p className="font-semibold">{item.tempC}°C</p>
//           <p className="text-xs">{item.condition}</p>
//         </div>
//       ))}
//     </div>
//   );
// }
