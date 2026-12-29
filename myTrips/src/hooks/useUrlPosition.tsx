import { useSearchParams } from "react-router-dom";

export default function useUrlPosition(): [number, number] {
  const [searchParams] = useSearchParams();

  const latParam = searchParams.get("lat");
  const lngParam = searchParams.get("lng");

  const lat = latParam !== null ? Number(latParam) : 0;
  const lng = lngParam !== null ? Number(lngParam) : 0;

  return [lat, lng];
}
