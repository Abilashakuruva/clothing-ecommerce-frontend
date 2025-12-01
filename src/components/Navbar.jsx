import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {


  return (
    <div className='navbarsec'>

    <div className="navsec">
        <Link to='/' className='cust-link'>
        <div className="title">
            <h2>Clothing-Ecommerce</h2>
        </div>
        </Link>

        <div className="search">
            <input type="text" placeholder='search...' />
        </div>
        <div className="user">
            <div className="user-deatils">
                SignIN/SignUp
            </div>

            <Link to='/cart'>
            <div className="cart">Cart
                {/* <span>{cartItems.length}</span> */}
            </div>
            </Link>
            
        </div>
    </div>
 
    </div>    
  );
};

export default Navbar