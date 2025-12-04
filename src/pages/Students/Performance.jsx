// PerformanceSection.js
import Sidebar from './Sidebar';
import { Line } from 'react-chartjs-2';

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

import {
  PerformanceContainer,
  SidebarContainer,
  Content,
  PerformanceHeader,
  PerformanceInfo,
  PerformanceGraphContainer,
  TotalMarks,
} from '../../styles/PerformanceStyles';

const PerformanceSection = () => {
  
  const performanceData = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    marks: [80, 85, 90, 88, 92, 85],
    totalMarks: 520
  };

  
  const lineChartData = {
    labels: performanceData.months,
    datasets: [
      {
        label: 'Performance Trends',
        fill: false,
        backgroundColor: '#007bff',
        borderColor: '#007bff',
        tension: 0.3,
        data: performanceData.marks,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <PerformanceContainer>
      <SidebarContainer>
        <Sidebar />
      </SidebarContainer>

      <Content>
        <PerformanceHeader>Performance</PerformanceHeader>

        <PerformanceInfo>
          <PerformanceGraphContainer>
            <Line data={lineChartData} options={chartOptions} />
          </PerformanceGraphContainer>

          <TotalMarks>
            Total Marks: {performanceData.totalMarks}
          </TotalMarks>
        </PerformanceInfo>
      </Content>
    </PerformanceContainer>
  );
};

export default PerformanceSection;
