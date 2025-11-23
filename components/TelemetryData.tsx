import React, { useEffect, useState } from 'react';

const TelemetryData: React.FC = () => {
  const [data, setData] = useState({
    brakeTemp: 0,
    tyreTemp: 0,
    oilPressure: 0,
    gear: 'N'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData({
        brakeTemp: Math.floor(Math.random() * (600 - 400) + 400),
        tyreTemp: Math.floor(Math.random() * (110 - 80) + 80),
        oilPressure: parseFloat((Math.random() * (5.5 - 4.5) + 4.5).toFixed(1)),
        gear: Math.random() > 0.8 ? '8' : '7' // Static-ish gear for focus
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs md:text-sm font-mono text-slate-400 opacity-80">
      <div className="flex flex-col items-center">
        <span className="uppercase text-[10px] tracking-widest mb-1">BRAKE TEMP</span>
        <span className="text-orange-400 font-digital">{data.brakeTemp}°C</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="uppercase text-[10px] tracking-widest mb-1">TYRE TEMP</span>
        <span className="text-yellow-400 font-digital">{data.tyreTemp}°C</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="uppercase text-[10px] tracking-widest mb-1">OIL PRESS</span>
        <span className="text-green-400 font-digital">{data.oilPressure} BAR</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="uppercase text-[10px] tracking-widest mb-1">MODE</span>
        <span className="text-blue-400 font-digital">PUSH</span>
      </div>
    </div>
  );
};

export default TelemetryData;
