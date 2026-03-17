## Next.js App Router Course - Starter

This is the starter template for the Next.js App Router Course. It contains the starting code for the dashboard application.

For more information, see the [course curriculum](https://nextjs.org/learn) on the Next.js Website.

## Code style and commit conventions

- Install dependencies, then initialize Git hooks:
  - `npm install`
  - `npm run prepare`
- Lint and format commands:
  - `npm run lint`
  - `npm run lint:fix`
  - `npm run format`
  - `npm run format:check`
- Commit message format is enforced by Husky `commit-msg` hook:
  - `[feat: 调整代码 by whj]`
  - `[fix: 修改bug by Mike]`
  - `[feat: 联调 by Jhon]`
- Code is auto-formatted on commit by Husky `pre-commit` + `lint-staged`:
  - JS/TS files: `eslint --fix` then `prettier --write`
  - JSON/Markdown/CSS/YAML files: `prettier --write`

## Next.js 常见内置 React 组件

> 不是只有几个，但常用且官方内置、你最容易遇到的主要是下面这些。

| 组件名                   | 导入方式                                     | 作用                                       | 适用范围                  | 是否学习过                                                                         |
| ------------------------ | -------------------------------------------- | ------------------------------------------ | ------------------------- | ---------------------------------------------------------------------------------- |
| `Image`                  | `import Image from 'next/image'`             | 自动图片优化（懒加载、尺寸优化、格式优化） | App Router + Pages Router | 是，比例决定形状是否变形数值大小决定默认显示有多大（如果没有 CSS 覆盖）            |
| `Link`                   | `import Link from 'next/link'`               | 客户端路由跳转，避免整页刷新               | App Router + Pages Router | 是，每当<Link>组件出现在浏览器视口中时，Next.js 都会在后台自动预取链接路由的代码。 |
| `Script`                 | `import Script from 'next/script'`           | 更精细地控制第三方脚本加载时机             | App Router + Pages Router | 否                                                                                 |
| `Head`                   | `import Head from 'next/head'`               | 设置页面 `<head>` 内容                     | Pages Router（为主）      | 否                                                                                 |
| `Html`                   | `import { Html } from 'next/document'`       | 自定义文档根节点（`_document`）            | Pages Router 专用         | 否                                                                                 |
| `Head` (`next/document`) | `import { Head } from 'next/document'`       | 自定义文档级 `<head>`（`_document`）       | Pages Router 专用         | 否                                                                                 |
| `Main`                   | `import { Main } from 'next/document'`       | 挂载页面主体内容（`_document`）            | Pages Router 专用         | 否                                                                                 |
| `NextScript`             | `import { NextScript } from 'next/document'` | 注入 Next.js 运行脚本（`_document`）       | Pages Router 专用         | 否                                                                                 |

## Next.js 常用能力（非组件）

| 能力/函数          | 导入方式                                            | 作用                                       | 适用范围                       | 是否学习过 |
| ------------------ | --------------------------------------------------- | ------------------------------------------ | ------------------------------ | ---------- |
| `redirect`         | `import { redirect } from 'next/navigation'`        | 在服务端组件/Server Action 中跳转          | App Router                     | 否         |
| `notFound`         | `import { notFound } from 'next/navigation'`        | 主动触发 404 页面                          | App Router                     | 否         |
| `useRouter`        | `import { useRouter } from 'next/navigation'`       | 客户端编程式导航（push/replace/back）      | App Router（Client Component） | 否         |
| `usePathname`      | `import { usePathname } from 'next/navigation'`     | 获取当前 pathname                          | App Router（Client Component） | 否         |
| `useSearchParams`  | `import { useSearchParams } from 'next/navigation'` | 读取 URL 查询参数                          | App Router（Client Component） | 否         |
| `cookies`          | `import { cookies } from 'next/headers'`            | 在服务端读写 Cookie                        | App Router（Server）           | 否         |
| `headers`          | `import { headers } from 'next/headers'`            | 在服务端读取请求头                         | App Router（Server）           | 否         |
| `NextResponse`     | `import { NextResponse } from 'next/server'`        | 在 Route Handler/Middleware 中构造响应     | App Router                     | 否         |
| `NextRequest`      | `import { NextRequest } from 'next/server'`         | 在 Route Handler/Middleware 中读取请求信息 | App Router                     | 否         |
| `revalidatePath`   | `import { revalidatePath } from 'next/cache'`       | 使某个路径缓存失效并重新生成               | App Router                     | 否         |
| `revalidateTag`    | `import { revalidateTag } from 'next/cache'`        | 按 tag 粒度使缓存失效                      | App Router                     | 否         |
| `unstable_noStore` | `import { unstable_noStore } from 'next/cache'`     | 禁用当前请求的数据缓存                     | App Router                     | 否         |
