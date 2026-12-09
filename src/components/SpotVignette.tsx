import React from "react";

interface Props {
  id: string;
  alt?: string;
}

export default function SpotVignette({ id, alt = "" }: Props) {
  return (
    <div className="art-plate-wrap">
      <img
        src={`/art/${id}.webp`}
        alt={alt}
        width={960}
        height={720}
        loading="eager"
        decoding="async"
        className="art-plate"
      />
    </div>
  );
}
