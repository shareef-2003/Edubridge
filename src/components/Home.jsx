import React from "react";
import { carData } from "../data";
import Card from "./Card";

export default function Home() {
  return (
    <section id="home">
      <div className="container">
        <div className="home_header">
          <span>Join Us</span>
          <h1>Best Learning Opportunities</h1>
          <p>
            we know how larg objects will act, but things on a small scale just
            do not act that way.
          </p>
          <a href="#" className="btn btn-red">
            Get Qoute Now{" "}
          </a>
          <a href="#" className="btn btn-transparent">
            Learn More{" "}
          </a>
        </div>
        <div className="card-container">
          {carData.map((card) => {
            const { title, id, bgColor, color, description, img } = card;
            return <Card key={id} title={title}
            description={description}
            img={img}
            color={color}
            bgColor={bgColor}
            />;
          })}
        </div>
      </div>
    </section>
  );
}
