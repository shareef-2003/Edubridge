import React from "react";
import SectionHeader from "./SectionHeader";
import { ratingData } from "../data";
import Review from "./Review";

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="container">
        <SectionHeader
          title={"Each and every client is important "}
          description={"Anything"}
        />
        <div className="ratings">
          {ratingData.map((rating) => {
            const { id, description, img, job, name, stars } = rating;

            return (
              <Review
                key={id}
                description={description}
                img={img}
                job={job}
                name={name}
                stars={stars}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
