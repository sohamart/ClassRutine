import React, { useEffect } from 'react'
import { useState } from 'react'


const TeacherDash = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
    }, []);

    const date = time.toLocaleDateString();
    const Time = time.toLocaleTimeString();
    const today = time.toLocaleDateString("en-US", {
        weekday: "long",
    });
  return (
    <>
        <div className="body w-full h-full  ">
        <div className="w-full flex items-center border-b-2 rounded-b-2xl justify-center bg-yellow-400 h-25">
          <h1 className=" text-3xl uppercase font-bold ">Teacher Pannel</h1>
        </div>
        <div className="Classruitine flex items-center  flex-col bg-gray-300 h-full w-full overflow-auto">
          <div className="Todays_class rounded-b-2xl  p-4 flex items-center border-b-2 justify-center h-15 bg-black text-white">
            <h1 className="text-2xl font-bold uppercase">{today} Class</h1>
          </div>
          {/* class time table */}
          <div className="classes pt-4 overflow-auto  w-full  flex flex-col items-center justify-center">
            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-2 sm:grid-cols-2  gap-4 ">
              {/* cards */}
              
                <div className="bg-white border-2 border-blue-300 hover:scale-99 ease-in duration-300 p-4 lg:w-40 md:w-40 sm:w-35 w-35 h-40 lg:h-45 md:h-45 sm:h-40 rounded-2xl flex items-center justify-center flex-col space-y-2">
                  <h1 className="lg:text-2xl text-xl text-center uppercase font-bold">
                    DBMS
                  </h1>
                  <h3 className="text-m lg:text-xl uppercase text-wrap">
                    12.:30 - 1:30
                  </h3>
                  <button className='bg-red-500 active:bg-black w-full mt-4 h-10 rounded-2xl active:scale-95 hover:scale-105 ease-in duration-300  text-white'>
                    Cancel
                  </button>
                
                </div>
              

              {/* cards end */}
            </div>
            <div className="mt-12 bg-blue-500 border-2 border-yellow-300 w-70 h-10 rounded-2xl flex items-center justify-center">
              <h1 className="text-xl font-bold text-white">
                * {date} - {Time} *
              </h1>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TeacherDash
