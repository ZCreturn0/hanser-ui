# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [1.11.1](https://github.com/ZCreturn0/hanser-ui/compare/v1.11.0...v1.11.1) (2026-12-07)


### Bug Fixes

* 拖动抽屉时保持底栏贴底 ([77ceb97](https://github.com/ZCreturn0/hanser-ui/commit/77ceb9787acab214a9af9f5a3a82917c0afa7b14))
* 可视区变高或变矮时结束抽屉吸附动画 ([14c06db](https://github.com/ZCreturn0/hanser-ui/commit/14c06db88d388d7f09e6f8e20f769f93ee92fd34))

## [1.11.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.10.0...v1.11.0) (2026-12-06)


### Features

* 底部抽屉支持拖动、铺满与键盘适配 ([fc4bced](https://github.com/ZCreturn0/hanser-ui/commit/fc4bced605838853f59e79cafec6a2234ca69721))


### Bug Fixes

* 从满屏甩回默认高度不误关抽屉 ([a71da48](https://github.com/ZCreturn0/hanser-ui/commit/a71da48d8c2dacd987f366060188cd47a4a8a437))
* 保留轻点抽屉尺寸并优先处理甩动方向 ([6aa296f](https://github.com/ZCreturn0/hanser-ui/commit/6aa296f8c3ac2498e0445f82e273eac7fb8b38e4))

## [1.10.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.9.0...v1.10.0) (2026-10-27)


### Features

* h-dialog 打开时也认 data-autofocus ([a204c65](https://github.com/ZCreturn0/hanser-ui/commit/a204c658221a4f0b850d6ffe86e3ac1e61302fec))
* h-popover 支持用 reference 指定参照元素，新增焦点管理、关闭即销毁和滑入过渡 ([0d92f4c](https://github.com/ZCreturn0/hanser-ui/commit/0d92f4c245e3ec6098300d2e5331a239ecb53726))
* 新增 h-calendar 月历 ([139043c](https://github.com/ZCreturn0/hanser-ui/commit/139043c8ef49d4afc90f6efc3c6cc3f144c33476))
* 新增 h-drawer 底部弹层 ([ee11c54](https://github.com/ZCreturn0/hanser-ui/commit/ee11c54ffb96107dbf0c5460a65f8156b6436bb5))
* 新增 h-picker 滚轮选择 ([1911761](https://github.com/ZCreturn0/hanser-ui/commit/1911761d94b015b35a2a7d5a3f132152896b2a0c))
* 新增 h-stepper 数字步进 ([0fc1825](https://github.com/ZCreturn0/hanser-ui/commit/0fc1825f646f254348ad8b96c4c61b5485dad5c4))
* 新增 h-switch 开关 ([a3782b0](https://github.com/ZCreturn0/hanser-ui/commit/a3782b07ed59a4936bf2fb7136ee119365eb29f4))
* 新增 h-tag 标签 ([5adf65e](https://github.com/ZCreturn0/hanser-ui/commit/5adf65e4b34f377d6c63a44df9b7f0e7f86c3207))


### Bug Fixes

* h-dialog 传了 aria-label 就优先用 ([5896efe](https://github.com/ZCreturn0/hanser-ui/commit/5896efee6ac2b7423a75b93d0245badb9eb0aad1))
* h-dialog 只在左键按下遮罩时关闭 ([a928ad6](https://github.com/ZCreturn0/hanser-ui/commit/a928ad658f98e68b3ee7e6bbd972c3c6cb09b927))
* h-dialog 点遮罩改成在遮罩上按下就关 ([4f53643](https://github.com/ZCreturn0/hanser-ui/commit/4f536437e18fbed6dcdfbde1f968dc5b9656f468))
* h-dialog 输入法组字时和 Esc 已被里面拦下时不关 ([7a235b8](https://github.com/ZCreturn0/hanser-ui/commit/7a235b8375af52461f763c1c0aab706b220057cf))
* h-picker confirm() 不替停在选中项上的列换值 ([7102a80](https://github.com/ZCreturn0/hanser-ui/commit/7102a8053d7bded0ce58eb6db80bd0d3cb2a30e6))
* h-popover 带参照物时按原来的规则翻面，滑入方向开场就写好，悬停气泡被 Esc 关掉后不再立刻弹出 ([eb1d6e7](https://github.com/ZCreturn0/hanser-ui/commit/eb1d6e7df12226a9537da1619dbdf949ab899564))

## [1.9.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.8.0...v1.9.0) (2026-10-03)


### Features

* h-confirm 去掉类型图标，type 只用来把确定按钮变红 ([b1978d2](https://github.com/ZCreturn0/hanser-ui/commit/b1978d2e6618b39e0156d9eb7f3a743c920a92e4))

## [1.8.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.7.0...v1.8.0) (2026-10-03)


### Features

* h-message 加类型图标，改成自适应宽度的圆角卡片，按实际高度叠放 ([b3071cd](https://github.com/ZCreturn0/hanser-ui/commit/b3071cd746c322304a566e4f1549a5ba6d0e8265))

## [1.7.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.6.1...v1.7.0) (2026-09-24)


### ⚠ BREAKING CHANGES

* h-dialog 的 close-on-overlay、close-on-escape、panel-class 改为
close-on-click-modal、close-on-press-escape、custom-class；h-popover 的
close-on-escape、show-arrow、panel-class 改为 close-on-press-escape、
visible-arrow、popper-class，事件 after-show、after-hide 改为 after-enter、after-leave。

### Features

* h-card 描边、圆角、阴影开成样式变量 ([f4dcabb](https://github.com/ZCreturn0/hanser-ui/commit/f4dcabb4486a25d246bb5ab109a11dacd36bc6fd))
* h-confirm 支持 type 图标、$prompt、beforeClose 和组件外调用 ([691c933](https://github.com/ZCreturn0/hanser-ui/commit/691c9335005b28128ec6bcaff48b77091d6a978c))
* h-dialog、h-popover 属性和事件改用通行命名，h-dialog 支持 role ([b48d87c](https://github.com/ZCreturn0/hanser-ui/commit/b48d87ce3d0663577707f12021304ed5d2cfcc61))
* h-tabs 加右侧插槽、手机端等分开关和导航条样式变量 ([8a7bbb6](https://github.com/ZCreturn0/hanser-ui/commit/8a7bbb6451ac516bb36c9e85120edadb3b7e91c1))
* h-tabs 支持 label 插槽、禁用项和单项 replace ([7d22ff8](https://github.com/ZCreturn0/hanser-ui/commit/7d22ff86e7df0940f3fdb49abd08d317a06c1786))
* **theme:** 新增状态图标色 ([a2b2cc5](https://github.com/ZCreturn0/hanser-ui/commit/a2b2cc5434eca36168206ac064b1653f72d51319))
* **theme:** 面板配色收进主题变量，弹窗和气泡变量改为引用面板配色 ([97ce912](https://github.com/ZCreturn0/hanser-ui/commit/97ce912bb881af69b26b2d18901022388e2535cf))
* 新增 h-card 卡片外壳 ([fd188c6](https://github.com/ZCreturn0/hanser-ui/commit/fd188c621e980e7984734e778bb34c143220609d))
* 新增 h-confirm 确认框，提供 $confirm / $alert ([5df170b](https://github.com/ZCreturn0/hanser-ui/commit/5df170bf2ba4c4a4004ffed5a27480e1bda52180))
* 新增 h-tabs 切换栏，支持页面导航条和卡片内下划线两种 ([76fcfa6](https://github.com/ZCreturn0/hanser-ui/commit/76fcfa6401f6608a86130ff1691403471acd25d4))
* 新增包入口，手机端断点收成常量并在发版前检查 ([d27ceac](https://github.com/ZCreturn0/hanser-ui/commit/d27ceace8300cd315d1758603fb91fe118e9b2f1))


### Bug Fixes

* h-button 带类型按钮悬停不再变成主色 ([d2abd74](https://github.com/ZCreturn0/hanser-ui/commit/d2abd74f98ddfe2bf5ae3e9bdd0ca2f7822846c6))

### [1.6.1](https://github.com/ZCreturn0/hanser-ui/compare/v1.6.0...v1.6.1) (2026-09-23)


### Bug Fixes

* h-popover 锚到插槽里实际的触发元素，修浮层位置飞走 ([b192295](https://github.com/ZCreturn0/hanser-ui/commit/b192295c42bb61e74824cf9d8873e8a8b9f9621c))

## [1.6.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.5.0...v1.6.0) (2026-09-23)


### Features

* 新增 h-popover 气泡组件，h-dialog 补关闭拦截和 closed 事件 ([ff74767](https://github.com/ZCreturn0/hanser-ui/commit/ff7476715995703e7cbdcff30402f9b5eee55c3f))

## [1.5.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.4.1...v1.5.0) (2026-09-21)


### Features

* 新增通用弹窗组件 ([955459d](https://github.com/ZCreturn0/hanser-ui/commit/955459d9c2aa4446f72a7613b72fc181ed821bba))

### [1.4.1](https://github.com/ZCreturn0/hanser-ui/compare/v1.4.0...v1.4.1) (2024-08-02)

## [1.4.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.7...v1.4.0) (2024-08-02)


### Features

* save ([bf0147f](https://github.com/ZCreturn0/hanser-ui/commit/bf0147f92887dae72c4ce2c5c14563ada6f858c9))

### [1.3.7](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.6...v1.3.7) (2024-08-02)

### [1.3.6](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.5...v1.3.6) (2024-07-18)

### [1.3.5](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.4...v1.3.5) (2024-07-18)


### Bug Fixes

* 修复输入框接收类型 ([92108b4](https://github.com/ZCreturn0/hanser-ui/commit/92108b4445c19f56ecb679fc95433523bd981105))

### [1.3.4](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.3...v1.3.4) (2024-07-17)

### [1.3.3](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.2...v1.3.3) (2024-07-17)

### [1.3.2](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.1...v1.3.2) (2024-07-17)

### [1.3.1](https://github.com/ZCreturn0/hanser-ui/compare/v1.3.0...v1.3.1) (2024-07-16)

## [1.3.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.2.0...v1.3.0) (2024-07-16)


### Features

* 编辑器相关 ([3b3f2f3](https://github.com/ZCreturn0/hanser-ui/commit/3b3f2f3bb507e3af0b78f36e258475d27bf9ae71))
* cdn ([498315e](https://github.com/ZCreturn0/hanser-ui/commit/498315e4df319529dd9e36b0514430c472086233))
* version 1.2.2 ([dfca9a9](https://github.com/ZCreturn0/hanser-ui/commit/dfca9a9e439bf87c4df03a1334e8ee072a6e04aa))

## [1.2.0](https://github.com/ZCreturn0/hanser-ui/compare/v1.1.1...v1.2.0) (2024-03-20)


### Features

* 1.1.1 ([c52ca0a](https://github.com/ZCreturn0/hanser-ui/commit/c52ca0ac5060438af3e9e3cde310e1616b04259c))
* 2022年新年主题 ([e8d0d48](https://github.com/ZCreturn0/hanser-ui/commit/e8d0d4822156a3859e005f7c45fc2cdd9da4d704))
* 2022生日主题 ([825bd43](https://github.com/ZCreturn0/hanser-ui/commit/825bd435d677158a3139ad351c56117dda4a99a8))
* 2023生日主题 ([3f2651c](https://github.com/ZCreturn0/hanser-ui/commit/3f2651ca0ff302f097f7506d5f747e57c86675fa))
* 2023生日主题 ([b04e5f7](https://github.com/ZCreturn0/hanser-ui/commit/b04e5f7bb510dbe02bb3499d63e44b94e4568dae))
* 2023生日主题 ([e6d99fa](https://github.com/ZCreturn0/hanser-ui/commit/e6d99fa5531236640d24a00046bd6e5621e278b4))
* 2024 theme ([086ae7e](https://github.com/ZCreturn0/hanser-ui/commit/086ae7ef191fc442a3667b72c46cd234036d0f2d))
* 按钮倾向 ([09ab627](https://github.com/ZCreturn0/hanser-ui/commit/09ab627fa85f2126b5ebd086f0fa6a54b5178b61))
* 按钮提供节流及加载功能 ([3523a89](https://github.com/ZCreturn0/hanser-ui/commit/3523a89ca8a5c33682e9b2d1c51eeb44ee6d348c))
* 按钮hover ([1d5ed31](https://github.com/ZCreturn0/hanser-ui/commit/1d5ed314c12cc94a7afd5ee596df33dc58e6a500))
* 暗夜模式 ([807b589](https://github.com/ZCreturn0/hanser-ui/commit/807b5896a529f1eb3d0c1d4e1be1c7f845cac8b9))
* 暗夜模式 ([10704c8](https://github.com/ZCreturn0/hanser-ui/commit/10704c87f79a353ac81ce0dc451ac2e9756a6d9d))
* 编辑器按钮颜色 ([b84a393](https://github.com/ZCreturn0/hanser-ui/commit/b84a393dff360ff0df3d0bacc7a29e5b2b71b697))
* 标题 ([ed2973c](https://github.com/ZCreturn0/hanser-ui/commit/ed2973ca00ed588d6be34a4d9572a50d12075be3))
* 侧栏颜色调整 ([0948ab8](https://github.com/ZCreturn0/hanser-ui/commit/0948ab809fa33fbe0ee2928931f4fc39da6ed2a5))
* 层级调整 ([ba8db99](https://github.com/ZCreturn0/hanser-ui/commit/ba8db9973d7bb491009686609e7fe24c5cde03e0))
* 代码优化 ([cc4ac90](https://github.com/ZCreturn0/hanser-ui/commit/cc4ac9038e90a6425ff577a43a473df68e831c05))
* 单选框边框色 ([3934a3d](https://github.com/ZCreturn0/hanser-ui/commit/3934a3da84deca1403fa376607397aa1b597fb42))
* 调整 ([ae12e61](https://github.com/ZCreturn0/hanser-ui/commit/ae12e614aeca37fe8db83d149244950d25bbdf12))
* 调整 ([d777849](https://github.com/ZCreturn0/hanser-ui/commit/d777849390230627bde56f9bc631d78340e4a572))
* 调整 ([3459ac9](https://github.com/ZCreturn0/hanser-ui/commit/3459ac9f0c1e17c7d56f78fb92f5ad96fc8d1852))
* 调整 ([bfb0211](https://github.com/ZCreturn0/hanser-ui/commit/bfb02118f3bbe2554c51156f9b05377c066789b8))
* 调整 ([d09c508](https://github.com/ZCreturn0/hanser-ui/commit/d09c5080991b9bc0b8ba7d5d9b56df342514a69e))
* 调整样式优先级 ([bc407a9](https://github.com/ZCreturn0/hanser-ui/commit/bc407a9e0aeaf90aa85200928838eb3ee7519e0b))
* 分割线颜色 ([ad1d901](https://github.com/ZCreturn0/hanser-ui/commit/ad1d9014e7b660bfd3f60fb851481e26ba0a12d6))
* 辅助浅色 ([3a26fc8](https://github.com/ZCreturn0/hanser-ui/commit/3a26fc80f6550b824486d306be2e0c7b80684261))
* 管理员展示区相关颜色 ([56e1ff3](https://github.com/ZCreturn0/hanser-ui/commit/56e1ff315bdd9186eb40d5dc7ce0242922f8f009))
* 还原 ([d6fd1f5](https://github.com/ZCreturn0/hanser-ui/commit/d6fd1f5ecc1a3e1233568c9250bcc56a132cc92c))
* 后台色 ([25a0b39](https://github.com/ZCreturn0/hanser-ui/commit/25a0b3929615cea3fc9207ddb363c56eff437451))
* 积极，消极色 ([e81ddb2](https://github.com/ZCreturn0/hanser-ui/commit/e81ddb254f29788c4095e8e0907a5efab7acc1fe))
* 开关颜色 ([ac3e57f](https://github.com/ZCreturn0/hanser-ui/commit/ac3e57f6c2568ee644db257851e1a86fb3fdfe8d))
* 聊天框边框颜色 ([c1b6342](https://github.com/ZCreturn0/hanser-ui/commit/c1b6342f498248d03cdcd5ff171df3e3c1a84f5b))
* 聊天框侧栏菜单色 ([121d6ed](https://github.com/ZCreturn0/hanser-ui/commit/121d6ed5203f76caa525ff3c150e59c9603e6ced))
* 聊天列表相关颜色 ([7c7ce6d](https://github.com/ZCreturn0/hanser-ui/commit/7c7ce6d7943de9b95c6c83ff313d0ff72eacd098))
* 临时版本 ([415a62a](https://github.com/ZCreturn0/hanser-ui/commit/415a62ad7c56ed935b599747d18a612608dff93a))
* 奇偶数行背景色 ([c4f046d](https://github.com/ZCreturn0/hanser-ui/commit/c4f046db1ab5a9b007cad28ce42c150c6fe3b8a2))
* 气泡样式 ([3a4b0a1](https://github.com/ZCreturn0/hanser-ui/commit/3a4b0a168de387d887f6ea682ae51782d44cc63a))
* 签到日历背景色 ([66a9e84](https://github.com/ZCreturn0/hanser-ui/commit/66a9e8488ea44fd3e8de7da0e1af7ebfc4cdbc1f))
* 倾向颜色 ([76883ac](https://github.com/ZCreturn0/hanser-ui/commit/76883ac49c796475248473ab65bd5378a5eca3ff))
* 日历今日颜色 ([fe217de](https://github.com/ZCreturn0/hanser-ui/commit/fe217deb0c15eb4bca5145d3fbccb58b159b454c))
* 生日主题 ([779d97c](https://github.com/ZCreturn0/hanser-ui/commit/779d97cf4a192a1ff71657b32515294e0b7b40d3))
* 生日主题调整 ([61465f1](https://github.com/ZCreturn0/hanser-ui/commit/61465f1bb80a005c4b5889e9432022dfcba69a54))
* 输入框字数限制 ([6cd7ebf](https://github.com/ZCreturn0/hanser-ui/commit/6cd7ebf546d057797e9dc9dfedec41251b12c339))
* 提示及引用色 ([31c627d](https://github.com/ZCreturn0/hanser-ui/commit/31c627d20ce792ac40f6e98c51bb1c259d484d15))
* 投影色 ([d476ed0](https://github.com/ZCreturn0/hanser-ui/commit/d476ed0dd37625efd23aefe1a0acbfc27e3442f1))
* 投影颜色 ([4752244](https://github.com/ZCreturn0/hanser-ui/commit/475224417564e0e26dc841dc73690a4a1db1773f))
* 危险颜色 ([c866436](https://github.com/ZCreturn0/hanser-ui/commit/c86643611229b1c583f5692c3009a4edb63089cd))
* 未读消息提示背景色 ([39f885f](https://github.com/ZCreturn0/hanser-ui/commit/39f885f7f297cf26fafb36fd4318d2dcf2ef6c88))
* 相应输入框事件 ([a70a290](https://github.com/ZCreturn0/hanser-ui/commit/a70a290d06f85bbcc85d225410beaddf0ddfa959))
* 新年样式 ([519429e](https://github.com/ZCreturn0/hanser-ui/commit/519429e59c87d49df462c7b83897bb074594f98d))
* 新年主题 ([85fba76](https://github.com/ZCreturn0/hanser-ui/commit/85fba769361ee414ad95ae39b5a8f69c4d7e0907))
* 新年主题 ([1f9b08a](https://github.com/ZCreturn0/hanser-ui/commit/1f9b08af09093eb2d5fcfe665a8448a117d86eff))
* 新年主题 ([3cf2631](https://github.com/ZCreturn0/hanser-ui/commit/3cf263198fb7388f611efbe06568d00e0972c07c))
* 新年主题 ([37c83ff](https://github.com/ZCreturn0/hanser-ui/commit/37c83ff7fd2bdabf68b8ba99d667930909755e10))
* 新增2024主题色 ([4288a91](https://github.com/ZCreturn0/hanser-ui/commit/4288a91f83309f4a38d478ecc7653639ed53691c))
* 修改链接颜色 ([e6376ce](https://github.com/ZCreturn0/hanser-ui/commit/e6376ce5531db0b8773aee5eabaa77591037f32c))
* 修改message的z-index ([761375c](https://github.com/ZCreturn0/hanser-ui/commit/761375ccf9b1f9365aaf6b9e904d06cdc3068365))
* 选中菜单背景色 ([4674297](https://github.com/ZCreturn0/hanser-ui/commit/46742972d5ccdc1680cb5532444767805648594a))
* 选中菜单背景色 ([b6092dd](https://github.com/ZCreturn0/hanser-ui/commit/b6092dd2c3fcd3f4baa14022580dba77b4a30b94))
* 颜色调整 ([2aed139](https://github.com/ZCreturn0/hanser-ui/commit/2aed139be22e9a3bc79c7cce319ab69c2b430422))
* 颜色调整 ([31ea989](https://github.com/ZCreturn0/hanser-ui/commit/31ea9892c27424dd4b0b2c6ce4b8e3d8c0aeafa0))
* 颜色修改 ([c3c1758](https://github.com/ZCreturn0/hanser-ui/commit/c3c17585eda6d8602cf561c2c2f0bf036bd757c7))
* 样式调整 ([385961e](https://github.com/ZCreturn0/hanser-ui/commit/385961e3c47938efbd947c4306ab23a795a65821))
* 样式调整 ([d6737fd](https://github.com/ZCreturn0/hanser-ui/commit/d6737fda1890509e9617d449575ea9cd4b0dce33))
* 阴影色 ([9362bee](https://github.com/ZCreturn0/hanser-ui/commit/9362bee044531f20a93f7cc3e159b1124883c0b3))
* 增加侧栏菜单字体色 ([c96ad92](https://github.com/ZCreturn0/hanser-ui/commit/c96ad92cc9a3b15b3820d508a7e16c912485d7f7))
* 增加平台色 ([6368b1a](https://github.com/ZCreturn0/hanser-ui/commit/6368b1a1bd1344e6a77e9ee0c197741c0f535188))
* 增加色值 ([b2297f0](https://github.com/ZCreturn0/hanser-ui/commit/b2297f0600f2b529f0d071bca50c98d6e4a91510))
* 增加投影色 ([188af23](https://github.com/ZCreturn0/hanser-ui/commit/188af235918c65300281225962a0f0eaad8a9a12))
* 增加disabled属性 ([8469083](https://github.com/ZCreturn0/hanser-ui/commit/8469083e97106aecfdca956328cd1e9f21a12094))
* 站点主题色 ([3cae401](https://github.com/ZCreturn0/hanser-ui/commit/3cae401fe9a1cdb48a86e74a4ad13b42f8b80bb9))
* 直播颜色 ([bc1b496](https://github.com/ZCreturn0/hanser-ui/commit/bc1b496d432495a7632be80da3efa021418fe144))
* 直播状态背景色 ([b2639ba](https://github.com/ZCreturn0/hanser-ui/commit/b2639ba8776b000d40797b384d59acad10b16ca7))
* 置顶角标背景色 ([16b072a](https://github.com/ZCreturn0/hanser-ui/commit/16b072a12df149d30dff6eeb1a11b2cc7405317a))
* 主题 ([e339ad3](https://github.com/ZCreturn0/hanser-ui/commit/e339ad358b613000101f9b0aadcfc9bfbc2ae727))
* 主题 ([bdfef8e](https://github.com/ZCreturn0/hanser-ui/commit/bdfef8eeff6fef7712f5be1f85ad57fff38cc5f8))
* 主题配色 ([a5fa887](https://github.com/ZCreturn0/hanser-ui/commit/a5fa887f220fdb343aa8af669232a4029b86b104))
* 主题颜色 ([487ed95](https://github.com/ZCreturn0/hanser-ui/commit/487ed95809dcbd15ebd9aeb3e440642d18019350))
* 字数限制字体颜色 ([09d6c18](https://github.com/ZCreturn0/hanser-ui/commit/09d6c1852d8fb326c7aa6a48e1c60df48804e22f))
* 字数限制字体颜色 ([afe4ff3](https://github.com/ZCreturn0/hanser-ui/commit/afe4ff319854c74e96c39185b4c418970450229e))
* 自动脚本 ([fd20125](https://github.com/ZCreturn0/hanser-ui/commit/fd201259adeff6571bfedfeb734b15d5814980dd))
* badge颜色 ([1b5d43e](https://github.com/ZCreturn0/hanser-ui/commit/1b5d43e0e06239bcc6be52b5f8b03082d7540af2))
* blur事件 ([211703a](https://github.com/ZCreturn0/hanser-ui/commit/211703a06834ceeca7522f454df3372101ae2b5e))
* button增加plain样式 ([bd89a87](https://github.com/ZCreturn0/hanser-ui/commit/bd89a87487a3750aad0ff59f331cee8ffd77542b))
* button增加round属性 ([e951e2a](https://github.com/ZCreturn0/hanser-ui/commit/e951e2a51e2c7123c5ac44be132dcf0877f04481))
* color ([fb7fdf2](https://github.com/ZCreturn0/hanser-ui/commit/fb7fdf2731850a39b0e4815998353760e4d95dd5))
* color ([30f7d4a](https://github.com/ZCreturn0/hanser-ui/commit/30f7d4a8738b64ba2d3f8f8128e8dcb4295fad68))
* dialog背景色 ([7935374](https://github.com/ZCreturn0/hanser-ui/commit/79353740efb825645a93a40f96ba054157d0026e))
* divider ([7eafb57](https://github.com/ZCreturn0/hanser-ui/commit/7eafb57ef9195c00a41fbefd8c0cb85de6ac196a))
* fix ([10eeec9](https://github.com/ZCreturn0/hanser-ui/commit/10eeec9d34c05d2e8903b96fe5fa964c637b03db))
* input增加disabled状态 ([c375182](https://github.com/ZCreturn0/hanser-ui/commit/c375182e9b30481432b7b18b4331cb6a201d3f21))
* keyword ([cb32adb](https://github.com/ZCreturn0/hanser-ui/commit/cb32adb5befd1bc958be0dbe58bb893b3eb58ab9))
* modal ([382e21a](https://github.com/ZCreturn0/hanser-ui/commit/382e21abe5a780502ce24bf2532bff97020c9b5b))
* publish ([2eaafa4](https://github.com/ZCreturn0/hanser-ui/commit/2eaafa44b6cbe541bff4ca9056df31c2605db32d))
* rollback ([9e36890](https://github.com/ZCreturn0/hanser-ui/commit/9e36890ba7831c571cae36a8c5b073329a8610c9))
* spoiler ([0ced13b](https://github.com/ZCreturn0/hanser-ui/commit/0ced13bad4bbac7ca6457d05a66033d78292f63c))
* style ([66ffccb](https://github.com/ZCreturn0/hanser-ui/commit/66ffccbbcde282f55ed71e4a80836ed8988644cf))
* update ([af0c1a7](https://github.com/ZCreturn0/hanser-ui/commit/af0c1a76119826ac1f60fabe45854273683c699d))
* update ([2c7560c](https://github.com/ZCreturn0/hanser-ui/commit/2c7560cf4aa827ca3df059e6f85ec2e5e8e88c20))
* update ([98c46be](https://github.com/ZCreturn0/hanser-ui/commit/98c46bebcf341b5cf2415febc0c73d1da909faaf))
* update ([5e53184](https://github.com/ZCreturn0/hanser-ui/commit/5e531844427aa2a7f4a16b11ae6b213f23c9841e))
* update ([2acede6](https://github.com/ZCreturn0/hanser-ui/commit/2acede600c7c7a2ef11963cdfde304a166d1e8d7))
* v1.1.48 ([9a2f17e](https://github.com/ZCreturn0/hanser-ui/commit/9a2f17e7b86a3c1cee0eff189a628780cd8024e7))
* version ([0a5c0e2](https://github.com/ZCreturn0/hanser-ui/commit/0a5c0e2dfa03854337fe53e9fac9cc922ce8bd06))
* version ([762c019](https://github.com/ZCreturn0/hanser-ui/commit/762c01907629fc095d004f286dec142b22e1ebf2))
* version ([c3aaf43](https://github.com/ZCreturn0/hanser-ui/commit/c3aaf436eb51c0ada4dc50944e606ffd418a5fe1))


### Bug Fixes

* 修复报错 ([afdcaa7](https://github.com/ZCreturn0/hanser-ui/commit/afdcaa7fde441ddfe4ab6985d476eee8ec83b0cc))
* 修复文本超出message范围 ([8176681](https://github.com/ZCreturn0/hanser-ui/commit/8176681b829ee43a0b685b9a5f5f7bd9ed8f9984))
* 修复message移动端样式 ([299c65a](https://github.com/ZCreturn0/hanser-ui/commit/299c65a38b9f96374277a4ce3f60c5d92e5f982d))

## 1.1.0 (2021-11-01)


### Features

* alert ([5c933d9](https://github.com/ZCreturn0/hanser-ui/commit/5c933d9e43eb3f994d608db199dc71ef1b99df34))
* alert-instance ([eda7e1d](https://github.com/ZCreturn0/hanser-ui/commit/eda7e1de40e0b837b41e485d08a9a0de81615864))
* color ([a21b7e3](https://github.com/ZCreturn0/hanser-ui/commit/a21b7e367d344b327de8fd976f499da7134355e6))
* css库 ([6bc1e60](https://github.com/ZCreturn0/hanser-ui/commit/6bc1e606c3507a03a365afdcf8a0695f1ab89088))
* init ([5b89179](https://github.com/ZCreturn0/hanser-ui/commit/5b891797d06bb75d3b579f8d1a21a7863e31800a))
* input基础样式 ([04a60ee](https://github.com/ZCreturn0/hanser-ui/commit/04a60ee4b6a879604f46b764275d22cdae577a7d))
* message动画 ([4ea40cb](https://github.com/ZCreturn0/hanser-ui/commit/4ea40cb0d50ffa78b3c53f6eb07ccf88eeb5200b))
* message基础样式 ([b1217df](https://github.com/ZCreturn0/hanser-ui/commit/b1217df867c68c7fa4e009284c4c1aeee2d056c2))
* message增加closeAll方法 ([5fd73b3](https://github.com/ZCreturn0/hanser-ui/commit/5fd73b3bdc80659be4cd0385ffe95d8579a916b5))
* message消失动画 ([0c12292](https://github.com/ZCreturn0/hanser-ui/commit/0c12292817e0f3e87573c0e425b66a9edd956c08))
* message配置 ([e22754e](https://github.com/ZCreturn0/hanser-ui/commit/e22754e3e0da71e2d693297089eef0172720dbd6))
* message销毁 ([e039889](https://github.com/ZCreturn0/hanser-ui/commit/e039889d1a076bb08729b3e1e98002b1e6a89dc8))
* modal ([c0b0976](https://github.com/ZCreturn0/hanser-ui/commit/c0b09766ae29a3d35beb6716367ebd87f95d0e92))
* modal样式 ([d19818a](https://github.com/ZCreturn0/hanser-ui/commit/d19818a8d0cfa59cc5c84a4e327a709ccc3e1ef2))
* placeholder ([9a7270a](https://github.com/ZCreturn0/hanser-ui/commit/9a7270af37dea77358842455ed23ba65c433ba97))
* placeholder颜色 ([ca2fbaa](https://github.com/ZCreturn0/hanser-ui/commit/ca2fbaa88967d8e1de491ce26b377c6e681d61a1))
* radio border ([eb163bf](https://github.com/ZCreturn0/hanser-ui/commit/eb163bf8aea8db9b58663b6ea42f2b72a50be52e))
* radio选中禁用样式 ([ea5ab43](https://github.com/ZCreturn0/hanser-ui/commit/ea5ab43c21ae2ec93ab397f178a7491fa892fe5e))
* slot ([35c0cc9](https://github.com/ZCreturn0/hanser-ui/commit/35c0cc9ca266697da69c5f0f91039a32d6e76415))
* test ([75b7757](https://github.com/ZCreturn0/hanser-ui/commit/75b77579e0177853cfb97ffaea572a84c94b8fc0))
* UI测试 ([bbef1d3](https://github.com/ZCreturn0/hanser-ui/commit/bbef1d3dd46eaa37f32c33234e0ef6d013544108))
* 主题 ([67d1516](https://github.com/ZCreturn0/hanser-ui/commit/67d151626b05829821e4620488e6d5f87cfa3b7e))
* 主题色 ([9f1affc](https://github.com/ZCreturn0/hanser-ui/commit/9f1affc01513274f4e0b0e95144f538503c3e42f))
* 主题色 ([6b3fdba](https://github.com/ZCreturn0/hanser-ui/commit/6b3fdbabdb77cd40c1514996389b30e27dfcdb75))
* 主题色（待定） ([81336bf](https://github.com/ZCreturn0/hanser-ui/commit/81336bfc69f6b3b37f7695c651512e532ce1a4dd))
* 主题色展示 ([c89a824](https://github.com/ZCreturn0/hanser-ui/commit/c89a8246ae5b91015535351299a15c73850fc2f9))
* 主题色改为全局引用 ([ecc142f](https://github.com/ZCreturn0/hanser-ui/commit/ecc142f1e3d8e2e1223462c16099400d4ef7e92a))
* 主题颜色 ([0f04c58](https://github.com/ZCreturn0/hanser-ui/commit/0f04c58cffa006093b9c4e563113ff798bc732ed))
* 代码调整 ([35621d8](https://github.com/ZCreturn0/hanser-ui/commit/35621d829c8074041668b9f9a243e55b44bf814a))
* 优化message计数的实现 ([d565c01](https://github.com/ZCreturn0/hanser-ui/commit/d565c01c94803b83a187bf8a1217392d74039bd1))
* 优化slot ([a4420da](https://github.com/ZCreturn0/hanser-ui/commit/a4420da0dece538cda9a2d1ba6cc01455320dcbb))
* 传参 ([19e4dcf](https://github.com/ZCreturn0/hanser-ui/commit/19e4dcfef01de9b608be85d28fa483d88bfdc6d5))
* 修改主题色 ([4508f75](https://github.com/ZCreturn0/hanser-ui/commit/4508f75f95954e9056e4a3d9951483ebb96fbc4c))
* 修改颜色 ([273661b](https://github.com/ZCreturn0/hanser-ui/commit/273661b5e2404b5d1474e2da43a38f5e1d5fa8c2))
* 关闭全部message ([32b641a](https://github.com/ZCreturn0/hanser-ui/commit/32b641a129bd0a517e0d5cc4852e7bca704af93a))
* 关闭所有message ([613b44a](https://github.com/ZCreturn0/hanser-ui/commit/613b44a691c3680627f39934e707ac3f74056ffd))
* 删除主题css ([9f4f6b6](https://github.com/ZCreturn0/hanser-ui/commit/9f4f6b6f9a11bfa3940ab9291b0959195d7a3783))
* 删除冲突代码 ([3a4186b](https://github.com/ZCreturn0/hanser-ui/commit/3a4186b653fad62013cd6c9faaf195f9ff99763e))
* 删除多余引用 ([f40e414](https://github.com/ZCreturn0/hanser-ui/commit/f40e41422b691e37401beab53038e9886d7a0326))
* 删除无用代码，对外暴露change事件 ([933a173](https://github.com/ZCreturn0/hanser-ui/commit/933a173533fdc1afb3b787fe914f54cb400f975c))
* 删除无用传参 ([1504d93](https://github.com/ZCreturn0/hanser-ui/commit/1504d93df42c6e6fe880a59e6ee4bdf9060c282a))
* 单选按钮 ([84cb785](https://github.com/ZCreturn0/hanser-ui/commit/84cb7858406f379543633e98b0976727aa7267f2))
* 单选样式 ([c78afe1](https://github.com/ZCreturn0/hanser-ui/commit/c78afe1fd58b519fc4a91eec82043b5a6fc3f0cc))
* 单选框样式 ([291fb24](https://github.com/ZCreturn0/hanser-ui/commit/291fb245d7465efacb948eac8b0f3d3b7161dc92))
* 单选框样式及选中逻辑 ([e38cf03](https://github.com/ZCreturn0/hanser-ui/commit/e38cf036cd7e32dc9479d310069033caf091a499))
* 去除按钮边框 ([cd30b0e](https://github.com/ZCreturn0/hanser-ui/commit/cd30b0e821a2272e6b237147a1b939eb0cd36f9f))
* 双向绑定选中数据 ([5ae1e83](https://github.com/ZCreturn0/hanser-ui/commit/5ae1e831a0418bb0e0b8f0210352c2018c70b45b))
* 回退 ([c12f053](https://github.com/ZCreturn0/hanser-ui/commit/c12f053be599acf3cdfe6daf4463a176c607e624))
* 增加ICON辅助色 ([1bc1711](https://github.com/ZCreturn0/hanser-ui/commit/1bc1711531e207532bd04ef62fa3734b7562913a))
* 增加tag背景色 ([4095a48](https://github.com/ZCreturn0/hanser-ui/commit/4095a481e2de73fdf544ce3247d9ed40c371ffcf))
* 增加边框色 ([b6e0d4c](https://github.com/ZCreturn0/hanser-ui/commit/b6e0d4c279e0d3d58570c3389cb22c4fe868d8a6))
* 处理radio禁用选中样式 ([0748210](https://github.com/ZCreturn0/hanser-ui/commit/07482102bada8fae8cbd8b3a8e71d70ee1bcfd69))
* 完善事件触发机制 ([d283bd3](https://github.com/ZCreturn0/hanser-ui/commit/d283bd39548378addeca153072d9bb1519c270ea))
* 完成规范 ([1e9559e](https://github.com/ZCreturn0/hanser-ui/commit/1e9559e53b69f3cc058e19c6abb75fad3f379e2d))
* 实现$messageCloseAll方法 ([aa8dd4d](https://github.com/ZCreturn0/hanser-ui/commit/aa8dd4d1aa88e6aee848fac335c793f2200f81d3))
* 实现v-model ([c04d6c1](https://github.com/ZCreturn0/hanser-ui/commit/c04d6c1bbd0daa38208b6ca7eae0a8f1079207c6))
* 展示页字体色 ([2189b6e](https://github.com/ZCreturn0/hanser-ui/commit/2189b6e13e833ce975fa0a41f773ffe9efb13675))
* 引入公共css库 ([3e5b239](https://github.com/ZCreturn0/hanser-ui/commit/3e5b239b3610d3368009ee7d39a7d1035e87557a))
* 弹窗 ([00759bf](https://github.com/ZCreturn0/hanser-ui/commit/00759bfcd2fd96a5fbf109d2b3e95032e2628bcf))
* 抛出事件 ([d4c18f6](https://github.com/ZCreturn0/hanser-ui/commit/d4c18f62053b790d2a9e663acca0d07d59987e5d))
* 按钮尺寸 ([0c0e8a2](https://github.com/ZCreturn0/hanser-ui/commit/0c0e8a289a0e935290f80c25a336ac6aaa319a58))
* 按钮样式 ([17dfb72](https://github.com/ZCreturn0/hanser-ui/commit/17dfb72f8f99cd14eb99fb1c9ff8720d84ba567f))
* 按钮点击事件 ([53b6024](https://github.com/ZCreturn0/hanser-ui/commit/53b6024e48d9b6dcb49b8116cad90d25164a56ee))
* 接收传参 ([2a07522](https://github.com/ZCreturn0/hanser-ui/commit/2a075220ad1222f8ada9b025a8772fc617c955e8))
* 数据绑定 ([3c2c3da](https://github.com/ZCreturn0/hanser-ui/commit/3c2c3da321d122c8360c17fa4eca180e33f8cc32))
* 新增主题色 ([da05265](https://github.com/ZCreturn0/hanser-ui/commit/da052654ea52a12cf82fb99605e69ee849f9e4da))
* 新增背景白 ([96b700c](https://github.com/ZCreturn0/hanser-ui/commit/96b700c65118aca5946f5f05db9a73c232edc7be))
* 样式 ([154c3aa](https://github.com/ZCreturn0/hanser-ui/commit/154c3aa73578e9c140c429d84d070cf42946c9ad))
* 样式优化 ([eeeff4e](https://github.com/ZCreturn0/hanser-ui/commit/eeeff4e7c3a5468afce8e565719ac977656a9bd5))
* 样式调整 ([fe65543](https://github.com/ZCreturn0/hanser-ui/commit/fe655435da933453d989e1de0cc25332ba23c1c4))
* 测试modal ([42b457a](https://github.com/ZCreturn0/hanser-ui/commit/42b457ad3129b7f81bc953e0f93ae7c496d35427))
* 消失动画 ([458c2e9](https://github.com/ZCreturn0/hanser-ui/commit/458c2e9d68421548ff4c92ab33d75a1553749059))
* 添加文本 ([7c047fa](https://github.com/ZCreturn0/hanser-ui/commit/7c047fa193cec20fa9f5557667772dea6c113d24))
* 激活色 ([7634582](https://github.com/ZCreturn0/hanser-ui/commit/7634582098ce78c3805c6b6f07cbccdc41b0e174))
* 生成组件脚本 ([a433667](https://github.com/ZCreturn0/hanser-ui/commit/a4336670c2f62c809ec2dbdd7145543e040addcd))
* 禁用radio样式 ([285a5b7](https://github.com/ZCreturn0/hanser-ui/commit/285a5b72fc9d340bd73c4992d938800647c08177))
* 绑定尺寸类 ([3b9e855](https://github.com/ZCreturn0/hanser-ui/commit/3b9e8550624922064aa39b50167f92334c3abe86))
* 统计message个数 ([74a5c1a](https://github.com/ZCreturn0/hanser-ui/commit/74a5c1a1c6188eb2faef761ff67683223ac5d20a))
* 统计message个数 ([961061d](https://github.com/ZCreturn0/hanser-ui/commit/961061d2beac04075fbc5097393c19a03439705b))
* 背景色 ([9ecd144](https://github.com/ZCreturn0/hanser-ui/commit/9ecd14428cc88696760b7145c8803e1639d1a637))
* 规范 ([3670875](https://github.com/ZCreturn0/hanser-ui/commit/36708757453dcf5f6693302daee7f0350a8f4026))
* 调整modal逻辑 ([6d47518](https://github.com/ZCreturn0/hanser-ui/commit/6d47518d4cb39ebc68dcb7ff9a4535d4ccd28dfa))
* 调整颜色 ([f04b018](https://github.com/ZCreturn0/hanser-ui/commit/f04b018c00eb6f0a3b6b09bdd98dfb470c922f6e))
* 输入框 ([bd836a0](https://github.com/ZCreturn0/hanser-ui/commit/bd836a071205051ebe4fa4d4318a433863966971))
* 输入框提供图标插入功能 ([255eba4](https://github.com/ZCreturn0/hanser-ui/commit/255eba4c4b12c06b1fb159f7f9910ad4c46d32b5))
* 输入框相关颜色 ([c047e72](https://github.com/ZCreturn0/hanser-ui/commit/c047e72995cd2839a31004548743d3d25d96f744))
* 输入框调整 ([978edb9](https://github.com/ZCreturn0/hanser-ui/commit/978edb9b30f68ce4e5cc5972cef3552e1d3af989))
* 配置 ([6c90e94](https://github.com/ZCreturn0/hanser-ui/commit/6c90e940e9dab15579ac624a8aa95845f4b3fc5d))
* 采用mixin减少重复代码 ([243a27a](https://github.com/ZCreturn0/hanser-ui/commit/243a27a8722e113bf45508c143fea37795c321f4))
* 颜色 ([513a274](https://github.com/ZCreturn0/hanser-ui/commit/513a27499103cfc81ddeea9b0e4731b1ae442b90))
* 颜色 ([071e4d1](https://github.com/ZCreturn0/hanser-ui/commit/071e4d1bed770f5ea0126a28cdcddc1522205359))
* 颜色更改 ([92a2bec](https://github.com/ZCreturn0/hanser-ui/commit/92a2becbb0e2bf684521063c4cc56162240b5694))
* 颜色说明 ([f63d12b](https://github.com/ZCreturn0/hanser-ui/commit/f63d12b41a70a34bd11f707d5d80e4b2aca02855))


### Bug Fixes

* message数量统计 ([d875881](https://github.com/ZCreturn0/hanser-ui/commit/d87588195fd8cb8a2ac4ac8cfd92ce4d93556da3))
* 修复alertOptions未定义 ([3534908](https://github.com/ZCreturn0/hanser-ui/commit/3534908d053c8551b4c8c61a3a7e8a8eddaf9222))
* 修复message字符串传参样式无效 ([7878301](https://github.com/ZCreturn0/hanser-ui/commit/787830128b2d397573521f6f6a8bd848b7dca623))
* 修复可能的报错 ([ac9d0c2](https://github.com/ZCreturn0/hanser-ui/commit/ac9d0c2e0b9f639eafa17face1e44c87ad5431f0))
* 修复报错 ([7d50529](https://github.com/ZCreturn0/hanser-ui/commit/7d505298701bfb7520a987fc7ff886d3cea9be83))
* 修复报错 ([684896c](https://github.com/ZCreturn0/hanser-ui/commit/684896c2523eeb51f6cddcdf073e507f108ffb5f))
* 修复报错 ([dc6a73f](https://github.com/ZCreturn0/hanser-ui/commit/dc6a73f998815f9b43b2bd68eeeda97784a77d2d))
* 修复拼写错误 ([8df2606](https://github.com/ZCreturn0/hanser-ui/commit/8df26063d85441fab2e6bcfb96e1f0210fe8654f))
* 修复类型错误 ([3385f4d](https://github.com/ZCreturn0/hanser-ui/commit/3385f4db3d4701830a652b39c903465b01471e22))
* 修复逻辑错误 ([cd4c983](https://github.com/ZCreturn0/hanser-ui/commit/cd4c983f127dd99c32a66c275e9369daae910967))
* 修复高度计算逻辑 ([823e189](https://github.com/ZCreturn0/hanser-ui/commit/823e189d8ecc752eb82b8360e8f6a72d840c1efa))
