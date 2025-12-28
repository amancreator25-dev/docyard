import React from 'react'

function Button({
    children,
    type='button',
    bgColor='bg-[#1E3A8A] hover:bg-purple-700',
    textColor='text-white',
    className='',
    ...props
}) {
  return (

    <button
    className={`px-4 py-2 rounded-lg  ${bgColor} ${textColor} ${className}`}{...props}
    >{children}</button>

  )
}

export default Button