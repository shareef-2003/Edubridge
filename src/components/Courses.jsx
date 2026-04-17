import React from "react";
import SectionHeader from "./SectionHeader";
import { coursesData } from "../data";
import Course from "./Course";

export default function Courses() {
  return (
    <section id="courses">
      <div className="container">
        <SectionHeader
          title="Make Online education acessible"
          description="msnnsnjnkjgkdfknvnvnvnvnnmdmdmdmdm,s,s,s,s,,sldldldldlddkfkfkfkfkjgjgjgghahahahahdjdjdjjdkfkfkfkfkfkiieieieieododockckckfmmffmffmfmfmdlslslgjhdgkldfkjgldklkkdjkjkdjkdkksksjdkjsdkfjsd ksjdbfkjsbkfshidufsfx dfhnwoijs sjslkfjlskjflsfnv fjoijosdnvujeoisd hlks jgl;hgd ghghdskoijsd sllkushlkj s;dhkshkh "
        />
        <div className="courses-container">
          {coursesData.map((course) => {
            const {
              department,
              description,
              discount,
              duration,
              id,
              img,
              lessons,
              price,
              rating,
              sales,
              title,
            } = course;
            return (
              <Course
                key={id}
                department={department}
                description={description}
                discount={discount}
                duration={duration}
                img={img}
                lessons={lessons}
                price={price}
                rating={rating}
                sales={sales}
                title={title}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
