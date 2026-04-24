"use client";

import { useState } from "react";
import { User } from "lucide-react";

interface DoctorPhotoProps {
  src: string;
  alt: string;
  className?: string;
  rounded?: "full" | "2xl";
}

export function DoctorPhoto({ src, alt, className = "", rounded = "2xl" }: DoctorPhotoProps) {
  const [failed, setFailed] = useState(false);

  const roundClass = rounded === "full" ? "rounded-full" : "rounded-2xl";

  if (failed) {
    return (
      <div
        className={`${roundClass} ${className} flex flex-col items-center justify-center bg-navy-light text-white/30 gap-2 p-4`}
        aria-label={alt}
        role="img"
      >
        <User className="w-16 h-16" aria-hidden />
        <span className="text-xs text-center font-sans">
          Photo placeholder<br />
          Add /public/images/doctor.jpg
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${roundClass} ${className} w-full h-full object-cover`}
      onError={() => setFailed(true)}
    />
  );
}
