import { useState } from "react";
import ReportIncident from "./pages/ReportIncident";
import WardDashboard from "./pages/WardDashboard";
import CityDashboard from "./pages/CityDashboard";

function App() {
  const [page, setPage] = useState("report");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Integrated Crisis Response Platform</h2>

      <button onClick={() => setPage("report")}>Citizen</button>
      <button onClick={() => setPage("ward")}>Ward Dashboard</button>
      <button onClick={() => setPage("city")}>City Dashboard</button>

      <hr />

      {page === "report" && <ReportIncident />}
      {page === "ward" && <WardDashboard />}
      {page === "city" && <CityDashboard />}
    </div>
  );
}

export default App;
