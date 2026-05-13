import {
  LayoutDashboard,
  Phone,
  FileText,
  MessageSquare,
  Settings,
  CircleHelp,
  History,
  Gift,
  Download,
  X,
} from "lucide-react";

const Sidebar = ({ onFeedbackClick, onClose, isMobile = false }) => {
  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Call Insights", icon: Phone },
    { label: "Knowledge Base", icon: FileText, info: true },
    { label: "Prompts", icon: MessageSquare, info: true },
    { label: "Boxy Controls", icon: Settings, info: true },
  ];

  return (
    <aside className="h-full w-[260px] bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border)] flex flex-col">
      <div className="h-[72px] flex items-center justify-between px-8 border-b border-[var(--color-border)]">
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">
          Hintro
        </h1>

        {isMobile && (
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-[var(--color-sidebar-hover)] transition"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="px-5 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition ${
                item.active
                  ? "bg-[var(--color-sidebar-active-bg)] text-[var(--color-sidebar-active-text)]"
                  : "text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)]"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={17} />
                {item.label}
              </span>

              {item.info && (
                <CircleHelp
                  size={15}
                  className="text-[var(--color-sidebar-text)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[var(--color-border)] px-5 py-6 space-y-3">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] rounded-lg transition">
          <History size={17} />
          Feedback History
        </button>

        <button
          onClick={onFeedbackClick}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] rounded-lg transition"
        >
          <Gift size={17} />
          Feedback
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] rounded-lg transition">
          <Download size={17} />
          Download Desktop App
        </button>

        <div className="bg-[var(--color-surface-soft)] rounded-xl p-4 mt-4">
          <p className="text-sm font-medium text-center mb-3 text-[var(--color-text)]">
            0 of 1000 hours used
          </p>

          <button className="w-full bg-gray-500 text-white rounded-lg py-2 text-sm font-medium">
            Upgrade
          </button>
        </div>

        <p className="text-xs text-[var(--color-muted)] text-center">
          © 2025 Hintro. Made in India 🇮🇳
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;