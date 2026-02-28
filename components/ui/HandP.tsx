import React from 'react'

export default function HandP({h, p}: {h: string, p: string}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-[24px] font-[600]">{h}</h2>
      <p className="text-pGrayText text-[16px] font-semibold">{p}</p>
    </div>
  )
}
