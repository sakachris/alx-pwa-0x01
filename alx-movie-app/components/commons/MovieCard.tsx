import { MovieProps } from "@/interfaces";
import Image from "next/image";
import React from "react";

const MovieCard: React.FC<MovieProps> = ({
  title,
  posterImage,
  releaseYear,
}) => {
  const imageSrc =
    posterImage && posterImage.trim() !== ""
      ? posterImage
      : "/images/placeholder.jpg"; // fallback image

  return (
    <div className="h-[563px]">
      <div className="relative w-full h-[430px]">
        <Image
          src={imageSrc}
          alt={title || "Movie poster"}
          fill
          className="rounded-md hover:cursor-pointer object-cover"
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          // 👆 Tells Next.js how much width the image should use at different breakpoints
        />
      </div>

      <div className="flex justify-between py-4">
        <p className="text-xl font-bold">{title}</p>
        <p className="text-xl text-[#E2D609]">{releaseYear}</p>
      </div>
    </div>
  );
};

export default MovieCard;

// import { MovieProps } from "@/interfaces";
// import Image from "next/image";

// const MovieCard: React.FC<MovieProps> = ({
//   title,
//   posterImage,
//   releaseYear,
// }) => {
//   return (
//     <div className="h-[563px]">
//       <div>
//         <Image
//           className="h-[430px] w-full rounded-md hover:cursor-pointer"
//           src={posterImage}
//           width={100}
//           height={100}
//           alt={title}
//         />
//       </div>
//       <div className="flex justify-between py-4">
//         <p className="text-xl font-bold">{title}</p>
//         <p className="text-xl text-[#E2D609]">{releaseYear}</p>
//       </div>
//     </div>
//   );
// };

// export default MovieCard;
