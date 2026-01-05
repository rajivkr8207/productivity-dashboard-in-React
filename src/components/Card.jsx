import React from "react";
import { Link } from "react-router-dom";

const Card = ({ item }) => {
  return (
    <>
      <Link to={item.link}>
        <div
          className="max-w-sm hover:scale-105 transition h-md mx-auto p-8 rounded-lg shadow-lg bg-cover bg-center relative"
          style={{
            backgroundImage:
              `url(${item.image})`,
          }}
        >
          <div className="bg-[var(--primary-bg)]/30 backdrop-blur-sm p-6 rounded-lg">
            <h2 className="text-3xl font-bold mb-3 ">{item.title}</h2>
            <p className="">{item.description}</p>
          </div>
        </div>
      </Link>
    </>
  );
};

export default Card;
