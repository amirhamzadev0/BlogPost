import React from 'react'
import { assets, footer_data } from '../assets/assets'
import { div } from 'motion/react-client'

const Footer = () => {
    return (
        <div className='px.6 md:px-16 lg:px-24 xl-px-32 bg-primary/3'>
            <div className=' flex flex-col md:flex-row items-start justify-between gap-10
      py-10 border-b border-gray-500/30 text-gray-500'>
            <div>
                <img src={assets.logo} alt="logo" className='w-32 sm:w-44' />
                <p className='max-w-[410px] mt-6'>Lorem ipsum dolor sit amet consect emporibus Dolorum sapiente adipisci autem exercitationem debitis molestiae ab blanditiis commodi, aliquam cumque laudantium!</p>
            </div>
            <div>
                <h3>social links</h3>
                <ul>
                    <li>insta</li>
                    <li>face book</li>
                    <li>twitter</li>
                    

                </ul>
            </div>
            <div>
                <h3>professional links</h3>
                <ul>
                    <li>linked in</li>
                    <li>git hub</li>
                    <li>portfolio website</li>

                </ul>
            </div>

            </div>
            <p className='py-4 text-center text-sm ms:text-base
       text-gray-500/80'>
                Made by amirhmazdev0 with love </p>
        </div>
    )
}

export default Footer
