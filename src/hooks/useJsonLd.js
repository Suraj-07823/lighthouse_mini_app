import { useEffect } from 'react';

/**
 * useJsonLd: React hook to dynamically inject structured JSON-LD schemas
 * inside the document head. Cleans it up on component unmount.
 * 
 * @param {Object} schemaJson - The schema object to inject
 */
export default function useJsonLd(schemaJson) {
    useEffect(() => {
        if (!schemaJson) return;
        
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schemaJson);
        document.head.appendChild(script);
        
        return () => {
            document.head.removeChild(script);
        };
    }, [schemaJson]);
}
