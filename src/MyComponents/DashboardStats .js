import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import "./dashboardStats.css";
export default function DashboardStats({refresh}) {
  const [stats, setSats] = useState({
    topicsCompleted: 0,
    problemsSolved: 0,
    companiesTracked: 0,
  });
  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token");
      try {
        const [progressResponse, problemsResponse] = await Promise.all([
          fetch(`${process.env.REACT_APP_API_URL}/api/progress`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch(`${process.env.REACT_APP_API_URL}/api/problems`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);
        const progressData = await progressResponse.json();
        const problemsData = await problemsResponse.json();
        if (!progressResponse.ok || !progressResponse.ok) {
          throw new Error("Unable to fetch  dashboard statistics");
        }
        const checkedTopics = progressData.progress?.checkedTopics || {};
        const companies = progressData.progress?.companies || {};
        const problems = problemsData.problems || {};
        setSats({
          topicsCompleted: Object.values(checkedTopics).filter(
            (value) => value === true,
          ).length,
          problemsSolved: problems.filter((problem) => problem.solved === true)
            .length,
          companiesTracked: Object.values(companies).filter(
            (status) => status !== "",
          ).length,
        });
      } catch (error) {
        console.log("Dashboard stats error");
      }
    };
    fetchStats();
  }, [refresh]);
  return (
    <>
      <div className="dashboard-stats container">
        <div className="stats-card">
          <h5>Topics Completed</h5>
          <h2>{stats.topicsCompleted}</h2>
        </div>

        <div className="stats-card">
          <h5>Problems Solved</h5>
          <h2>{stats.problemsSolved}</h2>
        </div>

        <div className="stats-card">
          <h5>Companies Tracked</h5>
          <h2>{stats.companiesTracked}/3</h2>
        </div>

        <Link to="/problem" className="problem-navigation">
          <span>Go to Problem Tracker</span>
          <span> → </span>
        </Link>
      </div>
    </>
  );
}
