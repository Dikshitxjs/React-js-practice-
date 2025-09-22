import React, { useState } from "react";

function MyComponent() {
  const [car, setCar] = useState({
    year: 2025,
    make: "Swift",
    model: "Mustang",
  });

  function handleYearChange(e) {
    setCar(c => ({ ...c, year: e.target.value }));
  }

  function handleMakeChange(e) {
    setCar(c => ({ ...c, make: e.target.value }));
  }

  function handleModelChange(e) {
    setCar(c => ({ ...c, model: e.target.value }));
  }

  return (
    <>
      <p>
        Your favourite car is: {car.year} {car.make} {car.model}
      </p>

      <input
        type="number"
        value={car.year}
        onChange={handleYearChange}
        placeholder="Enter year"
      />
      <input
        type="text"
        value={car.make}
        onChange={handleMakeChange}
        placeholder="Enter make"
      />
      <input
        type="text"
        value={car.model}
        onChange={handleModelChange}
        placeholder="Enter model"
      />
    </>
  );
}

export default MyComponent;
