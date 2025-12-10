import React, { FC } from "react";

interface InfoBannerProps {
  title: string; // e.g. "SPLIT"
  subtitle: string; // e.g. "PICK ANY 2 JOINING NUMBERS"
  value: string; // e.g. "18,00"
}

const InfoBanner: FC<InfoBannerProps> = ({ title, subtitle, value }) => {
  return (
    <div className="flex flex-[20] items-center justify-between overflow-hidden bg-[#104d52] px-10 py-2 select-none">
      {/* LEFT SIDE */}
      <div className="flex flex-col justify-center">
        <h1 className="text-7xl leading-[0.85] font-black tracking-tighter text-[#8c7e36]">
          {title}
        </h1>

        <span className="mt-2 ml-1 text-sm font-bold tracking-normal text-[#557591] uppercase">
          {subtitle}
        </span>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col items-end justify-center">
        <h1 className="text-7xl leading-[0.85] font-black tracking-tighter text-[#7d9cb3]">
          {value}
        </h1>

        {/* STATIC — DOES NOT CHANGE */}
        <span className="mt-2 mr-1 text-sm font-bold tracking-normal text-[#557591] uppercase">
          X WAGER
        </span>
      </div>
    </div>
  );
};

export default InfoBanner;
