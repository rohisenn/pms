import React, { useEffect, useState } from 'react';
import KpiCard from '../components/dashboard/KpiCard';
import Chart from '../components/dashboard/Chart';

const DashboardPage = () => {
  const [kpis, setKpis] = useState({ products: 0, categories: 0, inventoryValue: 0 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Fetch KPIs and analytics data from backend
    const fetchKpis = async () => {
      const res = await fetch('/api/analytics/products/monthly');
      const data = await res.json();
      setKpis({
        products: data.totalProducts,
        categories: data.totalCategories,
        inventoryValue: data.inventoryValue
      });
      setChartData(data.monthlyRegistrations || []);
    };
    fetchKpis();
  }, []);

  return (
    <div className="pm-dashboard">
      <h2>Dashboard</h2>
      <div className="pm-kpi-row">
        <KpiCard label="Total Products" value={kpis.products} />
        <KpiCard label="Total Categories" value={kpis.categories} />
        <KpiCard label="Inventory Value" value={kpis.inventoryValue} />
      </div>
      <div className="pm-dashboard-charts">
        <Chart title="Products Added Per Month" data={chartData} />
      </div>
    </div>
  );
};

export default DashboardPage;