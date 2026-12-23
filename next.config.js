/** @type {import('next').NextConfig} */
const nextConfig = {
    devIndicators: false,
    distDir: process.env.NEXT_DIST_DIR || '.next',
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    async redirects() {
        return [
            {
                source: '/',
                destination: '/tailwind3/document-editor/default',
                permanent: true,
            },
        ]
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    webpack(config, { isServer, dev }) {
        if (!dev && !isServer) {
            // Disable JavaScript minification in production builds
            const TerserPlugin = require('terser-webpack-plugin');
            config.optimization.minimize = false;
            config.optimization.minimizer = [
                new TerserPlugin({
                    terserOptions: {
                        compress: false,
                        mangle: false,
                        format: {
                            beautify: true,
                        },
                    },
                }),
            ];
        }
        return config;
    }
}
module.exports = nextConfig
