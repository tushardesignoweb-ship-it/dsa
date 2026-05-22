import React from 'react'
import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Recursions from './Recursions';
import Sliding from './Sliding';
import Tree from './Tree';
import Graph from './Graph';
import BipatiteGraph from './BipatiteGraph';
import Arrays from './Arrays';
import GraphPr from './GraphPr';
import Topological from './Topological';
import Dp from './Dp';
import LimitTracker from './LimitTracker';
import Timer from './Timer'
import FileExplorer from './FileExplorer'
import GridSystem from './GridSystem'
import TabbedInterface from './LRUcache'
// import LinkedList from './LinkedList'
import Stacks from './Stacks'
import Atoz from './Atoz'
// import LinkedList from './LinkedList'
import NewSliding from './new/NewSliding'
import Practice from './Practice'
import { CanvasComp } from './Canvas'
import TreePractice from './TreePractice'
import Stepper from './Stepper'
import GridLights from './GridLights'
import SelectableGrid from './SelectableGrid'
import Dyp from './Dyp'
import SearchingIndicator from './SearchingIndicator'
import CommentsSystem from './CommentsSystem'
import TicketBooking from './TicketBooking'
import Users from './Users'
import MemoryGame from "./MemoryGame"
import Autocomplete from './AutoComplete'

import KanbanBoard from './KanbanBoard'
import FileUploadSystem from './FileUploadSystem'
import PracticeNew from './PracticeNew'

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetchData();
  // }, []);

  // const fetchData = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await fetch('https://jsonplaceholder.typicode.com/users');
  //     const result = await response.json();
  //     setData(result);
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };


  // if (loading) {
  //   return <div>Loading...</div>;
  // }


  // if (!data || data.length === 0) {
  //   return <div>No records found</div>;
  // }


  return (
    <>
      {/* {data.map(user => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))} */}
      {/* <Recursions/> */}
      {/* <Sliding/> */}
      {/* <Tree/> */}
      {/* <TreePractice/> */}
      {/* <Graph/> */}
      {/* <BipatiteGraph /> */}
      {/* <Arrays/> */}
      {/* <Atoz/> */}
      {/* <GraphPr/> */}
      {/* <Topological/> */}
      {/* <LinkedList/> */}
      {/* <Stacks/> */}
      {/* <LimitTracker/> */}
      {/* <Timer/> */}
      {/* <FileExplorer/> */}
      {/* <GridSystem/> */}
      {/* <TabbedInterface/> */}
      {/* <NewSliding/> */}
      {/* <Practice/> */}
      {/* <CanvasComp/> */}
      {/* <Stepper /> */}
      {/* <GridLights/> */}
      {/* <SelectableGrid/> */}
      {/* <Dyp/> */}
      {/* <MultiStepForm/> */}
      {/* <KanbanBoard/> */}
      {/* <FileUploadSystem/> */}
      {/* <SearchingIndicator/> */}
      {/* <CommentsSystem /> */}
      {/* <TicketBooking /> */}
      {/* <Dp/> */}
      {/* <Autocomplete/> */}
      {/* <Users/> */}
      {/* <MemoryGame/> */}
      <PracticeNew/>
    </>
  );
}

export default App;

// import React, { useState } from "react";
// import GridLayout from "react-grid-layout";
// import "react-grid-layout/css/styles.css";
// import "react-resizable/css/styles.css";

// const DraggableTabs = () => {
//   const [layout, setLayout] = useState([
//     { i: "description", x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
//     { i: "editor", x: 3, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
//     { i: "testcases", x: 0, y: 2, w: 3, h: 2, minW: 2, minH: 2 },
//     { i: "console", x: 3, y: 2, w: 6, h: 2, minW: 3, minH: 2 },
//   ]);

//   const [hovered, setHovered] = useState(null); // Track hover position

//   return (
//     <div className="grid-container">
//       <GridLayout
//         className="layout"
//         layout={layout}
//         cols={9}
//         rowHeight={100}
//         width={1200}
//         margin={[10, 10]}
//         containerPadding={[10, 10]}
//         isDraggable={true}
//         isResizable={true}
//         onLayoutChange={(newLayout) => setLayout(newLayout)}
//         draggableHandle=".drag-handle"
//         onDragStart={(layout, oldItem) => setHovered(oldItem.i)}
//         onDragStop={() => setHovered(null)}
//       >
//         {layout.map((item) => (
//           <div
//             key={item.i}
//             className={`panel ${hovered === item.i ? "hovered-panel" : ""}`}
//           >
//             <div className="drag-handle">{item.i.toUpperCase()}</div>
//             <p>Content for {item.i}...</p>
//           </div>
//         ))}
//       </GridLayout>
//     </div>
//   );
// };




// const App = () => {
//   return (
//    <DraggableTabs/>
//   );
// };

// export default App;