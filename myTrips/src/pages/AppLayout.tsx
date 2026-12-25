import Map from "../components/Map";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  return (
    <div className="flex justify-between">
      <Sidebar />
      <Map />
    </div>
  );
}
