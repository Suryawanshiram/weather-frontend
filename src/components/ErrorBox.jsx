import { AlertTriangle, Info } from "lucide-react";
import clsx from "clsx";

export default function ErrorBox({
  type = "error",
  message = "Internal error",
}) {
  const isInfo = type === "info";
  return (
    <div
      className={clsx(
        "flex flex-col sm:flex-row items-center gap-2 rounded-lg border p-4 text-center sm:text-left",
        isInfo
          ? "border-yellow-400 text-yellow-600 bg-yellow-400/10"
          : "border-red-500 text-red-600 bg-red-500/10"
      )}
    >
      {isInfo ? (
        <Info className="h-5 w-5" />
      ) : (
        <AlertTriangle className="h-5 w-5" />
      )}
      <p
        className={clsx(
          "font-poppins",
          isInfo ? "text-xs sm:text-sm" : "text-sm sm:text-base"
        )}
      >
        {message}
      </p>
    </div>
  );
}
