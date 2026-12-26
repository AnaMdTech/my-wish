import { useEffect, useState } from 'react';
import keepsakeMarkup from './legacy-template.html?raw';

function KeepsakeExperience() {
  const [initializationError, setInitializationError] = useState('');

  useEffect(() => {
    let isMounted = true;

    import('./legacy.js')
      .then(({ initializeKeepsake }) => {
        if (isMounted) initializeKeepsake();
      })
      .catch((error) => {
        console.error('Unable to initialize the keepsake experience.', error);
        if (isMounted) {
          setInitializationError('Some interactive features could not be started. Please refresh the page.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <div
        className="keepsake-experience"
        dangerouslySetInnerHTML={{ __html: keepsakeMarkup }}
      />
      {initializationError && (
        <p className="initialization-error" role="alert">
          {initializationError}
        </p>
      )}
    </>
  );
}

export default function App() {
  return <KeepsakeExperience />;
}
