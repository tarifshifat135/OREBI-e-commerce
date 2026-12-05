import React from 'react'
import Container from '../common/Container'
import { Link, Outlet } from 'react-router'


const data = [
    {
        id: 1,
        label: "Dashboard",
        url: "/dashboard"
    },
    {
        id: 2,
        label: "Others",
        url: "/others"
    },
    {
        id: 3,
        label:"Downloads",
        url: "/downloads"
    },
    {
        id: 4,
        label: "Address",
        url: "/address"
    },
    {
        id: 5,
        label: "Account Details",
        url: "/account-details"
    },
    {
        id: 6,
        label: "Logout",
        url: "/logout"
    },
    {

    }
]


const MyAccountLayouts = () => {
  return (
    <div>
        <Container>
            <div className='grd grid-cols-[232px_auto] gap-10'>
               <div className='h-20'>
                   <ul>
                    {data.map((item, index)=>(
                        <li key={index}>
                            <Link to={item.url}>{item.label}</Link> 
                        </li>
                    ))
                    }
                   </ul>
               </div>
               <div className=''>
                    <Outlet/>
               </div>
            </div>
        </Container>
    </div>
  )
}

export default MyAccountLayouts