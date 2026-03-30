import React from 'react'
import '../secondPage/secondPage.css'
import cup from "../secondPage/images/imgcup.png"
import macchiato from "../secondPage/images/macchiato.jpg"
import macchiato2 from "../secondPage/images/macchiato2.jpg"
import macchiato3 from "../secondPage/images/macchiato3.jpg"

const secondPage = () => {
  return (
    <>
        <div className='free-delivery'>
          <div>
            <p className='font-delivery'>Free Delivery</p>
            <p className='font-order'>for your first order</p>
          </div>
          <div>
            <img className='img-cup' src={cup} alt="" />
          </div>
        </div>


        {/* macchiatos for order*/}

      <div className='cappucinos'>
           <div className='first-cappu'>
          <img className='cappu1' src={macchiato} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={macchiato2} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>

            <div className='first-cappu'>
          <img className='cappu1' src={macchiato3} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>
     </div>

           <div className='cappucinos'>
           <div className='first-cappu'>
          <img className='cappu1' src={macchiato} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={macchiato2} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>

            <div className='first-cappu'>
          <img className='cappu1' src={macchiato3} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>
     </div>

           <div className='cappucinos'>
           <div className='first-cappu'>
          <img className='cappu1' src={macchiato} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>

          <div className='first-cappu'>
          <img className='cappu1' src={macchiato2} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>

            <div className='first-cappu'>
          <img className='cappu1' src={macchiato3} alt="" />
          <p className='font-cappu'>Machchiato</p>
          <p className='font-classic'>Classic</p>
          <div className='price'>
            <p className='price-dollar'>$ 45.13</p> 
            <button className='btn-plus'>+</button>
          </div>
        </div>
     </div>

     {/* finally footer */}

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

export default secondPage