import { Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export default function WeatherSearch({ onSearch, loading }) {
  const [city, setCity] = useState("");

  const useLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        onSearch({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        }),
      () => alert("Location permission denied"),
    );
  };

  const clearInput = () => setCity("");

  return (
    <div className="flex gap-2 items-center">
      <div className="relative w-full">
        <input
          className="border rounded-full px-4 py-1.5 w-full pr-10"
          placeholder="Search Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        {/* Left search icon */}
        {/* <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /> */}

        {/* Right icon: Search if empty, X if typing */}
        {city ? (
          <X
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
            onClick={clearInput}
          />
        ) : (
          <Search className="absolute py-1 right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        )}
      </div>

      <Button
        onClick={() => onSearch({ city })}
        disabled={loading || !city}
        className="bg-black text-white px-4 rounded"
      >
        Search
      </Button>

      <button onClick={useLocation} className="border px-3 rounded">
        📍
      </button>
    </div>
  );
}
