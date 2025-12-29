import { useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import { registerSW } from "./registerSW";

function App() {

  useEffect(() => {
    registerSW();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Dashboard />
    </div>
  );
}

export default App;
