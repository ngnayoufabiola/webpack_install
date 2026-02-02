const path = require("path");
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: "./src/index.js", // Updated to src
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.(js|jsx)$/, // Allowing JSX if you're using React
                exclude: /node_modules/, // Exclude node_modules for performance
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/preset-env", "@babel/preset-react"] // Specify presets here
                    }
                },
            },
        ],
    },
    output: {
        path: path.resolve(__dirname, "public"),
        filename: "bundle.js",
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html" // Specify an HTML template if needed
        }),
    ],
    mode: process.env.NODE_ENV === "production" ? "production" : "development",
};