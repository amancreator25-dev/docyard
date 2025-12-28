import React,{forwardRef, useId} from 'react'

function Select({
    options,
    label,
    className="",
    ...props
},ref) {
    const Id=useId()
    

  return (
    <div className="w-full">
        {label && <label htmlFor={Id} className="">{label}</label>}
        <select 
        {...props}
        id={Id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 width-full${className}`}>
        {options?.map((opt)=>(
            <option key={opt} value={opt}>
                {opt}
            </option>
        ))}    
         </select>
    </div>

  )
}

export default forwardRef(Select)