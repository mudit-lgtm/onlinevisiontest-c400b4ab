import { Helmet } from "react-helmet-async";

const SITE_URL = "https://onlinevisiontest.vercel.app";

interface SEOProps {
  title: string;
  description: string;
  path: string; // e.g. "/dmv-vision-test"
  jsonLd?: object | object[];
  ogImage?: string;
}

const SEO = ({ title, description, path, jsonLd, ogImage }: SEOProps) => {
  const url = `${SITE_URL}${path}`;
  const slug = path.replace(/^\//, "").replace(/\/$/, "");
  const defaultImage = slug ? `${SITE_URL}/og/${slug}.png` : `${SITE_URL}/og/home.png`;
  const image = ogImage ?? defaultImage;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
