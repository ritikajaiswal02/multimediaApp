import React from "react";
import Card from "./Card";
import "./CardsGrid.css";

const CardsGrid = ({ cards }) => {
  return (
    <div className="cards-grid">
      {cards.map((card, idx) => (
        <Card key={idx} {...card} />
      ))}
    </div>
  );
};

export default CardsGrid;
