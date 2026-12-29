import { useSearchParams } from "react-router-dom";

export default function useUrlPosition(): [number, number] {
  const [searchParams] = useSearchParams();

  const latParam = searchParams.get("lat");
  const lngParam = searchParams.get("lng");

  const lat = Number(latParam);
  const lng = Number(lngParam);

  return [lat, lng];
}
