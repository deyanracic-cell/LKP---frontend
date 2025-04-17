/* eslint-disable */
import CryptoJS from "crypto-js"

export const computeFileHash = async (file: File) => {
    if (window.location.protocol === "https:") {
        // Использовать crypto.subtle для HTTPS
        const arrayBuffer = await file.arrayBuffer()
        const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer)
        return Array.from(new Uint8Array(hashBuffer))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("")
    } else {
        // Использовать альтернативу для HTTP (crypto-js)
        const reader = new FileReader()
        reader.readAsArrayBuffer(file)
        return new Promise<string>((resolve, reject) => {
            reader.onloadend = () => {
                const wordArray = CryptoJS.lib.WordArray.create(
                    reader.result as ArrayBuffer
                )
                const hash = CryptoJS.SHA256(wordArray)
                resolve(hash.toString(CryptoJS.enc.Hex))
            }
            reader.onerror = (err) => reject(err)
        })
    }
}
