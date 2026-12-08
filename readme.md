# hanser弹幕组UI库（Vue版）

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![vue][vue-src]][npm-version-href]

1. 命名规范

    1.1 所有组件名必须以 **`h-`** 开头

    1.2 css规范

    - 不使用id
    - 标签统一使用 `小写` 加 `-` (短横线)
    - 类名由以下元素构成
       - `小写字母`
       - `-` (短横线)
       - `_` (下划线)
       - `数字`
    - 使用 **BEM** 命名规范: `块__元素--修饰符`<br>例:<br>.footer__logo--dark (黑暗模式的底部LOGO)<br>.user-rank__avatar--first (用户棒排名第一的用户头像)<br>.post-title--top(置顶帖标题)
    - 减少嵌套,一般情况下最多只用2层嵌套
    - 避免使用 `/deep/`,如果不可避免要使用的话,应该考虑在组件中提供参数来修改组件样式

    1.3 js规范

    - 变量名,函数名统一使用小驼峰命名;类名统一使用大驼峰命名

2. 其他规范

    2.1 统一使用4空格缩进

    2.2 组件使用时使用小写加 `-` 形式:<br>组件类: HButton<br>使用:`<h-button></h-button>`

    2.3 参考 `h-standard` 组件

3. 创建新组件

    运行 **`npm run component 组件名 注释`** 创建组件

4. [使用文档](doc.md)

5. [主题色增加文档](./theme/readme.md)

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/hanser-ui?style=flat&colorA=080f12&colorB=1fa669
[npm-version-href]: https://www.npmjs.com/package/hanser-ui
[npm-downloads-src]: https://img.shields.io/npm/dm/hanser-ui?style=flat&colorA=080f12&colorB=1fa669
[npm-downloads-href]: https://www.npmjs.com/package/hanser-ui
[vue-src]: https://img.shields.io/badge/vue-2.x-1fa669?style=flat&labelColor=080f12
