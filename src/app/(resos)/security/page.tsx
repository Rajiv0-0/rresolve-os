export default function SecurityPage() {
  return (
    <div className="p-10 text-white">
      <h1 className="text-5xl font-bold text-red-400">
        Security Center
      </h1>

      <div className="mt-10 grid grid-cols-2 gap-6">
        <div className="bg-zinc-900 p-6 rounded-3xl">
          Admin Access Control
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          Audit Logs
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          Employee Permissions
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          Internal Security Monitoring
        </div>
      </div>
    </div>
  );
}