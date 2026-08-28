import { useState } from "react";
import Checkbox from "./components/Checkbox";
import nestedCheckboxData from "./constants/checkboxData";
function App() {
  const [checked, setChecked] = useState({ 1: true, 3: true });

  const handleChecked = (e, id) => {
    setChecked((prev) => {
      const newState = { ...prev, [id]: e.target.checked };
      return newState;
    });
  };
  return (
    <Checkbox
      data={nestedCheckboxData}
      checked={checked}
      setChecked={handleChecked}
    />
  );
}

export default App;
