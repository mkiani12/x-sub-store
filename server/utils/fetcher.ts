import { ofetch } from 'ofetch';

const isSafeUrl = (url: string) => {
    try {
        const u = new URL(url);
        if (!['http:', 'https:'].includes(u.protocol)) return false;
        const hostname = u.hostname;
        if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1' || hostname.startsWith('192.168.') || hostname.startsWith('10.')) {
            return false;
        }
        return true;
    } catch {
        return false;
    }
};

export const safeFetch = async (url: string) => {
    if (!isSafeUrl(url)) {
        throw new Error(`Unsafe URL: ${url}`);
    }

    const config = useRuntimeConfig();
    const timeout = config.fetchTimeoutMs || 10000;

    // Use ofetch with timeout
    return await ofetch(url, {
        timeout,
        responseType: 'text', // We expect text (base64 or list)
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; V2RayHub/1.0)',
        }
    });
};
