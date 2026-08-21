import Navbar from '@/components/Navbar';

const AccountLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden flex flex-col">
      <div className="glow-mesh">
        <div className="glow-orb-1"></div>
        <div className="glow-orb-2"></div>
      </div>
      <Navbar />
      <div className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {children}
      </div>
    </div>
  );
};

export default AccountLayout;