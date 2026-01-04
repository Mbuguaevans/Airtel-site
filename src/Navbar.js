import  "./Navbar.css"

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg" style={{backgroundColor: '#fff' }}>

  <div className="container">
    <a className="navbar-brand"  style={{
     fontFamily: "'Georgia', 'Times New Roman', serif",
    fontWeight: 'bold',
    fontSize: '1.8rem',
    color: '#E1306C',
    letterSpacing: '1.5px',
    }}
href="#">Airtel</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Get 5g</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Pay & Recharge
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Postpaid</a></li>
            <li><a className="dropdown-item" href="#">Prepaid</a></li>

          </ul>
        </li>
              <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Store finder
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Find a shop</a></li>
            <li><a className="dropdown-item" href="#">Partner shops</a></li>

          </ul>
        </li>
              <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Product
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Prepaid</a></li>
            <li><a className="dropdown-item" href="#">Premier</a></li>
              <li><a className="dropdown-item" href="#">Applications</a></li>
               <li><a className="dropdown-item" href="#">Airtel Business Connect</a></li>
               <li><a className="dropdown-item" href="#">Roaming & International calling</a></li>
          </ul>
        </li>
          <li className="nav-item">
          <a className="nav-link" href="#">Network Coverage</a>
        </li>
       <li className="nav-item">
          <a className="nav-link" href="#">Airtel money</a>
        </li>
           <li className="nav-item">
          <a className="nav-link" href="#">Get help</a>
        </li>
           <li className="nav-item">
          <a className="nav-link" href="#">Airtel Offers</a>
        </li>
           <li className="nav-item">
          <a className="nav-link" href="#">Kaa Chonjo</a>
        </li>

           <li className="nav-item">
          <a className="nav-link" href="#">Esim</a>
        </li>
      </ul>

    </div>
  </div>
</nav>
    );
} // ← Make sure this brace closes the function

export default Navbar; // ← This should be at the top level, not inside any function