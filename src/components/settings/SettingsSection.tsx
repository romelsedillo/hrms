type SettingsSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function SettingsSection({
  title,
  children,
}: SettingsSectionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
