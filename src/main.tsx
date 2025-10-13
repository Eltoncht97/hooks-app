import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import { FocusScreen } from "./04-use-ref/FocusScreen";
import { TasksApp } from "./05-use-reducer/TaskApp";
// import { PokemonPage } from "./03-examples/PokemonPage";
// import { TrafficLightWithHook } from "./02-use-effect/TrafficLightWithHook";
// import { HooksApp } from "./HooksApp";
// import { TrafficLight } from "./01-use-state/TrafficLight";
// import { TrafficLightWithEffect } from "./02-use-effect/TrafficLightWithEffect";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    <TasksApp />
  </StrictMode>
);
