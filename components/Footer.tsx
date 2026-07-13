export default function Footer() {
  return (
    <footer className="bg-[#292019] text-white py-12 mt-20">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl font-bold tracking-widest mb-4">香源 For Scent</h2>
        <p className="text-gray-400 mb-8">让气味成为连接世界的新语言</p>

        <div className="flex justify-center gap-8 mb-8 text-sm text-gray-500">
          <span>关于我们</span>
          <span>商业合作</span>
          <span>隐私政策</span>
          <span>联系团队</span>
        </div>

        <div className="text-xs text-gray-600">
          © 2024 香源 For Scent. All rights reserved.
        </div>
      </div>
    </footer>
  );
}