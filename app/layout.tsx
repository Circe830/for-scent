import "./globals.css";

export const metadata = {
  title: "香源 For Scent",
  description: "让气味成为连接世界的新语言",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}