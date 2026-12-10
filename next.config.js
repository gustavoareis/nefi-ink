/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'

const nextConfig = {
  output: 'export',
  /* No GitHub Pages o site fica em /nefi-ink; em desenvolvimento, na raiz. */
  basePath: isProd ? '/nefi-ink' : '',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
