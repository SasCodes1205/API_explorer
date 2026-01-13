const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const nodeExternals = require('webpack-node-externals');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const isProduction = process.env.NODE_ENV === 'production';

module.exports = [
  // Frontend Configuration
  {
    mode:  'development',
    name: 'frontend',
    entry: path.resolve(__dirname, '../frontend/src/index.tsx'),
    target: 'web',
    output: {
      path: path.resolve(__dirname, '../dist/frontend/'),
      filename: '[name].[contenthash].bundle.js',  // Enable contenthash for cache busting
      publicPath: '/',
    },
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
      alias: {
        '@': path.resolve(__dirname, '../frontend/src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: {
            loader: 'ts-loader',
            options: {
              configFile: path.resolve(__dirname, '../frontend/tsconfig.frontend.json'),
            },
          },
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
          ],
        },
        {
          test: /\.scss$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'sass-loader',
          ],
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, '../frontend/public/index.html'),
        filename: 'index.html',
      }),
      ...(isProduction ? [new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' })] : []),
    ],
    devServer: {
      static: {
        directory: path.join(__dirname, '../frontend/public'),
      },
      historyApiFallback: true,
      compress: true,
      hot: true,
      open: true,
      host: process.env.HOST || 'localhost',  // Dynamically set host
      port: process.env.WEBPACK_DEV_SERVER_PORT || 3000,  // Dynamically set port
      client: {
        webSocketURL: {
          hostname: process.env.HOST || 'localhost',
          port: process.env.WEBPACK_DEV_SERVER_PORT || 3000,
        },
        overlay: true,
       
      },
      watchFiles: {
        paths: ['src/**/*', 'public/**/*'],
        options: {
          usePolling: true,
          interval: 1000,
        },
      },
    },
    devtool: isProduction ? 'source-map' : 'eval-source-map', // Use eval-source-map in development for faster rebuilds
    cache: {
      type: 'filesystem', // Enable caching for faster rebuilds
    },
    optimization: {
      usedExports: true,  // Tree shaking for unused exports
      splitChunks: {
        chunks: 'all',  // Code splitting for shared chunks
      },
    },
  },

  // Backend Configuration
 /* {
    mode: isProduction ? 'production' : 'development',
    name: 'backend',
    entry: path.resolve(__dirname, '../backend/src/main.ts'),
    target: 'node',
    externals: [nodeExternals()],
    output: {
      path: path.resolve(__dirname, '../dist/backend'),
      filename: 'backend.bundle.js',
    },
    resolve: {
      extensions: ['.ts', '.js'],
    },
    module: {
      rules: [
        {
          test: /\.ts$/,
          use: {
            loader: 'ts-loader',
            options: {
              configFile: path.resolve(__dirname, '../backend/tsconfig.backend.json'),
              transpileOnly: true,  // Only transpile TS without bundling
            },
          },
          exclude: /node_modules/,
        },
      ],
    },
    devtool: 'source-map',  // Enable source maps for better debugging
  },*/
];
