// Base image URL from environment, fallback to localhost:4400
const RAW_BASE_URL = import.meta.env.VITE_API_IMAGE_URL || "http://localhost:4400/";
export const API_IMAGE_BASE_URL = RAW_BASE_URL.replace(/\/+$/, "");

export const DEFAULT_HOTEL_PLACEHOLDER = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80";
export const DEFAULT_ROOM_PLACEHOLDER = "https://images.unsplash.com/photo-1600047509807-1920d67a22b5?w=800&auto=format&fit=crop&q=80";

/**
 * Resolves an image source into a valid, displayable absolute URL.
 * 
 * Handles:
 * - Already-complete http:// or https:// URLs
 * - Duplicated backend URLs (e.g. http://localhost:4400/http://...)
 * - Accidental /api/ or /api/v1/ in upload image paths
 * - Duplicated /uploads/ segments
 * - Stale localhost URLs from previous dev servers (e.g., :5173 -> assets)
 * - Relative upload paths with or without leading slashes or "uploads/"
 * - Arrays of images (extracts the first valid one)
 * - Objects with .url, .path, .filename, or .src
 * - Spaces and special characters safely encoded with encodeURI
 * - Fallback placeholder when null/empty or invalid
 */
export function getHotelImageUrl(rawImage, fallback = DEFAULT_HOTEL_PLACEHOLDER) {
    if (!rawImage) return fallback;

    let target = rawImage;

    // If an array was provided, pick the first valid item
    if (Array.isArray(target)) {
        if (target.length === 0) return fallback;
        target = target.find(item => Boolean(item)) || "";
        if (!target) return fallback;
    }

    // If an object was provided
    if (typeof target === "object" && target !== null) {
        target = target.url || target.path || target.filename || target.src || "";
        if (!target) return fallback;
    }

    if (typeof target !== "string") return fallback;
    target = target.trim().replace(/\\/g, "/");
    if (!target) return fallback;

    // Handle nested or duplicated absolute URLs (e.g. "http://localhost:4400/http://localhost:4400/...")
    const httpMatches = [...target.matchAll(/https?:\/\//gi)];
    if (httpMatches.length > 1) {
        const lastIndex = httpMatches[httpMatches.length - 1].index;
        target = target.slice(lastIndex);
    }

    // If points to a local Vite asset from an old dev server port (e.g. localhost:5173/src/assets/...)
    if (/^https?:\/\/localhost:\d+\/src\/assets\//i.test(target)) {
        return target.replace(/^https?:\/\/localhost:\d+/, "");
    }

    // If already absolute HTTP / HTTPS URL
    if (/^https?:\/\//i.test(target)) {
        try {
            const urlObj = new URL(target);
            // Remove redundant /api/v1 if accidentally placed before /uploads
            let pathname = urlObj.pathname.replace(/\/api(\/v\d+)?\/uploads\//i, "/uploads/");
            // Collapse duplicate /uploads/
            pathname = pathname.replace(/(\/uploads)+/gi, "/uploads");
            urlObj.pathname = pathname;
            return urlObj.toString();
        } catch {
            return encodeURI(target);
        }
    }

    // Relative path cleanup
    let cleanPath = target.replace(/^\/+/, "");

    // Remove any accidental "api/v1/" prefix
    cleanPath = cleanPath.replace(/^api(\/v\d+)?\//i, "");

    // If it's a full disk path like "C:/.../uploads/filename.ext", extract from uploads or filename
    if (/^[a-zA-Z]:\//i.test(cleanPath)) {
        const uploadIndex = cleanPath.toLowerCase().indexOf("uploads/");
        if (uploadIndex !== -1) {
            cleanPath = cleanPath.slice(uploadIndex);
        } else {
            cleanPath = cleanPath.split("/").pop() || cleanPath;
        }
    }

    // Collapse duplicate uploads/
    cleanPath = cleanPath.replace(/^(uploads\/)+/i, "uploads/");

    // If base URL already ends with /uploads, avoid duplicating uploads/
    if (API_IMAGE_BASE_URL.toLowerCase().endsWith("/uploads") && cleanPath.toLowerCase().startsWith("uploads/")) {
        cleanPath = cleanPath.slice(8);
    }

    // Safe encode spaces and special characters while preserving slashes
    const encodedPath = encodeURI(cleanPath);

    return `${API_IMAGE_BASE_URL}/${encodedPath}`;
}

/**
 * Resolves a room image URL with a room-appropriate fallback.
 */
export function getRoomImageUrl(rawImage) {
    return getHotelImageUrl(rawImage, DEFAULT_ROOM_PLACEHOLDER);
}

/**
 * Standard image onError handler to safely fall back to placeholder
 * and avoid broken image icons.
 */
export function handleImageError(e, fallback = DEFAULT_HOTEL_PLACEHOLDER) {
    if (e?.currentTarget && e.currentTarget.src !== fallback) {
        e.currentTarget.onerror = null; // Prevent loop if fallback fails
        e.currentTarget.src = fallback;
    }
}
