/*
 * 书籍与分类数据 —— 新增分类或书籍只需在此追加条目，页面会自动适应，无需改动 HTML。
 *
 * categories: 分类列表
 *   { id, name, icon, color, desc }
 * books: 书籍列表
 *   { id, title, author, year, category, tags, summary, readUrl }
 *   category 需与某个分类的 id 对应；readUrl 指向该书的阅读页 HTML。
 */
window.BOOK_DATA = {
  categories: [
    { id: 'vcs',   name: '版本控制',   icon: '⑂', color: '#0ea5e9', desc: '追踪变更、协同开发的历史与艺术' },
    // { id: 'lang',  name: '编程语言',   icon: '⌘', color: '#6366f1', desc: '从语法到范式，掌握语言背后的思想' },
    // { id: 'web',   name: 'Web 开发',   icon: '◈', color: '#f97316', desc: '构建现代浏览器与服务端应用' },
    // { id: 'db',    name: '数据库',     icon: '▤', color: '#10b981', desc: '数据建模、查询优化与存储原理' },
    // { id: 'ops',   name: '系统与运维', icon: '⚙', color: '#8b5cf6', desc: '操作系统、网络与自动化部署' },
    // { id: 'eng',   name: '软件工程',   icon: '✦', color: '#ec4899', desc: '设计、重构、测试与团队协作' }
  ],
  books: [
    {
      id: 'pro-git',
      title: 'Pro Git（中文版）',
      author: 'Scott Chacon · Ben Straub',
      year: '2014',
      category: 'vcs',
      tags: ['Git', '版本控制', '开源', '实战'],
      summary: '全面介绍 Git 的版本控制理念、命令行操作、分支工作流、服务器搭建与内部原理，是学习与查阅 Git 的经典手册。点击即可开始在线阅读完整中文版。',
      readUrl: '../Pro-Git/'
    }
  ]
};
