/**
 * API Service untuk integrasi dengan Laravel backend (React + Vite)
 * - Default baseURL: same-origin '/api' (bisa override via VITE_API_BASE_URL)
 * - Selalu kirim Accept: application/json
 * - Content-Type: application/json kecuali body = FormData
 * - credentials: 'include' (biar cookie/session kebawa)
 * - Guard: kalau response bukan JSON, throw error jelas (hindari parsing '<!doctype ...>')
 */

export const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
    timeout: 15000,
    withCredentials: true,
};

// ===== Utils =====
function joinUrl(base: string, path: string) {
    const b = (base || "").replace(/\/+$/, "");
    const p = (path || "").replace(/^\/+/, "");
    return `${b}/${p}`;
}

async function fetchWithTimeout(
    input: RequestInfo,
    init: RequestInit,
    ms: number
) {
    if (!ms || ms <= 0) return fetch(input, init);
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), ms);
    try {
        // @ts-expect-error: adding signal
        return await fetch(input, { ...init, signal: controller.signal });
    } finally {
        clearTimeout(id);
    }
}

/**
 * Core request helper (PLEASE keep the signature)
 */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const base = API_CONFIG.baseURL || "/api";
    const url = joinUrl(base, path);

    const headers = new Headers(init.headers || {});
    if (!headers.has("Accept")) headers.set("Accept", "application/json");

    const isFormData =
        typeof FormData !== "undefined" && init.body instanceof FormData;
    if (!isFormData && init.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const res = await fetchWithTimeout(
        url,
        {
            credentials: "include",
            ...init,
            headers,
        },
        API_CONFIG.timeout
    );

    const ct = res.headers.get("content-type") || "";
    const raw = await res.text();

    // Guard: kalau bukan JSON, kemungkinan dibales HTML oleh fallback Blade
    if (!ct.includes("application/json")) {
        throw new Error(
            `Non-JSON response (${res.status} ${
                res.statusText
            }) at ${path}: ${raw.slice(0, 160)}...`
        );
    }

    const data = raw ? (JSON.parse(raw) as T) : (null as T);

    if (!res.ok) {
        const msg =
            (data as any)?.message || `HTTP ${res.status} ${res.statusText}`;
        throw new Error(msg);
    }

    return data;
}

// Convenience wrappers (tetap kompatibel dengan pemanggilan lama)
const http = {
    get: <T>(path: string, init: RequestInit = {}) =>
        request<T>(path, { method: "GET", ...init }),

    post: <T>(path: string, body?: any, init: RequestInit = {}) =>
        request<T>(path, {
            method: "POST",
            body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
            ...init,
        }),

    put: <T>(path: string, body?: any, init: RequestInit = {}) =>
        request<T>(path, {
            method: "PUT",
            body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
            ...init,
        }),

    del: <T>(path: string, init: RequestInit = {}) =>
        request<T>(path, { method: "DELETE", ...init }),
};

// ===== Service methods (nama fungsi dipertahankan) =====
type Query = Record<string, string | number | boolean | undefined | null>;
function toQS(q?: Query) {
    const p = new URLSearchParams();
    if (q) {
        Object.entries(q).forEach(([k, v]) => {
            if (v !== undefined && v !== null && v !== "") p.set(k, String(v));
        });
    }
    const s = p.toString();
    return s ? `?${s}` : "";
}

const apiService = {
    // ---- Profile / Socials ----
    getPersonalInfo: <T>() => http.get<T>("/personal-info"),
    getSocialLinks: <T>() => http.get<T>("/social-links"),

    // ---- Skills / Tech ----
    getSkillsByCategory: <T>() => http.get<T>("/skills/by-category"),
    getTechnologies: <T>() => http.get<T>("/technologies"),

    // ---- Projects ----
    getProjectCategories: <T>() => http.get<T>("/project-categories"),
    getProjects: <T>(params?: {
        page?: number;
        per_page?: number;
        category?: string;
        search?: string;
        featured?: boolean;
    }) => http.get<T>(`/projects${toQS(params)}`),
    getFeaturedProjects: <T>() =>
        http.get<T>("/projects" + toQS({ featured: true })),
    getProject: <T>(id: string | number) => http.get<T>(`/projects/${id}`),

    // ---- Experience / Certifications ----
    getExperiences: <T>() => http.get<T>("/experiences"),
    getCertifications: <T>() => http.get<T>("/certifications"),

    // ---- Services / Testimonials ----
    getServices: <T>() => http.get<T>("/services"),
    getTestimonials: <T>() => http.get<T>("/testimonials"),

    // ---- Contact ----
    sendContactMessage: <T>(payload: any) => http.post<T>("/contact", payload),

    // ---- Blog ----
    getBlogPosts: <T>(params?: {
        page?: number;
        per_page?: number;
        category?: string;
        search?: string;
    }) => http.get<T>(`/blog${toQS(params)}`),
    getBlogPost: <T>(slugOrId: string | number) =>
        http.get<T>(`/blog/${slugOrId}`),
    getBlogCategories: <T>() => http.get<T>("/blog/categories"),

    // ---- Dashboard / Newsletter ----
    getDashboardStats: <T>() => http.get<T>("/dashboard/stats"),
    subscribeNewsletter: <T>(payload: any) =>
        http.post<T>("/newsletter/subscribe", payload),

    // ---- Upload ----
    uploadFile: <T>(form: FormData) => http.post<T>("/upload", form),
};

// Default export + named exports (tetap seperti pola lama)
export default apiService;
export { apiService };

export const {
    getPersonalInfo,
    getSocialLinks,
    getSkillsByCategory,
    getTechnologies,
    getProjectCategories,
    getProjects,
    getFeaturedProjects,
    getProject,
    getExperiences,
    getCertifications,
    getServices,
    getTestimonials,
    sendContactMessage,
    getBlogPosts,
    getBlogPost,
    getBlogCategories,
    getDashboardStats,
    subscribeNewsletter,
    uploadFile,
} = apiService;
