import { useState } from "react";
import ReportIncident from "./pages/ReportIncident";
import WardDashboard from "./pages/WardDashboard";
import CityDashboard from "./pages/CityDashboard";

function App() {
  const [page, setPage] = useState("report");

  return (
    <>
      <div className="navbar">
        <h3>🚨 Crisis Response System</h3>
        <div>
          <button onClick={() => setPage("report")}>Citizen</button>
          <button onClick={() => setPage("ward")}>Ward</button>
          <button onClick={() => setPage("city")}>City</button>
        </div>
      </div>

      <div className="container">
        {page === "report" && <ReportIncident />}
        {page === "ward" && <WardDashboard />}
        {page === "city" && <CityDashboard />}
      </div>
    </>
  );
}

export default App;
