import Footer from '../Footer/Footer'
import Navbar from '../Navbar/Navbar'
import './product.css'
import bg from '../../assets/bg.jpeg'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import ScrollReveal from '../ScrollRevealAnimation/ScrollReaveal'

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/product");
                setProducts(res.data);
            } catch (error) {
                toast.error("Not able to fetch products")
                console.error(error)
            }
        }

        fetchProducts();
    }, [])


    return (
        <>
            <Navbar />
            <header className="hero" id="home" style={{ backgroundImage: `url(${bg})` }}>
                <div className="hero-overlay">
                    <div className="text_container">
                        <h1>Our Software Solutions</h1>
                        <p>WE OFFER A VARIETY OF CREATIVE SERVICES TO SUITE EVERY NEED</p>
                    </div>
                </div>
            </header>
            <ScrollReveal direction='up'>
                <div className="products-container">
                    {products.map((product) => (
                        <div className="flip-card" key={product.id}>
                            <div className="flip-card-inner">
                                {/* Front Side */}
                                <div className="flip-card-front">
                                    <img src={"http://localhost:5000" + product.imgurl} alt={product.name} className="product-image" />
                                    <h3 className="product-title">{product.name}</h3>
                                </div>

                                {/* Back Side */}
                                <div className="flip-card-back">
                                    <h4>About</h4>
                                    <p className="product-info">{product.info}</p>
                                    <button className="details-button">View Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollReveal>

            <Footer />
        </>
    )
}

export default Products