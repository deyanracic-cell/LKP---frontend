export const formatPhone = (input: string | null | undefined): string => {
    const digits = (input ?? '').replace(/\D/g, '');
    return digits && digits !== '7' ? digits : '';
};
