/**
 * Vite 插件片段：正式包剥离 Vue 版本信息，避免扫描报「版本信息泄露（Vue.js）」。
 *
 * 用法（apps 内 vite.config.js）：
 *   import { scrubVueVersionLeak } from '../../scripts/templates/vite-scrub-vue-version.plugin.mjs'
 *   // 或拷贝本文件进子工程
 *   plugins: [vue(), scrubVueVersionLeak()]
 *
 * 注意：泄露在 JS 响应体，不是 Server 响应头。残留则抛错阻断构建。
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

function readVueVersion() {
  try {
    return String(require('vue/package.json')?.version || '').trim()
  } catch {
    return ''
  }
}

/**
 * @param {{ version?: string }} [opts]
 * @returns {import('vite').Plugin}
 */
export function scrubVueVersionLeak(opts = {}) {
  const vueVersion = String(opts.version || readVueVersion() || '').trim()

  return {
    name: 'scrub-vue-version-leak',
    apply: 'build',
    generateBundle(_rollupOpts, bundle) {
      if (!vueVersion) {
        throw new Error(
          '[scrub-vue-version-leak] 读不到 vue/package.json version；正式包禁止带版本泄露风险继续构建'
        )
      }
      const verRe = new RegExp(vueVersion.replace(/\./g, '\\.'), 'g')
      let hitVer = 0
      let hitName = 0
      for (const item of Object.values(bundle)) {
        if (item.type !== 'chunk' || typeof item.code !== 'string') continue
        let code = item.code
        const beforeVer = code.split(vueVersion).length - 1
        const beforeName = code.split('Vue.js').length - 1
        if (beforeVer > 0) {
          code = code
            .split(`"${vueVersion}"`)
            .join('""')
            .split(`'${vueVersion}'`)
            .join("''")
          if (code.includes(vueVersion)) code = code.replace(verRe, '0.0.0')
        }
        if (beforeName > 0) {
          code = code.split('Vue.js').join('UI')
        }
        const leftVer = code.split(vueVersion).length - 1
        const leftName = code.split('Vue.js').length - 1
        if (leftVer > 0 || leftName > 0) {
          throw new Error(
            `[scrub-vue-version-leak] ${item.fileName} 仍残留 Vue 版本信息（ver=${leftVer}, name=${leftName}）；已阻断打包`
          )
        }
        hitVer += beforeVer
        hitName += beforeName
        item.code = code
      }
      console.info(
        `[scrub-vue-version-leak] ok · vue@${vueVersion} scrubbed (verHits=${hitVer}, nameHits=${hitName}) · 部署新 hash 后复扫`
      )
    }
  }
}

export default scrubVueVersionLeak
