/**
 * 站点级常量
 *
 * 站点主域名：https://soulscop.com
 * 修改域名时需同步 astro.config.mjs 的 `site` 与 public/robots.txt 的 Sitemap 行。
 */

export const site = {
  /** 站点主域名，用于 canonical / hreflang / sitemap / JSON-LD */
  url: 'https://soulscop.com',

  /** 站名，各语言自称。`<title>` 模板：{核心关键词} - {补充说明} | {站名} */
  name: {
    zh: 'GIS 在线工具',
    en: 'GIS Online Tools'
  },

  /** 一句话定位，用于首页与 og:description */
  tagline: {
    zh: '15 个免费在线的 GIS 小工具（Geo Tool），坐标、投影与格式转换都在浏览器里完成，数据不上传',
    en: '15 free online GIS tools (Geo Tool): coordinates, projections and formats, all computed in your browser.'
  },

  /**
   * 站点别名与常见搜索写法
   * 「Geo Tool」「GeoToolbox」是用户对 GIS 工具的常见泛称，
   * 通过 JSON-LD alternateName 与站名建立等价关系，让搜索引擎把
   * 「Geo Tool」和「GIS 在线工具」识别为同一个站点。
   */
  aliases: {
    zh: ['GIS 在线工具', '地理工具箱', 'Geo Tool', 'GeoToolbox', '在线 GIS 工具'],
    en: ['GIS Online Tools', 'Geo Tool', 'GeoTools', 'GeoToolbox', 'Online GIS Tools']
  },

  /** 全站关键词：用于 <meta name="keywords"> 与 JSON-LD keywords，强化 GIS 主题 */
  keywords: {
    zh: [
      'GIS 在线工具',
      'Geo Tool',
      '地理信息系统',
      '在线 GIS',
      '坐标转换',
      '投影转换',
      '矢量格式转换',
      'GeoJSON',
      'KML',
      'GPX',
      'Shapefile'
    ],
    en: [
      'GIS online tools',
      'Geo Tool',
      'geospatial tools',
      'online GIS',
      'coordinate converter',
      'projection converter',
      'vector format converter',
      'GeoJSON',
      'KML',
      'GPX',
      'Shapefile'
    ]
  },

  /**
   * Google AdSense 发布者 ID（FR-09）
   * 空字符串表示尚未开通 —— 此时 AdSlot 不渲染 <ins>，也不注入脚本。
   * 开通后填入 'ca-pub-XXXXXXXXXXXXXXXX'。
   */
  adsenseClient: '',

  /** 联系邮箱（FR-10 联系方式页要求至少一个可直达渠道） */
  contactEmail: 'tianxinzhe032@gmail.com',

  /** 内容维护者署名，用于指南页署名与 Article JSON-LD 的 author */
  author: {
    name: 'alex.yuan'
  },

  /** 版权起始年 */
  since: 2026
} as const

/**
 * 广告位 ID 映射（FR-09 投放位置表）
 * A：工具区与文档区之间，响应式展示广告
 * B：文档区第 2 个 H2 之后，in-article（正文 ≥800 字时）
 * C：页脚展示 + 移动端 Anchor（<768px）
 *
 * 申请到广告位后填入真实 slot ID；为空则该位置不渲染。
 */
export const AD_SLOTS: Record<'A' | 'B' | 'C' | 'anchor', string> = {
  A: '',
  B: '',
  C: '',
  anchor: ''
}
