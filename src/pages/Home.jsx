import React from "react";
import WeatherCard from "../components/WeatherCard";
import Card from "../components/Card";
import Navbar from "../components/Navbar";

const Home = () => {
  const productivityCards = [
    {
      id: "todo",
      title: "Todo",
      description: "Write, track, and complete your daily tasks with focus.",
      image:
        "https://images.unsplash.com/photo-1506792006437-256b665541e2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      link: "/todo",
    },
    {
      id: "daily-planner",
      title: "Daily Planner",
      description: "Plan your day with structure and clear priorities.",
      image:
        "https://images.unsplash.com/photo-1673481111412-e0491453e453?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      link: "/dailyplainer",
    },
    {
      id: "motivation",
      title: "Motivation",
      description: "Short thoughts and reminders to stay consistent.",
      image:
        "https://images.unsplash.com/photo-1693588312088-a37c2a329982?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      link: "/motivation",
    },
    {
      id: "pomodoro",
      title: "Pomodoro",
      description: "Work in focused intervals and avoid burnout.",
      image:
        "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      link: "/pomodoro",
    },
  ];

  return (
    <>
      <Navbar />
      <WeatherCard />
      <div className="flex gap-4 flex-wrap">
        {productivityCards.map((item, idx) => {
          return (
            <div key={idx} className="mx-auto">
              <Card item={item} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
