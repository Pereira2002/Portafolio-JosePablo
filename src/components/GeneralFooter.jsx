import React from 'react'

const GeneralFooter = () => {
    return (
        <footer className='relative mt-auto flex flex-col items-center text-gray-300 mb-6 gap-2 md:flex-row md:justify-evenly'>
            
            <div className='flex gap-x-4 md:order-last'>
                <a className='text-4xl hover:text-primary-color hover:animate-bounce' target='_blank' href="https://github.com/">
                    <i className='bx bxl-github' ></i>
                </a>

                <a className='text-4xl hover:text-primary-color hover:animate-bounce' target='_blank' href="https://www.linkedin.com/in/jos%C3%A9-pablo-pereira-altamirano-633516258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
                    <i className='bx bxl-linkedin-square' ></i>
                </a>

                <a className='text-4xl hover:text-primary-color hover:animate-bounce' target='_blank' href="https://www.facebook.com/Pereira2002">
                    <i className='bx bxl-facebook' ></i>
                </a>
            </div>

            <p className='md:order-2'>• Copyright ©2024 | All rights reserved • </p>
            <p>@pablo_pereira_a</p>
        </footer>
    )
}

export default GeneralFooter
