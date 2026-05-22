import React, { useState } from 'react'

const obj = [
  { name: "cir", success: false },
  { name: "line", success: false },
  { name: "cir", success: false },
  { name: "line", success: false },
  { name: "cir", success: false },
  { name: "line", success: false },
  { name: "cir", success: false },
]

const Stepper = () => {

  const [data, setData] = useState(obj);
  const [counter, setCounter] = useState(2);

  const nextFunc = () => {
    if (counter >= data.length + 1) return;
    setData((prev) => {
      console.log(counter);
      prev[counter - 2].success = true;
      prev[counter - 1].success = true;
      return prev;
    })
    if (counter === obj?.length - 1) {
      setCounter(prev => prev + 1)
    } else {
      setCounter(prev => prev + 2)
    }
  }

  console.log(data);


  return (
    <div className='p-5'>
      <span className='text-center block'>Checkout</span>
      <div className='flex w-full items-center'>
        {
          data?.map((item) => (
            item?.name === "cir" ?
              <div className={`size-10 min-w-10 border rounded-full ${item?.success ? "bg-green-500" : "bg-gray-400"}`}></div>
              :
              <div className={`h-1 ${item?.success ? "bg-green-500" : "bg-blue-500"} w-full`}></div>
          ))
        }
      </div>

      <div className='mt-5 w-full'>
        <button onClick={nextFunc} className='mx-auto block border px-2 rounded-sm'>Next</button>
      </div>
    </div>
  )
}

export default Stepper;