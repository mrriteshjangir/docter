import Card from '@/components/Card';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-600 mt-1">
          Update your doctor profile, notification routines and logout preferences.
        </p>
      </div>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-gray-800">Profile</p>
            <p className="text-sm text-gray-500">Visible to staff during referrals.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#0C5B5D]/10 text-xs font-semibold text-[#0C5B5D]">
            Medical Council Verified
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Full Name" value="Dr. Aditi Menon" readOnly />
          <Input label="Speciality" value="Interventional Cardiologist" readOnly />
          <Input label="Email" value="aditi.menon@primehospital.in" readOnly />
          <Input label="OPD Room" value="Cardiology · Suite 3A" readOnly />
        </div>
        <Button className="w-fit" variant="primary">
          Request Edit Access
        </Button>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-gray-800">Notifications</p>
            <p className="text-sm text-gray-500">
              Manage reminders for daily schedules and inpatient escalations.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { title: 'Follow-up SMS summary', desc: 'Daily at 7:00 AM' },
            { title: 'Ward round escalations', desc: 'Immediately when marked urgent' },
            { title: 'OPD Day-change alert', desc: 'Evening before shift swap' }
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between bg-[#0C5B5D]/10 rounded-xl px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-[#0C5B5D]">{item.title}</p>
                <p className="text-xs text-[#0C5B5D]/70">{item.desc}</p>
              </div>
              <button className="w-12 h-6 rounded-full bg-white border border-[#0C5B5D] relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0C5B5D]" />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex items-center justify-between bg-[#0C5B5D]/5 border border-[#0C5B5D]/20">
        <div>
          <p className="text-lg font-semibold text-gray-800">Logout of Doctor Console</p>
          <p className="text-sm text-gray-500">All unsaved notes are auto synced every 30 seconds.</p>
        </div>
        <Button variant="danger">Logout</Button>
      </Card>
    </div>
  );
}

