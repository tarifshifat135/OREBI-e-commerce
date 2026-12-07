import React from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import Container from '../common/Container'
import BreadCrumb from '../common/BreadCrumb'

const accountLinks = [
  { label: 'Dashboard', url: '/my-account' },
  { label: 'Others', url: '/my-account/others' },
  { label: 'Downloads', url: '/my-account/downloads' },
  { label: 'Addresses', url: '/my-account/addresses' },
  { label: 'Account details', url: '/my-account/account-details' },
  { label: 'Logout', url: '/login' },
]

const MyAccountLayouts = () => {
  const { pathname } = useLocation()

  return (
    <section className='min-h-0 pt-24 pb-31 md:min-h-[850px] md:pt-24'>
      <Container className='px-4 sm:px-6 lg:px-8'>
        <BreadCrumb label="My Account" rootUrl="/" rootLabel="Home" />

        <div className='mt-16 grid grid-cols-1 gap-10 md:mt-28 md:grid-cols-[232px_minmax(0,1fr)] md:gap-10'>
          <nav aria-label='My account'>
            <ul>
              {accountLinks.map(({ label, url }) => {
                const active = pathname === url
                return (
                  <li key={label} className='border-b border-[#F0F0F0]'>
                    <Link
                      to={url}
                      aria-current={active ? 'page' : undefined}
                      className={`block py-3 text-sm ${active ? 'font-bold text-black1' : 'font-normal text-grey1 hover:text-black1'}`}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className='min-w-0'>
            <Outlet />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default MyAccountLayouts
