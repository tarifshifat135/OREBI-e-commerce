import React from 'react'

const SectionHeading = ({ text, className}) => {
  return (
   <h2 className={`text-[39px] font-bold text-black1 capitalize ${className}`}>{text}</h2>
  )
}

export default SectionHeading