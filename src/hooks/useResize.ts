import { useEffect, useState } from 'react';

export const useResize = () => {
    const [currentWidth, setCurrentWidth] = useState<number>(window.innerWidth);

    useEffect(() => {
        const handleResize = (event: UIEvent) => {
            setCurrentWidth((event.target as Window).innerWidth);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    return { currentWidth };
};
