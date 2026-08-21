import React from 'react';
import { Link } from 'react-router-dom';
import BusinessPlanViewer from '../components/BusinessPlan/BusinessPlanViewer';

export default function BusinessPlan() {
  return (
    <div className="page business-plan-page">
      <BusinessPlanViewer />
    </div>
  );
}
