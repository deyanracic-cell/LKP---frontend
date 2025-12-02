import { DeepPartial } from 'redux';

import { IMerchandiser, IMerchandiserDetail } from '../../api/merchandisers/types';

export function formatFioStringWithInitials(fio?: string): string {
    if (!fio) return '';

    const [surname = '', name = '', patronymic = ''] = fio.trim().split(/\s+/);

    const initials = [];
    if (name) initials.push(`${name[0].toUpperCase()}.`);
    if (patronymic) initials.push(`${patronymic[0].toUpperCase()}.`);

    return [surname, ...initials].join(' ').trim();
}

export function concatMerchandiserNameParts({
    surname,
    name,
    patronymic,
}: DeepPartial<IMerchandiserDetail>) {
    return [surname, name, patronymic]
        .map((s) => s?.trim())
        .filter(Boolean)
        .join(' ');
}

export function parseFio(fio: IMerchandiser['fio']) {
    if (!fio) {
        return {
            surname: '',
            name: '',
            patronymic: '',
        };
    }

    const [surname = '', name = '', patronymic = ''] = fio.trim().split(' ');

    return {
        surname,
        name,
        patronymic,
    };
}
