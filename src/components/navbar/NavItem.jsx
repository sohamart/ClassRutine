import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useLocation } from "react-router-dom";

const NavItem = (props) => {
    const location = useLocation();
    const isStudentDash = location.pathname === "/studentDash" || location.pathname === "/";
    const isTeacherDash = location.pathname === "/teacherDash" || location.pathname === "/extra_class" || location.pathname === "/today_class";


    return (
        <>
            {isTeacherDash && (<Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/teacherDashs"}> <ChevronRight />Today Class</Link>)}
            {isStudentDash && (<Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/studentDash"}> <ChevronRight />Today Class</Link>)}
            <Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/"}> <ChevronRight />Home</Link>
            <Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/pending_class"}> <ChevronRight />pending class</Link>
            {isTeacherDash && (<Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/teacherDash"}> <ChevronRight />extra class</Link>)}
            <Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/students"}> <ChevronRight />students</Link>
            <Link onClick={props.NavHandel} className='text-xl flex items-center gap-4 uppercase hover:text-yellow-500' to={"/faculty"}> <ChevronRight />faculty</Link>
        </>
    )
}

export default NavItem
