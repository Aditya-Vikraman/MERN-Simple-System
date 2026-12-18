import {useState, useEffect, useRef, useCallback} from 'react';

import { ScrollRestoration } from 'react-router-dom';

import {Header} from '../components/Header.js';
import OverlayElement from '../components/OverlayElement.js';
import mail_icon from '../images/icons/mail-icon.png';
import mail_image from '../images/mail.png';

import '../styles/general.css';
import '../styles/homePage.css';

import {formatCurrency} from '../utils/money.js';

function HomePage () {
  const [overlay, setOverlay] = useState(() => ({item: "", path: "", selected: null}));
  const [search, setSearch] = useState (() => "");

  const [data, setData] = useState(() => []);
  const [loading, setLoading] = useState(() => true);
  const [error, setError] = useState(() => null);

  useEffect(() => {
    let ignore = false;

    async function startFetching () {
      try {
        setLoading(true)
        const response = await fetch('/api/v1/laptops');
  
        if (!response.ok) {
          const backendError = await response.text()
          throw new Error (`
          HTTP error! Status Code: ${response.status}
          Response: ${backendError}
          `)
        }
  
        const data = await response.json()
  
        if (!ignore) {
          setData(data.laptops)
          setError(null)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    startFetching();

    return () => {
      ignore = true;
    }

  },[])
  
  // const laptopsData = [
  //   {
  //     _id: 1,
  //     name: 'Asus Gaming 16 (V3607VM-RP038WS)',
  //     cpu: 'Intel Core 7 240H (10 Core, 5.2GHz Turbo)',
  //     ram: 'DDR5-16GB (SO-DIMM)',
  //     gpu: 'nvidia RTX 5050 (GDDR7-8GB)',
  //     storage: '512GB SSD (M.2, PCIe 4.0 NVMe)',
  //     display: 'IPS, 16", FHD+, 144Hz (Anti-Glare, 300 nit)',
  //     price: 99990,
  //     image: 'images/products/laptop/Asus-V16-5050.jpg',
  //   },
  //   {
  //     _id: 2,
  //     name: 'HP Victus 15 (fa2701TX)',
  //     cpu: 'Intel Core i5-13420H (8 Core, 4.6GHz Turbo)',
  //     ram: 'DDR4-16GB (3200MHz)',
  //     gpu: 'nvidia RTX 4050 (GDDR6-6GB)',
  //     storage: '512GB SSD (M.2, PCIe 4.0 NVMe)',
  //     display: 'IPS, 15.6", FHD, 144Hz (Anti-Glare, 300 nit)',
  //     price: 81000,
  //     image: 'images/products/laptop/HP-Victus-15-(fa2701TX).jpg',
  //   },
  //   {
  //     _id: 3,
  //     name: 'Asus TUF Gaming F16 (FX607VJB-RL179WS)',
  //     cpu: 'Intel Core 5 210H (8 Core, 4.8GHz Max Boost)',
  //     ram: 'DDR5-16GB (SO-DIMM, 5600MHz)',
  //     gpu: 'nvidia RTX 3050 (GDDR6-6GB)',
  //     storage: '512GB SSD (M.2, PCIe 4.0 NVMe)',
  //     display: '16", FHD+, 144Hz (Anti-glare, 300 nit)',
  //     price: 77000,
  //     image: 'images/products/laptop/Asus-TUF-F16-3050.jpg',
  //   },
  // ]

  let filteredLaptops = data;

  // if (data.length === 0) {
  //   filteredLaptops = laptopsData
  // }

  const scrollRef = useRef(null)

  if (search !== "") {
    const regexp = /\s|,\s/g;
    const searchExp = search.replace(regexp, ",")
    const searchArray = searchExp.split(",");
  
    const newArray = filteredLaptops.filter(checkLaptops);
  
    function checkLaptops (laptop) {
      return searchArray.some((searchItem) => {
        return Object.keys(laptop).some(key => {
          return String(laptop[key]).toLowerCase().includes(`${searchItem.toLowerCase()}`)
        })
      });
    }
    
    filteredLaptops = newArray;

    scrollRef.current?.scrollIntoView({
      behavior: 'smooth',
      block : 'start'
    })
  }
  
  let laptopElements = [];
  
  laptopElements = filteredLaptops.map((laptop) => {
    return (
      <Laptop 
        key = {laptop._id}
        name = {laptop.name}
        cpu = {laptop.cpu}
        ram = {laptop.ram}
        gpu = {laptop.gpu}
        storage = {laptop.storage}
        display = {laptop.display}
        price = {laptop.price}
        image = {laptop.image}
      />
    )
  })

  function Laptop (props) {
    return (
      <article className="product-container">
        <div className="product-grid">
          <div className="product-image-container">
            <img className="product-image" 
              src={`/${props.image}`}
              alt="Laptop product" 
              onClick={() => {setOverlay({item: "laptop", path: `/${props.image}`, selected: true})}}
            />
          </div>
          <div className="info-grid">
            <div className="laptop-name">
              {props.name}
            </div>
            <div>
              <p className="section">
                CPU
              </p>
              <p className="cpu">
                {props.cpu}
              </p>
            </div>
            <div>
              <p className="section">
                RAM
              </p>
              <p className="ram">
                {props.ram}
              </p>
            </div>
            <div>
              <p className="section">
                GPU
              </p>
              <p className="gpu">
                {props.gpu}
              </p>
            </div>
            <div>
              <p className="section">
                Storage
              </p>
              <p className="storage">
                {props.storage}
              </p>
            </div>
            <div>
              <p className="section">
                Display
              </p>
              <p className="display">
                {props.display}
              </p>
            </div>
            <p className="price">
              Price: &#x20B9; {formatCurrency(props.price)}
            </p>
          </div>
        </div>
      </article>
    )
  }

  const handleClose = useCallback(() => {
    setOverlay({item: "", path: "", selected: null})
  }, []); 
  
  // const focusRef = useRef(null)

  // function OverlayElement () {
  //   useEffect(() => {
  //     // if (focusRef.current) {
  //     //   focusRef.current.focus()
  //     // }
  //     focusRef.current?.focus()
  //   },[])
  //   // console.log('overlay laptops')
  //   return (
  //     <div className="overlay">
  //       <img src={overlay} alt="laptop Enlarged"/>
  //       <button className="close-button" 
  //         aria-label="close overlay image"
  //         onClick={() => setOverlay("")}
  //         ref={focusRef}
  //       >
  //         X
  //       </button>
  //   </div>
  //   )
  // } 
 
  return (
    <>
      <ScrollRestoration />

      <Header location={"homePage"} 
        handleSearch={(value) => setSearch(value)} 
      />

      <main className="homepage">
        <div ref={scrollRef} className="products-grid">
          {laptopElements}
          {loading && <p>Loading...</p>}
          {error && <p>Error occured while fetching data. Try again later.
            <br/>Error message: {error}</p>}
        </div>

        <div className="image-box">
          {overlay.item !== "" && 
            <OverlayElement overlay={overlay}
              handleClick={handleClose}
            />
          }
        </div>
      </main>

      <footer className="mail-pop">
        <div className="mail-icon-image-container">
          <img className="mail-icon-image" 
            src={mail_icon} 
            alt="mail icon"
          /> 
          <div className="mail-image-container">
            <img className="mail-image" 
              src={mail_image} 
              alt="mail"
            />
          </div>
        </div>
      </footer>
    </>
  );
}

export default HomePage;