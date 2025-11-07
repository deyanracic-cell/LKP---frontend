import { Key } from 'react';

export const renameButton = (key: Key | null, name: string): string => {
    switch (key) {
        case 'next':
            return 'Далее';
        case 'pre':
            return 'Назад';
        case 'submit':
            return 'Зарегистрировать';
        default:
            return name;
    }
};
