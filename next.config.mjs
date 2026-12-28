const supabaseHost = (() => {
  try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "").hostname; } catch { return ""; }
})();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hataye gaye service page ka purana link Services page par bhejta hai
  async redirects() {
    return [{ source: "/services/hvac-installation", destination: "/services", permanent: true }];
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Admin panel se upload hui images Supabase Storage se aati hain
    remotePatterns: supabaseHost ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : [],
  },
};
export default nextConfig;
