import UserSidebar from "@/components/UserSidebar";

const UserLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row overflow-x-hidden">
      
      {/* Background Glows */}
      <div className="glow-mesh">
        <div className="glow-orb-1"></div>
        <div className="glow-orb-2"></div>
      </div>

      {/* Sidebar */}
      <aside className="w-full md:w-64 lg:w-72 md:min-h-screen border-b md:border-b-0 md:border-r border-slate-800/80 bg-slate-950/80 backdrop-blur-xl z-20 flex-shrink-0">
        <UserSidebar />
      </aside>

      {/* Main Dashboard View */}
      <main className="flex-1 relative z-10 p-4 sm:p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
};

export default UserLayout;