import React from 'react'

const LocationSearchPanel = (props) => {

    const locations = [
      "24B, Near Golartek field ,Taijul Home ,mirpur-1",
      "22C, Near Eastern field ,Taijul Home ,mirpur-1",
      "24A, Near Dumki field ,Taijul Home ,mirpur-1",
      "24X, Near Rajakhali field ,Taijul Home ,mirpur-1"
    ]

  return (
    <div >
      {
        locations.map(function(elem , idx){
          return    <div key={idx} onClick={()=> {
            props.setVehiclePanel(true)
            props.setPanelOpen(false)
          }} className='flex gap-4 border-2 p-3 border-gray-100 active:border-black rounded-xl items-center my-2 justify-start'>
        <h2 className='bg-[#eee] h-8 flex  items-center justify-center w-8 rounded-full'><i className="ri-map-pin-line"></i></h2>
        <h4 className='font-medium'>{elem}</h4>
      </div>
        }

        )
      }

    
    </div>
  )
}

export default LocationSearchPanel