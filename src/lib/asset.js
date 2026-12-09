// Public files (photos, videos, brand) resolved against the site's base path, so the site works
// at a domain root or inside a sub-folder such as https://user.github.io/Simple/.
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')
