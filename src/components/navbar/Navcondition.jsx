import React from 'react'
import Navbar from './Navbar'
import NavMobile from './NavMobile'


const Navcondition = () => {
  return (
    <>
      <div className="hidden lg:block">
          <Navbar />
        </div>

        {/* Mobile Navbar */}
        <div className="block lg:hidden">
          <NavMobile />
        </div>

    </>
  )
}

export default Navcondition
