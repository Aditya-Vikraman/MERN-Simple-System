import {useState, useEffect} from 'react';

function withDataFetching (WrapedComponent, dataSourceUrl) {
  const WithDataFetchingComponent = (props) => {
    const [data, setData] = useState(() => []);
    const [loading, setLoading] = useState (() => true);
    const [error, setError] = useState (() => null);

    useEffect(() => {
      let isMounted = true;

      async function startFetching () {
        try {
          setLoading(true)
          const response = await fetch(dataSourceUrl);

          if (!response.ok) {
            const backendError = await response.text()
            throw new Error (`
            HTTP error! Status Code: ${response.status}
            Response: ${backendError}
            `)
          }

          const data = await response.json()

          if (isMounted) {
            setData(data)
            setError(null)
          }

        } catch (err) {
          if (isMounted) {
            setError(err.message)
          }

        } finally {
          if (isMounted) {
            setLoading(false)
          }
        }
      }

      startFetching()

      return () => {
        isMounted = false;
      }
    },[])

    return (
      <WrapedComponent
        {...props}
        data = {data}
        loading = {loading}
        error = {error}
      />
    )
  }

  // below setting reading name to HOC will make it easier to debug in react dev tools.
  const WrapedComponentName = WrapedComponent.displayName || WrapedComponent.name || 'Component';
  // above original components name in order of priority (displayName - custom name explicitly set on component), (name - standard function/class name), (Component - fallback)
  WithDataFetchingComponent.displayName = `WithDataFetching(${WrapedComponentName})`;
  // above sets a displayName of returned component.

  return WithDataFetchingComponent;
}

export default withDataFetching;