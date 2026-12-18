import { memo, useRef, useEffect } from "react";

// memo component is re rendered if its props change.
// a funtion will return new reference (on re render of parent) which will re-render the memoized component, unless useCallback is used
// an object or array will also return new reference, unless useMemo is used
const OverlayElement = memo(({overlay, handleClick}) => {
  const focusRef = useRef(null)

  useEffect(() => {
    // if (focusRef.current) {
    //   focusRef.current.focus()
    // }
    focusRef.current?.focus({
      preventScroll: true
    })
  },[])
  // console.log('overlay memo')

  return (
    <div className={`overlay ${overlay.item !== "laptop" ? "overlay-build" : ""}`}>
      <img src={overlay.path} alt={overlay.item === "laptop" ? 
      "laptop Enlarged" :
      overlay.selected ? `selected ${overlay.item} Enlarged` : `default ${overlay.item} icon`}/>
      {!overlay.selected && <p>Please select a {overlay.item}</p>}
      <button className="close-button"
        aria-label="close overlay image"
        onClick={handleClick}
        ref={focusRef}
      >
        X
      </button>
  </div>
  )
})

export default OverlayElement;