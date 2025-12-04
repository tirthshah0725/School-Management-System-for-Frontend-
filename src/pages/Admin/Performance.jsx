// Performance.js

import React from 'react';
import Sidebar from './Sidebar';

import {
  PerformanceContainer,
  Content,
  PerformanceContent,
  PerformanceHeader,
  SchoolPerformance,
  IndividualPerformance,
} from '../../styles/PerformanceStyles'; 

const Performance = () =>{

  //sample data for school performance
  const schoolPerformanceData = {
    averageScore:85,
    totalStudents:100
  }

//sample data for indiviual students performance
const indiviualPerformanceData = [
  {id:1,name:'Tirth Shah',score:90},
  {id:2,name:'krish Patel',score:86},
  {id:3,name:'Dhruv Panchal',score:93}
];

  return(
        <PerformanceContainer>
          <Sidebar/>
          <Content>
            <PerformanceContent>
              <PerformanceHeader>School Performance</PerformanceHeader>
              <SchoolPerformance>
                <p>Average Score:{schoolPerformanceData.averageScore}</p>
                <p>Total Students:{schoolPerformanceData.totalStudents}</p>
              </SchoolPerformance>
              <PerformanceHeader>Individual Performance</PerformanceHeader>
              <IndividualPerformance>
                {
                  indiviualPerformanceData.map((student)=>( 
                    <p key={student.id}> 
                      {student.name}:{student.score}
                    </p>
                  ))
                }
              </IndividualPerformance>
            </PerformanceContent>
          </Content>
        </PerformanceContainer>
    )
}

export default Performance;