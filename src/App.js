import React, { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Monitor, Zap, AlertTriangle, CheckCircle, Sliders, Package, Clock, Shield, BarChart2 } from 'lucide-react';

// Mock Data Generation Functions
const generateInitialMachineData = () => [
  { id: 'MC-001', name: 'Mesin CNC A', status: 'Running', uptime: 98.2, temperature: 75.2, vibration: 0.5 },
  { id: 'MC-002', name: 'Mesin Press B', status: 'Idle', uptime: 99.5, temperature: 45.1, vibration: 0.2 },
  { id: 'MC-003', name: 'Robot Lengan C', status: 'Running', uptime: 97.8, temperature: 80.5, vibration: 0.7 },
  { id: 'MC-004', name: 'Mesin Assembly D', status: 'Down', uptime: 85.0, temperature: 95.3, vibration: 1.5 },
  { id: 'MC-005', name: 'Mesin Inspeksi E', status: 'Running', uptime: 99.8, temperature: 60.0, vibration: 0.3 },
];

const generateProductionData = () => {
  let data = [];
  for (let i = 10; i >= 0; i--) {
    const time = new Date();
    time.setMinutes(time.getMinutes() - i * 10);
    const formattedTime = time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    data.push({
      time: formattedTime,
      produced: Math.floor(Math.random() * (150 - 100 + 1)) + 100,
      target: 140,
      defects: Math.floor(Math.random() * 5) + 1,
    });
  }
  return data;
};

const generateQualityChecks = () => [
    { id: `QC-${Math.floor(Math.random()*1000)}`, product: 'Komponen A-X1', timestamp: new Date().toLocaleTimeString('id-ID'), status: 'Pass', inspector: 'John Doe', dimension: '5.01mm' },
    { id: `QC-${Math.floor(Math.random()*1000)}`, product: 'Komponen B-Y2', timestamp: new Date().toLocaleTimeString('id-ID'), status: 'Pass', inspector: 'Jane Smith', dimension: '12.34mm' },
    { id: `QC-${Math.floor(Math.random()*1000)}`, product: 'Komponen C-Z3', timestamp: new Date().toLocaleTimeString('id-ID'), status: 'Fail', inspector: 'John Doe', dimension: '7.89mm' },
    { id: `QC-${Math.floor(Math.random()*1000)}`, product: 'Komponen D-W4', timestamp: new Date().toLocaleTimeString('id-ID'), status: 'Pass', inspector: 'Peter Pan', dimension: '9.21mm' },
];

// Reusable Components
const MetricCard = ({ title, value, unit, icon, color }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center space-x-4 transition-transform duration-300 hover:scale-105">
    <div className={`p-3 rounded-full ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-white">
        {value} <span className="text-lg font-normal">{unit}</span>
      </p>
    </div>
  </div>
);

const OeeChart = ({ oee }) => {
  const data = [
    { name: 'OEE', value: oee.oee },
    { name: 'Remaining', value: 100 - oee.oee },
  ];
  const COLORS = ['#4A90E2', '#E0E0E0'];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg h-full flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">Overall Equipment Effectiveness (OEE)</h3>
        <p className="text-4xl font-bold text-blue-500">{oee.oee.toFixed(1)}%</p>
      </div>
      <div className="h-48 w-full">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              startAngle={90}
              endAngle={450}
              paddingAngle={0}
              dataKey="value"
            >
              <Cell key={`cell-0`} fill={COLORS[0]} />
              <Cell key={`cell-1`} fill={COLORS[1]} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Availability</p>
          <p className="font-bold text-gray-700 dark:text-gray-200">{oee.availability.toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Performance</p>
          <p className="font-bold text-gray-700 dark:text-gray-200">{oee.performance.toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Quality</p>
          <p className="font-bold text-gray-700 dark:text-gray-200">{oee.quality.toFixed(1)}%</p>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [machines, setMachines] = useState(generateInitialMachineData());
  const [productionData, setProductionData] = useState(generateProductionData());
  const [qualityChecks, setQualityChecks] = useState(generateQualityChecks());
  const [currentTime, setCurrentTime] = useState(new Date());

  // Simulate real-time data updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      // Update machine statuses
      setMachines(prevMachines => prevMachines.map(m => {
        const rand = Math.random();
        let newStatus = m.status;
        if (m.status === 'Running' && rand < 0.05) newStatus = 'Idle';
        else if (m.status === 'Idle' && rand < 0.1) newStatus = 'Running';
        else if (m.status !== 'Down' && rand < 0.01) newStatus = 'Down';
        else if (m.status === 'Down' && rand < 0.2) newStatus = 'Running'; // Simulate repair
        
        return {
          ...m,
          status: newStatus,
          temperature: m.status === 'Running' ? 75 + Math.random() * 10 : 45 + Math.random() * 5,
          vibration: m.status === 'Running' ? 0.5 + Math.random() * 0.5 : 0.2 + Math.random() * 0.1,
        };
      }));

      // Update production data
      setProductionData(prevData => {
        const newData = [...prevData.slice(1)];
        const time = new Date();
        const formattedTime = time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        newData.push({
          time: formattedTime,
          produced: Math.floor(Math.random() * (150 - 100 + 1)) + 100,
          target: 140,
          defects: Math.floor(Math.random() * 5) + 1,
        });
        return newData;
      });

      // Update quality checks
      if (Math.random() < 0.3) {
          setQualityChecks(prev => {
              const newCheck = {
                  id: `QC-${Math.floor(Math.random()*1000)}`,
                  product: `Komponen ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}-V${Math.floor(Math.random()*5)}`,
                  timestamp: new Date().toLocaleTimeString('id-ID'),
                  status: Math.random() > 0.1 ? 'Pass' : 'Fail',
                  inspector: ['John Doe', 'Jane Smith', 'Peter Pan'][Math.floor(Math.random()*3)],
                  dimension: `${(5 + Math.random() * 5).toFixed(2)}mm`
              };
              return [newCheck, ...prev.slice(0, 3)];
          });
      }

    }, 5000);

    // Clock update
    const clockInterval = setInterval(() => setCurrentTime(new Date()), 1000);

    return () => {
      clearInterval(interval);
      clearInterval(clockInterval);
    };
  }, []);

  // Calculate derived metrics
  const productionMetrics = useMemo(() => {
    const totalProduced = productionData.reduce((sum, item) => sum + item.produced, 0);
    const totalDefects = productionData.reduce((sum, item) => sum + item.defects, 0);
    const defectRate = totalProduced > 0 ? (totalDefects / totalProduced) * 100 : 0;
    return { totalProduced, totalDefects, defectRate };
  }, [productionData]);

  const oeeMetrics = useMemo(() => {
      const runningMachines = machines.filter(m => m.status === 'Running').length;
      const totalMachines = machines.length;
      
      const availability = (runningMachines / totalMachines) * 100;
      const performance = 95.0 + (Math.random() * 4 - 2); // Simulated
      const quality = 100 - productionMetrics.defectRate;
      const oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;
      
      return { availability, performance, quality, oee };
  }, [machines, productionMetrics.defectRate]);

  const getStatusChip = (status) => {
    switch (status) {
      case 'Running': return <span className="px-3 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-full">Running</span>;
      case 'Idle': return <span className="px-3 py-1 text-xs font-medium text-yellow-800 bg-yellow-100 rounded-full">Idle</span>;
      case 'Down': return <span className="px-3 py-1 text-xs font-medium text-red-800 bg-red-100 rounded-full">Down</span>;
      default: return <span className="px-3 py-1 text-xs font-medium text-gray-800 bg-gray-100 rounded-full">Unknown</span>;
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen font-sans text-gray-900 dark:text-gray-200">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 p-6 hidden lg:block shadow-lg">
          <div className="flex items-center space-x-3 mb-10">
            <Sliders className="text-blue-500" size={32} />
            <h1 className="text-xl font-bold">Majore OEE Monitoring System</h1>
          </div>
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded-lg font-semibold">
              <BarChart2 size={20} /><span>Gambaran Umum</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <Monitor size={20} /><span>Status Mesin</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <Package size={20} /><span>Produksi</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <Shield size={20} /><span>Kualitas (QMS)</span>
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <header className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold">Gambaran Umum Produksi</h2>
              <p className="text-gray-500 dark:text-gray-400">Data real-time dari lantai produksi.</p>
            </div>
            <div className="text-right">
                <p className="font-semibold text-lg">{currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-gray-500 dark:text-gray-400 text-2xl font-mono">{currentTime.toLocaleTimeString('id-ID')}</p>
            </div>
          </header>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard title="Output Produksi (Unit)" value={productionMetrics.totalProduced.toLocaleString('id-ID')} unit="" icon={<Package size={24} className="text-white"/>} color="bg-blue-500" />
            <MetricCard title="Tingkat Cacat" value={productionMetrics.defectRate.toFixed(2)} unit="%" icon={<AlertTriangle size={24} className="text-white"/>} color="bg-red-500" />
            <MetricCard title="Mesin Beroperasi" value={`${machines.filter(m => m.status === 'Running').length} / ${machines.length}`} unit="" icon={<Zap size={24} className="text-white"/>} color="bg-green-500" />
            <MetricCard title="Total Waktu Henti (Jam)" value="2.5" unit="jam" icon={<Clock size={24} className="text-white"/>} color="bg-yellow-500" />
          </div>

          {/* Charts and Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Production Output Chart */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Output Produksi per 10 Menit</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={productionData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '0.5rem' }} />
                    <Legend />
                    <Line type="monotone" dataKey="produced" name="Diproduksi" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="target" name="Target" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* OEE Chart */}
            <div className="lg:col-span-1">
                <OeeChart oee={oeeMetrics} />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Machine Status Table */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Status Mesin Langsung</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th scope="col" className="px-4 py-3">ID Mesin</th>
                      <th scope="col" className="px-4 py-3">Status</th>
                      <th scope="col" className="px-4 py-3">Suhu (°C)</th>
                      <th scope="col" className="px-4 py-3">Vibrasi (g)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {machines.map(machine => (
                      <tr key={machine.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-3 font-medium">{machine.name}</td>
                        <td className="px-4 py-3">{getStatusChip(machine.status)}</td>
                        <td className="px-4 py-3">{machine.temperature.toFixed(1)}</td>
                        <td className="px-4 py-3">{machine.vibration.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quality Management (QMS) Table */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Pemeriksaan Kualitas Terbaru (QMS)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th scope="col" className="px-4 py-3">Produk</th>
                      <th scope="col" className="px-4 py-3">Waktu</th>
                      <th scope="col" className="px-4 py-3">Status</th>
                      <th scope="col" className="px-4 py-3">Inspektor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {qualityChecks.map(check => (
                      <tr key={check.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-3 font-medium">{check.product}</td>
                        <td className="px-4 py-3">{check.timestamp}</td>
                        <td className="px-4 py-3">
                          {check.status === 'Pass' ? 
                            <span className="flex items-center text-green-500"><CheckCircle size={14} className="mr-1"/> Lulus</span> : 
                            <span className="flex items-center text-red-500"><AlertTriangle size={14} className="mr-1"/> Gagal</span>
                          }
                        </td>
                        <td className="px-4 py-3">{check.inspector}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
