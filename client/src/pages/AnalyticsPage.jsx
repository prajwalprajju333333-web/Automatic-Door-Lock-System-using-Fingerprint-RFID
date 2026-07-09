import { useEffect, useState } from 'react';
import axios from 'axios';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get('/api/analytics');
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading analytics...</div>;
  if (!data) return <div className="p-8 text-center">No data available</div>;

  const monthlyChartData = {
    labels: data.monthlyData.map((d) => d._id),
    datasets: [{ label: 'Monthly Entries', data: data.monthlyData.map((d) => d.count), borderColor: '#c19a6b', backgroundColor: 'rgba(193, 154, 107, 0.1)', tension: 0.4 }]
  };

  const peakHoursData = {
    labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
    datasets: [
      {
        label: 'Peak Hours',
        data: Array.from({ length: 24 }, (_, i) => data.peakHours.find((h) => h._id === i)?.count || 0),
        backgroundColor: '#a0522d',
        borderColor: '#c19a6b'
      }
    ]
  };

  const methodUsageData = {
    labels: data.methodUsage.map((m) => m._id),
    datasets: [
      {
        data: data.methodUsage.map((m) => m.count),
        backgroundColor: ['#c19a6b', '#a0522d', '#8b4513'],
        borderColor: '#fff'
      }
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Access Analytics Dashboard</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[20px] bg-white p-4 shadow-lg">
          <p className="text-sm text-slate-500">Total Entries</p>
          <p className="mt-2 text-3xl font-semibold">{data.monthlyData.reduce((a, b) => a + b.count, 0)}</p>
        </div>
        <div className="rounded-[20px] bg-white p-4 shadow-lg">
          <p className="text-sm text-slate-500">Failed Attempts</p>
          <p className="mt-2 text-3xl font-semibold text-red-600">{data.failedAttempts}</p>
        </div>
        <div className="rounded-[20px] bg-white p-4 shadow-lg">
          <p className="text-sm text-slate-500">Most Active User</p>
          <p className="mt-2 text-xl font-semibold">{data.topUsers[0]?._id || 'N/A'}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Monthly Entries</h3>
          <Line data={monthlyChartData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Peak Hours</h3>
          <Bar data={peakHoursData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Authentication Methods</h3>
          <Pie data={methodUsageData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Top Users</h3>
          <div className="space-y-2">
            {data.topUsers.map((user) => (
              <div key={user._id} className="flex justify-between border-b border-slate-200 py-2">
                <span className="font-medium">{user._id}</span>
                <span className="text-[#c19a6b]">{user.count} entries</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
