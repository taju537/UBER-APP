import React from 'react'

const LookingForDriver = (props) => {
  return (
      <div>
         <h5 className='p-2 text-center w-[93%] absolute top-0  ' onClick={()=> {
          props.setVehicleFound(false)
        }}><i className=" text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
          <h3 className=' text-2xl font-semibold mb-5'>Looking for a driver</h3>
         <div className='flex justify-between gap-2 flex-col  items-center'>
           <img className='h-20' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=0/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9lN2RjNzYwNC1kMzNlLTQ0NjYtYmQ1NC0wNzUzYTAxMGU4MDUucG5n" alt="" />
           <div className='w-full mt-5'>
            <div className='flex items-center gap-5 p-3 border-b-2 border-gray-400'>
              <i className="ri-map-pin-user-fill"></i>
              <div>
                <h3 className='text-lg font-medium'>562/11-A</h3>
                <p className='text-base -mt-1 text-gray-600'>Mazar Road ,Mirpur</p>
              </div>
            </div>
            <div className='flex items-center gap-5 p-3 border-b-2 border-gray-400 '>
               <i className= " text-lg ri-map-pin-2-fill"></i>
              <div>
                <h3 className='text-lg font-medium'>562/11-A</h3>
                <p className='text-base -mt-1 text-gray-600'>Mazar Road ,Mirpur</p>
              </div>
            </div>
            <div className='flex items-center gap-5  p-3 '>
              <i className="ri-wallet-fill"></i>
              <div>
                <h3 className='text-lg font-medium'>$193.67</h3>
                <p className='text-base -mt-1 text-gray-600'>Cash Cash</p>
              </div>
            </div>
           </div>
         </div>
    </div> 
  )
}

export default LookingForDriver