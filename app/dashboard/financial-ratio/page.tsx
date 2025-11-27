import Card from '@/components/Card';

const ratios = [
  { title: 'Daily OPD Income', value: '₹3.2L', change: '+8%', badge: 'bg-green-50 text-green-700' },
  { title: 'Monthly Income', value: '₹42.7L', change: '+5%', badge: 'bg-[#0C5B5D]/10 text-[#0C5B5D]' },
  { title: 'Profit / Loss', value: '+₹12.3L', change: 'vs last month', badge: 'bg-[#1998A8]/10 text-[#1998A8]' }
];

export default function FinancialRatioPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Financial Ratio & Reports</h1>
        <p className="text-gray-600 mt-1">Cardiology department revenue at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ratios.map((ratio) => (
          <Card key={ratio.title} className="space-y-2">
            <p className="text-sm text-gray-500">{ratio.title}</p>
            <p className="text-3xl font-bold text-gray-900">{ratio.value}</p>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full inline-flex w-fit ${ratio.badge}`}>
              {ratio.change}
            </span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <p className="text-lg font-semibold text-gray-800">Staff Payment Overview</p>
          <div className="space-y-3">
            {[
              { label: 'Consultants', value: 70 },
              { label: 'Nursing & Technicians', value: 55 },
              { label: 'Support Staff', value: 40 }
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-[#0C5B5D]"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-lg font-semibold text-gray-800">Daily Snapshot</p>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0C5B5D]/10 text-[#0C5B5D]">
              <span>OPD Billing cleared</span>
              <span className="font-semibold">92%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#1998A8]/10 text-[#1998A8]">
              <span>Insurance claims queued</span>
              <span className="font-semibold">14 cases</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-gray-100">
              <span>Profit / Loss overview</span>
              <span className="font-semibold text-gray-800">+₹1.2L today</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

