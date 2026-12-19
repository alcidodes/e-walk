const path = require("path")

module.exports = {
  mode: "development",
  entry: "./src/main.jsx",
  output: { path: path.resolve(__dirname, "public") },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
          }
        },
      },
      {
        test: /\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              importLoaders: 1,
              modules: true,
            },
          },
        ],
      },
    ],
    devServer: {
      historyApiFallback: true,
      index: "/index.html"
    }
  },
}
