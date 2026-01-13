const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const nodeExternals = require('webpack-node-externals');
const TerserPlugin = require('terser-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = [
  // Frontend Production Configuration
  {
    mode: 'production',
    name: 'frontend',
    entry: path.resolve(__dirname, '../frontend/src/index.tsx'),
    target: 'web',
    output: {
      path: path.resolve(__dirname, '../dist/frontend/'),
      filename: '[name].[contenthash].bundle.js',  // Cache busting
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
            MiniCssExtractPlugin.loader,
            'css-loader',
          ],
        },
        {
          test: /\.scss$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            'sass-loader',
          ],
        },
      ],
    },
    plugins: [
      new CleanWebpackPlugin(),  // Clean dist folder
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, '../frontend/public/index.html'),
        filename: 'index.html',
        minify: {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          removeScriptTypeAttributes: true,
          removeStyleLinkTypeAttributes: true,
          useShortDoctype: true,
        },
      }),
      new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
      }),
    ],
    optimization: {
      minimize: true,
      minimizer: [new TerserPlugin({
        terserOptions: {
          format: {
            comments: false,  // Remove comments
          },
        },
        extractComments: false,
      })],
      splitChunks: {
        chunks: 'all',  // Split vendor code for better caching
      },
      usedExports: true,  // Enable tree-shaking
    },
    devtool: false,  // Disable source maps for production
    cache: {
      type: 'filesystem', // Cache for faster rebuilds
    },
  },

  // Backend Production Configuration
  /*{
    mode: 'production',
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
              transpileOnly: true,
            },
          },
          exclude: /node_modules/,
        },
      ],
    },
    optimization: {
      minimize: true,
      minimizer: [new TerserPlugin({
        terserOptions: {
          format: {
            comments: false,
          },
        },
        extractComments: false,
      })],
    },
    devtool: false,  // Disable source maps for production
  },*/
];
