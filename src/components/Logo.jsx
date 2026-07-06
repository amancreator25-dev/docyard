import React from "react";
import LogoImg from "../assets/logO.png";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-12 w-12 rounded-full bg-white border-secondary shadow-md overflow-hidden flex items-center justify-center">
        <img
          src={LogoImg}
          alt="DocYard Logo"
          className="h-10 w-10 object-contain"
        />
      </div>

      <span className="text-2xl font-bold text-black">
        DocYard
      </span>
    </div>
  );
}