const path = require("path")

module.exports = {
  mode: "production",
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
    ],
  },
}
