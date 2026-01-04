import './HeroCarousel.css'

function  Carousel(){
    return (
        <div className="hero-section">
            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/images/download%20(2).jpg" className="d-block w-100" alt="king"/>
                    </div>
                    <div className="carousel-item">
                        <img src="/images/download%20(1).jpg" className="d-block w-100" alt="kamau"/>
                    </div>
                    <div className="carousel-item">
                        <img src="/images/download.jpg" className="d-block w-100" alt="mbugua"/>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying"
                        data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying"
                        data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
}

export default Carousel;