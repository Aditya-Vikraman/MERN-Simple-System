import { ScrollRestoration } from 'react-router-dom';
import { useState, useRef, useEffect, useCallback } from 'react';

import { Header } from '../components/Header.js';
import { formatCurrency } from '../utils/money.js';
import ImageWithSpinner from '../components/ImageWithSpinner.js';
import OverlayElement from '../components/OverlayElement.js';

import MotherboardHTML from './build-layout/build-motherboard.js';
import ProcessorHTML from './build-layout/build-cpu.js';
import GpuHTML from './build-layout/build-gpu.js';
import StorageHTML from './build-layout/build-storage.js';
import RamHTML from './build-layout/build-ram.js';
import PsuHTML from './build-layout/build-psu.js';
import CaseHTML from './build-layout/build-case.js';
import CoolerHTML from './build-layout/build-cooler.js';

import '../styles/general.css';
import '../styles/buildPage.css';

import motherboard_icon from '../images/icons/motherboard-icon.png';
import cpu_icon from '../images/icons/cpu-icon.png';
import gpu_icon from '../images/icons/graphics-card-icon.png';
import storage_icon from '../images/icons/storage-icon.png';
import ram_icon from '../images/icons/memory-slot-icon.png';
import psu_icon from '../images/icons/psu-icon.png';
import case_icon from '../images/icons/case-icon.png';
import cooler_icon from '../images/icons/cooler-icon.png';

function BuildPage () {
  const [selectedComponents, setSelectedComponents] = useState(() => 
    ({
      motherboard: "",
      motherboardPrice: 0,
      motherboardImage: "", 
      cpu: "",
      cpuPrice: 0,
      cpuImage: "",
      gpu: "",
      gpuPrice: 0,
      gpuImage: "",
      storage: "",
      storagePrice: 0,
      storageImage: "",
      ram: "",
      ramPrice: 0,
      ramImage: "",
      psu: "",
      psuPrice: 0,
      psuImage: "",
      case: "",
      casePrice: 0,
      caseImage: "",
      cooler: "",
      coolerPrice: 0,
      coolerImage: "",
    })
  )
  
  const [socket, setSocket] = useState(() => "");

  const totalCost = selectedComponents.motherboardPrice + selectedComponents.cpuPrice + selectedComponents.gpuPrice + selectedComponents.storagePrice + selectedComponents.ramPrice + selectedComponents.psuPrice + selectedComponents.casePrice + selectedComponents.coolerPrice

  const [overlay, setOverlay] = useState(() => ({item: "", path: "", selected: null}))
  const handleClose = useCallback(() => {
    setOverlay({item: "", path: "", selected: null})
  }, []); 
  // above useCallback is used because everytime the parent rerenders the inline function will return a new reference, which breaks the memo

  // use memo(component) to prevent OverlayElement form running twice (beacuse sidebar button calls setState twice 1.to set overlay 2.autoPageScroll sets viewportObserver state)
  // a memoized component will re-render only if its props change
  // below moved OverlayElement out of parent. else on every parent re-render, a brand new memoized OverlayElement/OverlayElement will be created. 
  // const focusRef = useRef(null)

  // function OverlayElement () {
  //   let selected;
  //   if (overlay.item === "motherboard") {
  //     selectedComponents.motherboardImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "processor") {
  //     selectedComponents.cpuImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "grapics card") {
  //     selectedComponents.gpuImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "storage") {
  //     selectedComponents.storageImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "memory") {
  //     selectedComponents.ramImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "power supply") {
  //     selectedComponents.psuImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "case") {
  //     selectedComponents.caseImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }
  //   if (overlay.item === "cooler") {
  //     selectedComponents.coolerImage !== "" ?
  //       selected = true :
  //       selected = false
  //   }

  //   useEffect(() => {
  //     // if (focusRef.current) {
  //     //   focusRef.current.focus()
  //     // }
  //     focusRef.current?.focus({
  //       preventScroll: true
  //     })
  //   },[])
  //   console.log('overlay memo')

  //   return (
  //     <div className="overlay overlay-build">
  //       <img src={overlay.path} alt={selected? `selected ${overlay.item} Enlarged` : `default ${overlay.item} icon`}/>
  //       {!selected && <p>Please select a {overlay.item}</p>}
  //       <button className="close-button"
  //         aria-label="close overlay image"
  //         onClick={() => setOverlay({item: "", path: ""})}
  //         ref={focusRef}
  //       >
  //         X
  //       </button>
  //   </div>
  //   )
  // }

  const scrollRefs = useRef({})

  const [viewportObserver, setViewportObserver] = useState(() => true);
  let scrollTimerPage = null;

  function autoPageScroll (key) {
    setViewportObserver(false)
    clearTimeout(scrollTimerPage)

    if(scrollRefs.current[key]) {
      scrollRefs.current[key].scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }

    scrollTimerPage = setTimeout(() => {
      setViewportObserver(true)
    }, 700)
  }

  const navRefs = useRef({})
  const navContainerRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 575px)");
    let activeObserver = null;

    function setActiveSidebarButton(targetId) {
      Object.values(navRefs.current).forEach((el) => {
        const isMatch = el.dataset.target === targetId;
        el.classList.toggle('is-active', isMatch);
        if (isMatch) {
          navContainerRef.current.scrollTo({
            left: el.offsetLeft-(navContainerRef.current.clientWidth/2) + (el.offsetWidth/2),
            behavior: "smooth"
          })
        }
      });
    }

    function setupObserver (matches) {
      if (activeObserver) {
        activeObserver.disconnect();
        activeObserver = null;
      }

      if(!matches) return;

      activeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (viewportObserver) {
              const id = entry.target.getAttribute('id')
              // console.log(id)
              setActiveSidebarButton(id)
            }
          }
        });
      }, {
        root: null,
        rootMargin: '-120px 0px -55% 0px',
        threshold: 0
      });

      Object.values(scrollRefs.current).forEach((el) => activeObserver.observe(el))
    }

    setupObserver(mediaQuery.matches);
    const handleMediaChange = (event) => setupObserver(event.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    return(() => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      if (activeObserver) {
        activeObserver.disconnect();
      }

    })
  }, [viewportObserver])


  // function useHandleScreenChange (e) {
  //   useEffect(() => {
  //     const observer = new IntersectionObserver((entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           console.log(entry)
  //         }
  //       });
  //     }, {
  //       root: null,
  //       rootMargin: '-120px 0px -55% 0px',
  //       threshold: 0
  //     });

  //     Object.values(scrollRefs.current).forEach((el) => observer.observe(el))
  //     return(() => {
  //       observer.disconnect();
  //     })
  //   }, [])
  // }

  return (
    <>
      <ScrollRestoration />

      <Header location={"buildPage"}/>

      <div className="build-sidebar" ref={navContainerRef}>
        <div className="sidebar-button" 
          ref={(el) => (navRefs.current['motherboard'] = el)}
          data-target = "motherboard-sub-section"
          onClick={() => {
            setOverlay({item: "motherboard", 
              path:selectedComponents.motherboardImage || motherboard_icon,
              selected:selectedComponents.motherboardImage !== "" ? true : false
            })
            autoPageScroll('motherboard')
          }}
        >
          {selectedComponents.motherboardImage === '' ? (
              <img src={motherboard_icon} alt="default motherboard icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.motherboardImage}
                src={selectedComponents.motherboardImage}
                alt="selected motherboard"
              />
            ) 
          }
          {/* above key is necessary so that old src is unmounted. without key react reuses old node and spinner dosen't appear */}
          {/* <img src={selectedComponents.motherboardImage || motherboard_icon} 
            alt={selectedComponents.motherboardImage === '' ? 'default motherboard icon': 'selected motherboard'}
          /> */}
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['cpu'] = el)}
          data-target = "cpu-sub-section"
          onClick={() => {
            setOverlay({item: "processor", 
              path:selectedComponents.cpuImage || cpu_icon,
              selected: selectedComponents.cpuImage !== "" ? true : false 
            })
            autoPageScroll('cpu')
          }}
        >
          {selectedComponents.cpuImage === '' ? (
              <img src={cpu_icon} alt="default processor icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.cpuImage}
                src={selectedComponents.cpuImage}
                alt="selected processor"
              />
            ) 
          }
          
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['gpu'] = el)}
          data-target = "gpu-sub-section"
          onClick={() => {
            setOverlay({item:"grapics card", 
              path:selectedComponents.gpuImage || gpu_icon,
              selected: selectedComponents.gpuImage !== "" ? true : false
            })
            autoPageScroll('gpu')
          }}
        >
          {selectedComponents.gpuImage === '' ? (
              <img src={gpu_icon} alt="default graphics card icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.gpuImage}
                src={selectedComponents.gpuImage}
                alt="selected graphics card"
              />
            ) 
          }
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['storage'] = el)}
          data-target = "storage-sub-section"
          onClick={() => {
            setOverlay({item:"storage", 
              path:selectedComponents.storageImage || storage_icon,
              selected: selectedComponents.storageImage !== "" ? true : false
            })
            autoPageScroll('storage')
          }}
        >
          {selectedComponents.storageImage === '' ? (
              <img src={storage_icon} alt="default storage icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.storageImage}
                src={selectedComponents.storageImage}
                alt="selected storage"
              />
            ) 
          }
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['ram'] = el)}
          data-target = "ram-sub-section"
          onClick={() => {
            setOverlay({item:"memory", 
              path:selectedComponents.ramImage || ram_icon,
              selected: selectedComponents.ramImage !== "" ? true : false
            })
            autoPageScroll('ram')
          }}
        >
          {selectedComponents.ramImage === '' ? (
              <img src={ram_icon} alt="default memory icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.ramImage}
                src={selectedComponents.ramImage}
                alt="selected memory"
              />
            ) 
          }
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['psu'] = el)}
          data-target = "psu-sub-section"
          onClick={() => {
            setOverlay({item:"power supply",
              path:selectedComponents.psuImage || psu_icon,
              selected: selectedComponents.psuImage !== "" ? true : false
            })
            autoPageScroll('psu')
          }}
        >
          {selectedComponents.psuImage === '' ? (
              <img src={psu_icon} alt="default power supply icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.psuImage}
                src={selectedComponents.psuImage}
                alt="selected power supply"
              />
            ) 
          }
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['case'] = el)}
          data-target = "case-sub-section"
          onClick={() => {
            setOverlay({item:"case", 
              path:selectedComponents.caseImage || case_icon,
              selected: selectedComponents.caseImage !== "" ? true : false
            })
            autoPageScroll('case')
          }}
        >
          {selectedComponents.caseImage === '' ? (
              <img src={case_icon} alt="default case icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.caseImage}
                src={selectedComponents.caseImage}
                alt="selected case"
              />
            ) 
          }
        </div>
        <div className="sidebar-button"
          ref={(el) => (navRefs.current['cooler'] = el)}
          data-target = "cooler-sub-section"
          onClick={() => {
            setOverlay({item:"cooler", 
              path:selectedComponents.coolerImage || cooler_icon,
              selected: selectedComponents.coolerImage !== "" ? true : false
            }) 
            autoPageScroll('cooler')
          }}
        >
          {selectedComponents.coolerImage === '' ? (
              <img src={cooler_icon} alt="default cooler icon"/>
            ) : (
              <ImageWithSpinner 
                key={selectedComponents.coolerImage}
                src={selectedComponents.coolerImage}
                alt="selected cooler"
              />
            ) 
          }
        </div>
      </div>

      <main className="buildpage">
        <div className="build-grid">
          <section aria-label="components list" className="section-1">
            <h1>
              Select your components below to get an estimated price
            </h1>

            <MotherboardHTML 
              ref={(el) => (scrollRefs.current['motherboard'] = el)}
              motherboardId = {selectedComponents.motherboard}
              socket = {socket}
              handleChange = {(value) => {setSocket(value)}}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  motherboard: id,
                  motherboardPrice: price,
                  motherboardImage: image
                }
              })}
            />

            <ProcessorHTML 
              ref={(el) => (scrollRefs.current['cpu'] = el)}
              cpuId = {selectedComponents.cpu}
              socket = {socket}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  cpu: id,
                  cpuPrice: price,
                  cpuImage: image
                }
              })}
            />

            <GpuHTML 
              ref={(el) => (scrollRefs.current['gpu'] = el)}
              gpuId = {selectedComponents.gpu}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  gpu: id,
                  gpuPrice: price,
                  gpuImage: image
                }
              })}
            />

            <StorageHTML 
              ref={(el) => (scrollRefs.current['storage'] = el)}
              storageId = {selectedComponents.storage}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  storage: id,
                  storagePrice: price,
                  storageImage: image
                }
              })}
            />

            <RamHTML 
              ref={(el) => (scrollRefs.current['ram'] = el)}
              ramId = {selectedComponents.ram}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  ram: id,
                  ramPrice: price,
                  ramImage: image
                }
              })}
            />

            <PsuHTML 
              ref={(el) => (scrollRefs.current['psu'] = el)}
              psuId = {selectedComponents.psu}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  psu: id,
                  psuPrice: price,
                  psuImage: image
                }
              })}
            />

            <CaseHTML 
              ref={(el) => (scrollRefs.current['case'] = el)}
              caseId = {selectedComponents.case}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  case: id,
                  casePrice: price,
                  caseImage: image
                }
              })}
            />

            <CoolerHTML
              ref={(el) => (scrollRefs.current['cooler'] = el)}
              coolerId = {selectedComponents.cooler}
              handleClick={(id,price,image) => setSelectedComponents(preState => {
                return {
                  ...preState,
                  cooler: id,
                  coolerPrice: price,
                  coolerImage: image
                }
              })}
            />
          </section>

          <section aria-labelledby="cost-heading-id" className="section-2">
            <h2 id="cost-heading-id" className="cost-title">
              Cost Summary
            </h2>
            <div className="cost-table-container">
              <table aria-labelledby="cost-heading-id" className="cost-table"> 
                <tbody>
                  <tr className="cost-element">
                    <th>
                      Motherboard :
                    </th>
                    <td className="cost">
                      {selectedComponents.motherboardPrice === 0 ? 'Please select a motherboard' : `\u20B9 ${formatCurrency(selectedComponents.motherboardPrice)}`}
                    </td>
                  </tr>
                
                  <tr className="cost-element">
                    <th>
                      Processor :
                    </th>
                    <td className="cost">
                      {selectedComponents.cpuPrice === 0 ? 'Please select a processor' : `\u20B9 ${formatCurrency(selectedComponents.cpuPrice)
                      }`}
                    </td>
                  </tr>
                
                  <tr className="cost-element">
                    <th>
                      Graphics Card :
                    </th>
                    <td className="cost"> 
                      {selectedComponents.gpuPrice === 0 ? 'Please select a graphics card' : `\u20B9 ${formatCurrency(selectedComponents.gpuPrice)}`}
                    </td>
                  </tr>
                
                  <tr className="cost-element">
                    <th>
                      Storage : 
                    </th>
                    <td className="cost">
                      {selectedComponents.storagePrice === 0 ? 'Please select a storage' : `\u20B9 ${formatCurrency(selectedComponents.storagePrice)}`}
                    </td>
                  </tr>
                
                  <tr className="cost-element">
                    <th>
                      Memory :
                    </th>
                    <td className="cost">
                      {selectedComponents.ramPrice === 0 ? 'Please select a memory' : `\u20B9 ${formatCurrency(selectedComponents.ramPrice)}`}
                    </td>
                  </tr>
                  
                  <tr className="cost-element">
                    <th> 
                      Power Supply :
                    </th>
                    <td className="cost">
                      {selectedComponents.psuPrice === 0 ? 'Please select a power supply' : `\u20B9 ${formatCurrency(selectedComponents.psuPrice)}`}
                    </td>
                  </tr>
                
                  <tr className="cost-element">
                    <th>
                      Case  :
                    </th>
                    <td className="cost">
                      {selectedComponents.casePrice=== 0 ? 'Please select a case' : `\u20B9 ${formatCurrency(selectedComponents.casePrice)}`}
                    </td>
                  </tr>
                
                  <tr className="cost-element">
                    <th>
                      Cooler  :
                    </th>
                    <td className="cost">
                      {selectedComponents.coolerPrice === 0 ? 'Please select a cooler' : `\u20B9 ${formatCurrency(selectedComponents.coolerPrice)}`}
                    </td>
                  </tr>
                
                  <tr className="total-cost-bar">
                    <th>
                      Total :
                    </th>
                    <td className="cost">
                      &#x20B9; {formatCurrency(totalCost)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="image-box js-image-box">
          {overlay.path !== "" && 
            <OverlayElement 
              overlay={overlay} 
              handleClick={handleClose}
            />
          }
          {/* {overlay.path !== "" && <OverlayElement/>} */}
        </div>
      </main>
    </>
  )
}

export default BuildPage