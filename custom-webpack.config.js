const CompressionPlugin = require("compression-webpack-plugin");
const BrotliPlugin = require("brotli-webpack-plugin");
const DefinePlugin = require("brotli-webpack-plugin");
const UglifyJsPlugin = require('uglifyjs-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ExtractTextPlugin = require("extract-text-webpack-plugin");
const path=require('path');
module.exports = {
  entry: ['./src/main.ts','./src/styles.css'],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: [/node_modules/],
      }
    ],
   
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
  output: {
    filename: '[name].[hash].js',
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [
    new BrotliPlugin(),
    new CompressionPlugin({
      algorithm: "gzip",
    }),
    new HtmlWebpackPlugin({ "template": './src/index.html',
    "hash": true,
    "inject": true,
    "compile": true,
    "minify": {
      "collapseWhitespace": true,
      "removeComments": true,
      "minifyCSS": true
    }
  })
]
};