import logo from '../assets/nike.jpeg'

function Navigation() {
  return (

    <nav className="navbar" style={{ display: 'flex' }}>
      <div className="nav-logo-container">
        <img src={logo} alt="nike logo" className="logo" height={80} />
      </div>

      <div className="nav-links-container"  style={{ display: 'flex', alignItems: 'center',  justifyContent: 'center', flex: 1 }}>
        <ul className="nav-links" style={{ listStyle: 'none', display: 'flex', gap: '20px' }}>
            {/* <li><img src={logo} alt="nike logo" className="logo" height={80} /></li> */}
            <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#contact">Contact</a></li>   
        </ul>
        

      </div>

      <div className="nav-actions-container" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button className="login-button" style={{ backgroundColor: 'red', border: '1px solid black', padding: '8px 16px', cursor: 'pointer' ,color: 'white' }}>
          Login
            </button>
        <button className="signup-button" style={{ backgroundColor: 'red', color: 'white', padding: '8px 16px', cursor: 'pointer' }}>Sign Up</button>
      </div>    
    </nav>

  )
}

export default Navigation