import { Link } from 'react-router-dom'

const Home = () => {
  return (
     <div className="homesec">

      <h1 className="hometitle">Welcome to Clothing-Ecommerce</h1>
      <Link
        to="/products" 
        className="homeshop"
      >
        {/* Shop Now → */}
        <img src='assets/GentsBanner.jpg' alt='banner' className='gentsimg'/>
        <img src='assets/WomensBanner.jpg' alt='banner' className='womensimg'/>
        <img src='assets/KidsBanner.jpg' alt='banner' className='kidsimg'/>
      </Link>

      <div className='bannerBox'>
        

      </div>


    
    </div>
    
  )
}

export default Home
