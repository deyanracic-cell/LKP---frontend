export function getStartFromPage(page: number | undefined, size: number): number {
    // Если страницы нет или она меньше 1, всегда возвращаем 0
    if (!page || page < 1) {
        return 0;
    }
    return (page - 1) * size;
}
