import { useNavigate, useSearchParams } from "react-router-dom";

export default function Map() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  return (
    <div
      className="flex h-full w-full items-center justify-center bg-secondary"
      onClick={() => navigate("form")}
    >
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        <h1>Map</h1>
        <h2>
          position: {lat}, {lng}
        </h2>
        <button
          onClick={() => {
            setSearchParams({ lat: "23", lng: "50" });
          }}
        >
          Change POS
        </button>
      </span>
    </div>
  );
}
