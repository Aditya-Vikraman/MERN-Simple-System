import { formatCurrency } from '../../utils/money';
import { Fragment,useState  } from 'react';
import withDataFetching from '../../components/withDataFetching';

const EnchancedComponent = withDataFetching(
  GpuElements,
  '/api/v1/products/gpus'
)

function GpuElements (props) {
  if (props.loading) return <div>Loading Product...</div>;
  if (props.error) return <div>Error: {props.error} </div>;
  if (!props.data) return <div>No products found</div>

  return(
    props.data.gpus.map((product) => {
      const styles = () => {
        if (props.gpuComp !== "") {
          return {display: product.brand.includes(props.gpuComp) ? 'block' : 'none'}
        } else {
          return {display: "block"}
        }
      }
  
      return (
        <Fragment key={product._id}>
          <li className="gpu-container"
            style={styles()}
          >
            <button className={`options-list-button ${
                props.gpuId === product._id ? "selected-gpu" : "gpu-button"}`
              }
              aria-pressed={props.gpuId === product._id ? "true" : "false"}
              onClick={() => {props.handleClick(product._id,product.price,product.image)}}
            >
              {product.manufacturer} {product.brand} {product.name}
            </button>
            <p className="gpu-info">
              {product.info}, {product.power}
              <br/> Recommended PSU: {product.psu}
              <br/> Price: &#x20B9; {formatCurrency(product.price)}
            </p>
          </li>
        </Fragment>
      )
    })
  )
}

export default function GpuHTML (props) {
  const [gpuComp, setGpuComp] = useState(() => "")
  // const gpuData = [
  //   {
  //     id: 'g1',
  //     manufacturer: 'Zotac ',
  //     brand: 'nvidia ',
  //     series: 'RTX 5000 ',
  //     name: 'GeForce RTX 5090 Solid',
  //     info: 'GDDR7-32GB, PCIe 5.0',
  //     power: '575W',
  //     psu: '1000W',
  //     price: 330000,
  //     image: 'images/products/gpu/Zotac-RTX-5090.jpg',
  //   },
  //   {
  //     id: 'g2',
  //     manufacturer: 'Gigabyte ',
  //     brand: 'AMD ',
  //     series: '9000 ',
  //     name: 'RX 9070 XT Gaming OC',
  //     info: 'GDDR6-16GB, PCIe 5.0 ',
  //     power: '330W',
  //     psu: '850W',
  //     price: 71400,
  //     image: 'images/products/gpu/Gigabyte-RX-9070-XT.jpg',
  //   },
  // ]

  // const gpuElements = gpuData.map((product) => {
  //   const styles = () => {
  //     if (gpuComp !== "") {
  //       return {display: product.brand.includes(gpuComp) ? 'block' : 'none'}
  //     } else {
  //       return {display: "block"}
  //     }
  //   }

  //   return (
  //     <Fragment key={product.id}>
  //       <div className="gpu-container"
  //         style={styles()}
  //       >
  //         <p className={
  //             props.gpuId === product.id ? "selected-gpu" : "gpu-button"
  //           }
  //           onClick={() => {props.handleClick(product.id,product.price,product.image)}}
  //         >
  //           {product.manufacturer} {product.brand} {product.name}
  //         </p>
  //         <p className="gpu-info">
  //           {product.info}, {product.power}
  //           <br/> Recommended PSU: {product.psu}
  //           <br/> Price: &#x20B9; {formatCurrency(product.price)}
  //         </p>
  //       </div>
  //     </Fragment>
  //   )
  // })

  return (
    <>
      <h2 className="sub-heading"
        ref={props.ref}
        id="gpu-sub-section"
      >
        Graphics Card (GPU)
      </h2>

      <fieldset className="selector">
        <legend>Select Gpu Brand</legend>
        <div className="selector-option">
          <input className="gpu-selector-button" 
            type="radio" 
            name="gpu-selector" 
            value="nvidia"
            checked={gpuComp === "nvidia"}
            onChange={(event) => {setGpuComp(event.target.value)}}
            id="nvidia"
          />
          <label htmlFor="nvidia"><b>NVIDIA</b></label>
        </div>
        <div className="selector-option">
          <input className="gpu-selector-button" 
            type="radio" 
            name="gpu-selector" 
            value="AMD"
            checked={gpuComp === "AMD"}
            onChange={(event) => {setGpuComp(event.target.value)}}
            id="AMD"
          />
          <label htmlFor="AMD"><b>AMD</b></label>
        </div>
      </fieldset>
    
      <ul className="options">
        <EnchancedComponent 
          {...props}
          gpuComp = {gpuComp}
        />
      </ul>
    </>
  )
}