export const computeFileHash = async (file: File) => {
    const arrayBuffer = await file.arrayBuffer()
    const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer)
    return Array.from(new Uint8Array(hashBuffer))
        .map((b) => {
            return b.toString(16).padStart(2, "0")
        })
        .join("")
}
