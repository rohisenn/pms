import React from 'react';

const KpiCard = ({ label, value }) => (
  <div className="pm-kpi-card">
    <span className="pm-kpi-label">{label}</span>
    <span className="pm-kpi-value">{value}</span>
  </div>
);

export default KpiCard;
