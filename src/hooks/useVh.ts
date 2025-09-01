import { useEffect, useState } from 'react';

export const useVh = (ratio = 0.3) => {
    const [h, setH] = useState(() => Math.round(window.innerHeight * ratio));

    useEffect(() => {
        const onResize = () => setH(Math.round(window.innerHeight * ratio));
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [ratio]);

    return h;
};
