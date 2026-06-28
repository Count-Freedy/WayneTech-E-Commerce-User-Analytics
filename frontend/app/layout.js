import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Analytics Dashboard',
  description: 'User Analytics Power BI Style Dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="flex h-screen bg-[#050505] text-[#e5e5e5] font-mono antialiased overflow-hidden">
        
        <aside className="w-64 bg-[#0a0a0a] text-white flex flex-col border-r border-[#2d2d2d] z-10 shadow-2xl">
          <div className="p-6 border-b border-[#2d2d2d] flex items-center gap-3">
            <svg viewBox="0 0 24 24" fill="#f2c811" className="h-6 w-6">
              <path d="M12 2L8 6H4L2 12l2 6h4l4 4 4-4h4l2-6-2-6h-4L12 2zm0 18l-3-3H6l-1-4.5L6 8h3l3-3 3 3h3l1 4.5L18 17h-3l-3 3z" />
            </svg>
            <div>
              <h1 className="text-lg font-bold tracking-widest uppercase">WayneTech</h1>
              <p className="text-[10px] text-[#f2c811] tracking-widest uppercase">Analytics Protocol</p>
            </div>
          </div>
          
          <nav className="flex-1 py-6">
            <p className="px-6 text-xs text-[#555] font-bold uppercase tracking-widest mb-4">Core Modules</p>
            <ul className="space-y-1 text-sm font-medium tracking-wide">
              <li>
                <Link href="/" className="block px-6 py-3 hover:bg-[#141414] border-l-4 border-transparent hover:border-[#f2c811] transition-colors text-[#a3a3a3] hover:text-white">
                  Session Logs
                </Link>
              </li>
              <li>
                <Link href="/heatmap" className="block px-6 py-3 hover:bg-[#141414] border-l-4 border-transparent hover:border-[#f2c811] transition-colors text-[#a3a3a3] hover:text-white">
                  Tactical Heatmap
                </Link>
              </li>
            </ul>
          </nav>
          
          <div className="p-6 border-t border-[#2d2d2d] bg-[#050505]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs text-[#555] uppercase tracking-wider">System Online</span>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col h-full overflow-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] opacity-50 pointer-events-none"></div>
          
          <header className="h-16 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-[#2d2d2d] flex items-center justify-between px-8 shadow-sm z-10 sticky top-0">
            <h2 className="text-sm font-bold text-[#a3a3a3] uppercase tracking-widest">Dashboard / Active Surveillance</h2>
            <div className="flex gap-4">
              <div className="w-16 h-1 bg-[#f2c811] rounded shadow-[0_0_10px_rgba(242,200,17,0.5)]"></div>
            </div>
          </header>
          
          <div className="p-8 z-10 relative">
            {children}
          </div>
        </main>
        
      </body>
    </html>
  );
}
