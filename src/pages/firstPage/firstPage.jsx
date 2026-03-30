import React from 'react'
import Cup from './first images/cup.png'
import Cappu1 from './first images/cappucino1.png'
import Cup2 from './first images/cappucino2.png'
import Cappu3 from './first images/cappucino3.jpg'
import './firstPage.css'

const firstPage = () => {
  return (
    <>
      <div className='free-delivery'>
         <div>
           <p className='font-delivery'>Free Delivery</p>
           <p className='font-order'>for your first order</p>
         </div>
         <div>
          <img className='img-cup' src={Cup} alt="" />
         </div>
      </div>
      
      {/* cappucinos for order  */}

      <div className='cappucinos'>
        <div className='first-cappu'>
          <img className='cappu1' src={Cappu1} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>
          <div className='first-cappu'>
          <img className='cappu1' src={Cup2} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>Chiaro</p>
          <div className='price'>
            <p className='price-dollar'>$ 64.53</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={Cappu3} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>With chocolate</p>
          <div className='price'>
            <p className='price-dollar'>$ 75.50</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

      </div>

            <div className='cappucinos'>
        <div className='first-cappu'>
          <img className='cappu1' src={Cappu1} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={Cup2} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>Chiaro</p>
          <div className='price'>
            <p className='price-dollar'>$ 64.53</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={Cappu3} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>With chocolate</p>
          <div className='price'>
            <p className='price-dollar'>$ 75.50</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

      </div>

            <div className='cappucinos'>
        <div className='first-cappu'>
          <img className='cappu1' src={Cappu1} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={Cup2} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>Chiaro</p>
          <div className='price'>
            <p className='price-dollar'>$ 64.53</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={Cappu3} alt="" />
          <p className='font-cappu'>Cappucino</p>
          <p className='font-classic'>With chocolate</p>
          <div className='price'>
            <p className='price-dollar'>$ 75.50</p>
            <button className='btn-plus'>+</button>
          </div>
        </div>

      </div>


      <div className='Footer'>
           <div className='footer-links'>
            <img className='img-home' src="https://www.freeiconspng.com/uploads/house-icon-png-white-32.png" alt="" />
            <img className='img-coffee' src="https://icons.veryicon.com/png/o/object/color-icon/coffee-65.png" alt="" />
            <img className='img-heart' src="https://www.iconpacks.net/icons/2/free-heart-icon-3510-thumb.png" alt="" />
            <img className='img-notification' src="https://cdn-icons-png.flaticon.com/512/3119/3119338.png" alt="" />
           </div>
      </div>
    </>
  )
}

export default firstPage