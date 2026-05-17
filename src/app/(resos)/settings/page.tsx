export default function SettingsPage() {
  return (
    <div className="p-10 text-white">
      <h1 className="text-5xl font-bold text-yellow-400">
        Settings
      </h1>

      <div className="mt-10 space-y-5">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          Company Preferences
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          Branding Settings
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          Notification Settings
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          User Management
        </div>
      </div>
    </div>
  );
}