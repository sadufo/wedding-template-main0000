const repoName = 'wedding-template-main0000'; // замените на имя вашего репозитория
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // ...existing config...
  basePath: '/' + repoName,
  assetPrefix: '/' + repoName + '/',
}

module.exports = nextConfig
