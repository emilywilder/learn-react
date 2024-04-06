/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, options) => {
        config.module.rules.push({
            test: /\.(html)$/,
            loader: "html-loader",
        })
        config.module.rules.push({
            test: /\.(mp3|wav|m4a|ogg)$/,
            use: {
                loader: "file-loader",
                options: {
                    publicPath: "/_next/static/audio/",
                    outputPath: "static/audio/",
                    name: "[name].[ext]",
                },
            },
        })

        // config.resolve.fallback = { fs: false };
        return config
    },
}

module.exports = nextConfig
