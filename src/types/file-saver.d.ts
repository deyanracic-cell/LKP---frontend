declare module 'file-saver' {
    export function saveAs(
        data: Blob | File,
        filename?: string,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        options?: any,
    ): void;
}
