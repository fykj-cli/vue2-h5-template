const { defineConfig } = require('@vue/cli-service')
const webpack = require('webpack')
const path = require('path') // 引入path模块
const resolve = (dir) => path.join(__dirname, dir) // path.join(__dirname)设置绝对路径
const IS_PROD = process.env.NODE_ENV !== 'development'
const TerserPlugin = require('terser-webpack-plugin')
const CompressionWebpackPlugin = require('compression-webpack-plugin')
const productionGzipExtensions = /\.(js|css|json|txt|html|ico|svg)(\?.*)?$/i

module.exports = defineConfig({
  publicPath: './',
  // transpileDependencies: IS_PROD,
  productionSourceMap: false,
  css: {
    loaderOptions: {
      scss: {
        additionalData: '@import "src/assets/scss/base/_variable.scss";'
      }
    }
  },
  devServer: {
    client: {
      overlay: false
    }
  },
  configureWebpack: config => {
    if (IS_PROD) {
      // 去掉console.log
      config.optimization = {
        nodeEnv: false,
        minimize: true,
        minimizer: [
          new TerserPlugin({
            terserOptions: {
              ecma: undefined,
              warnings: false,
              parse: {},
              compress: { drop_console: true },
              mangle: true, // Note `mangle.properties` is `false` by default.
              module: false,
              output: { comments: false },
              toplevel: false,
              nameCache: null,
              ie8: false,
              keep_classnames: undefined,
              keep_fnames: false,
              safari10: false
            }
          })
        ]
      }
      const plugins = []
      plugins.push(
        new CompressionWebpackPlugin({
          filename: '[path][base].gz',
          algorithm: 'gzip',
          test: productionGzipExtensions,
          threshold: 10240,
          minRatio: 0.8
        })
      )
      config.plugins = [
        ...config.plugins,
        ...plugins
      ]
    }
  },
  chainWebpack: config => {
    // config.externals({
    //   echarts: 'echarts'
    // })
    config.plugin('provide').use(webpack.ProvidePlugin, [{
      $: 'jquery',
      jquery: 'jquery',
      'window.jQuery': 'jquery',
      jQuery: 'jquery'
    }])
    config.module.rules.delete('svg')
    config.resolve.symlinks(true)
    config.resolve.alias
      .set('@', resolve('src'))
      .set('~@', resolve('src/assets'))
      .set('@c', resolve('src/components'))
      .set('static', resolve('src/static'))
    config.module
      .rule('svg')
      .exclude.add(resolve('src/icons/svg'))
      .end()
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons/svg')) // 处理svg目录
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: '[name]'
      })
  },
  parallel: require('os').cpus().length > 1 // 构建时开启多进程处理babel编译
})
