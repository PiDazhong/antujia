import { ConfigProvider } from 'antd';
import AuthGuard from '../../views/AuthGuard';

// 后台管理页：登录态在客户端 localStorage，强制动态渲染不预生成
export const dynamic = 'force-dynamic';

// 后台不允许被搜索引擎收录（防止后台入口出现在搜索结果里）
export const metadata = {
  title: '管理后台',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function Manage() {
  return (
    <ConfigProvider direction="ltr">
      <AuthGuard />
    </ConfigProvider>
  );
}
