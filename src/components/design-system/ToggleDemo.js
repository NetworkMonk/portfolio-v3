"use client";

import { useState } from "react";
import Toggle from "@/components/cookie-consent/Toggle";

export default function ToggleDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="w-full flex flex-col gap-5">
      <div className="flex items-center">
        <p className="text-sm font-semibold">Analytics</p>
        <span className="ml-auto">
          <Toggle checked={checked} onChange={setChecked} />
        </span>
      </div>
      <div className="flex items-center">
        <p className="text-sm font-semibold text-gray-400">
          Necessary <span className="font-normal">(locked)</span>
        </p>
        <span className="ml-auto">
          <Toggle checked disabled onChange={() => {}} />
        </span>
      </div>
    </div>
  );
}
