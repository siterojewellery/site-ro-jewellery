export default function HTTPToHTTTS(base_url: string | null = '') {
    return (base_url || '').replace('http://','https://')
}