import Card from '@/components/Card';

const shiftBlocks = [
  { title: 'Morning Shift', staff: 18, focus: 'OPD + Cath Lab', icon: '🌅' },
  { title: 'Day Shift', staff: 12, focus: 'Ward Rounds', icon: '🌤️' },
  { title: 'Night Shift', staff: 9, focus: 'ICU & Emergency', icon: '🌙' }
];

const salaryStatus = [
  { label: 'Paid this month', value: '32', badge: 'bg-green-100 text-green-700' },
  { label: 'Pending approvals', value: '4', badge: 'bg-amber-100 text-amber-700' }
];

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Staff Members</h1>
        <p className="text-gray-600 mt-1">
          Track cardiology unit staffing, shift readiness and salary status.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {shiftBlocks.map((shift) => (
          <Card key={shift.title} className="space-y-2 bg-[#0C5B5D]/5 border border-[#0C5B5D]/10">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{shift.icon}</span>
              <div>
                <p className="text-sm text-[#0C5B5D]/70 uppercase">{shift.title}</p>
                <p className="text-2xl font-semibold text-[#0C5B5D]">{shift.staff} staff on duty</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Focus: {shift.focus}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-gray-800">Salary Tracker</p>
              <p className="text-sm text-gray-500">For nursing, technicians & OPD support.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#1998A8]/10 text-[#1998A8] text-xs font-semibold">
              Monthly cycle
            </span>
          </div>
          <div className="flex gap-4">
            {salaryStatus.map((item) => (
              <div key={item.label} className={`flex-1 rounded-xl p-4 text-center ${item.badge}`}>
                <p className="text-3xl font-bold">{item.value}</p>
                <p className="text-sm font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-gray-800">Shift Notes</p>
              <p className="text-sm text-gray-500">Upcoming staffing priorities.</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="p-3 border border-dashed border-[#0C5B5D]/30 rounded-lg">
              <span className="font-semibold text-[#0C5B5D]">Add 2 ICU nurses</span> for post-op watch tonight.
            </li>
            <li className="p-3 border border-dashed border-[#0C5B5D]/30 rounded-lg">
              <span className="font-semibold text-[#0C5B5D]">Echo technician</span> on standby for 11 AM cardiac camp.
            </li>
            <li className="p-3 border border-dashed border-[#0C5B5D]/30 rounded-lg">
              <span className="font-semibold text-[#0C5B5D]">Physio support</span> required for two CABG discharges.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

