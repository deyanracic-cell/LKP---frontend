import { MerchandiserStatusEnum } from '../../types/merchandisers';

export const MerchandiserStatusLabels: Record<MerchandiserStatusEnum, string> = {
    [MerchandiserStatusEnum.Creation]: 'Создание',
    [MerchandiserStatusEnum.UploadedToStores]: 'Выгружен на магазины',
    [MerchandiserStatusEnum.ChangesNotUploaded]: 'Изменения не выгружены',
    [MerchandiserStatusEnum.Deactivated]: 'Деактивирован',
    [MerchandiserStatusEnum.ActivationRequested]: 'Заявка на активацию',
};
