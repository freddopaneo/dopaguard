/** @type {import('next').NextConfig} */
const nextConfig = {
  // Le site n'affiche aucune image bitmap (tous les visuels sont des SVG ecrits
  // dans le code), mais la route /_next/image restait servie et exposee. Les
  // failles critiques connues de Next 14 visent justement cet optimiseur
  // (fichiers AVIF et SVG) : le desactiver supprime cette surface d'attaque sans
  // aucun effet visible. A reexaminer si des images bitmap sont ajoutees un jour.
  images: { unoptimized: true },

  async redirects() {
    return [
      // Redirection permanente de www vers le domaine sans www. La balise canonique
      // faisait deja le travail, mais Google explorait les deux versions et signalait
      // des doublons dans la Search Console -- une redirection supprime le signal a
      // la source. Traitee par Vercel avant d'atteindre l'application.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dopaguard.ai" }],
        destination: "https://dopaguard.ai/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
