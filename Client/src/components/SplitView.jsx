// import React, { useEffect, useState } from "react";
// import Topic from "./ComputerBasics/Topic";
// import Lab from "./ComputerBasics/Lab";
// import TableFormat from "./TableFormat";

// function SplitView() {
//   const [topicData, setTopicData] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(0); 
//   const [topicId, setTopicId] = useState(() => {
//     const saved = localStorage.getItem("topicId");
//     return saved ? parseInt(saved, 10) : 1;
//   });

//   useEffect(() => {
//     fetch(`http://localhost:5000/api/topics/${topicId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Fetched Data:", data);
//         setTopicData(data);
//         setActiveIndex(0); // reset to first tab whenever topic changes
//       })
//       .catch((err) => console.error(err));
//     localStorage.setItem("topicId", topicId);
//   }, [topicId]);

//   if (topicData.length === 0) {
//     return <div className="p-4">Loading...</div>;
//   }

//   // First row decides the ContentType
//   const contentType = topicData[0].ContentType;

//   return (
//     <div className="flex flex-1 overflow-hidden h-full">
//       {/* Left Side */}
//       <div className="flex-1 p-4 flex">
//         <div className="w-full h-full flex flex-col bg-white rounded-lg shadow">
//           <div className="w-full h-full">
//             <div className="card w-full h-full flex flex-col ">
//               <div className="card-header">
//                 {/* ✅ MainTitle now switches with tab */}
//                 <h1 className="card-title text-2xl">
//                   {topicData[activeIndex]?.MainTitle}
//                 </h1>
//               </div>
//               <div className="card-body flex-1 overflow-auto">
//                 {contentType === "content" ? (
//                   <Topic
//                     topicData={topicData}
//                     topicId={topicId}
//                     setTopicId={setTopicId}
//                   />
//                 ) : (
//                   <TableFormat
//                     topicData={topicData}
//                     activeIndex={activeIndex}
//                     setActiveIndex={setActiveIndex}
//                   />
//                 )}
//                 <textarea
//                   className="w-full textarea p-6 mt-4"
//                   placeholder="Type your answer here..."
//                   rows="4"
//                 />
//                 <div className="flex p-5 justify-end gap-5">
//                   <button
//                     className="btn btn-secondary"
//                     onClick={() => setTopicId((prev) => Math.max(prev - 1, 1))}
//                     disabled={topicId === 1}
//                   >
//                     Previous
//                   </button>

//                   <button
//                     className="btn btn-success"
//                     onClick={() => setTopicId((prev) => prev + 1)}
//                   >
//                     Next
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* Right Side */}
//       <div className="flex-1 p-4 flex">
//         <div className="w-full h-full flex flex-col bg-white rounded-lg shadow">
//           <Lab
//             topicData={topicData}
//             topicId={topicId}
//             setTopicId={setTopicId}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default SplitView;
import React, { useEffect, useState } from "react";
import Topic from "./ComputerBasics/Topic";
import Lab from "./ComputerBasics/Lab";
import TableFormat from "./TableFormat";

function SplitView() {
  const [topicData, setTopicData] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Initialize topicId from localStorage or default to 1
  const [topicId, setTopicId] = useState(() => {
    const saved = localStorage.getItem("topicId");
    return saved ? parseInt(saved, 10) : 1;
  });

  useEffect(() => {
    // Function to fetch topic data safely
    const fetchTopic = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/topics/${topicId}`);
        if (!res.ok) {
          // If topic not found, reset to 1
          console.warn(`Topic ${topicId} not found. Resetting to 1.`);
          setTopicId(1);
          setTopicData([]);
          return;
        }

        const data = await res.json();
        setTopicData(data);
        setActiveIndex(0);
      } catch (err) {
        console.error("Error fetching topic:", err);
        // Network or server error, reset to 1
        setTopicId(1);
        setTopicData([]);
      }
    };

    fetchTopic();
    localStorage.setItem("topicId", topicId);
  }, [topicId]);

  if (topicData.length === 0) {
    return <div className="p-4">Loading...</div>;
  }

  const contentType = topicData[0].ContentType;

  return (
    <div className="flex flex-1 overflow-hidden h-full">
      {/* Left Side */}
      <div className="flex-1 p-4 flex">
        <div className="w-full h-full flex flex-col bg-white rounded-lg shadow">
          <div className="card w-full h-full flex flex-col ">
            <div className="card-header">
              <h1 className="card-title text-2xl">
                {topicData[activeIndex]?.MainTitle}
              </h1>
            </div>
            <div className="card-body flex-1 overflow-auto">
              {contentType === "content" ? (
                <Topic
                  topicData={topicData}
                  topicId={topicId}
                  setTopicId={setTopicId}
                />
              ) : (
                <TableFormat
                  topicData={topicData}
                  activeIndex={activeIndex}
                  setActiveIndex={setActiveIndex}
                />
              )}

              <textarea
                className="w-full textarea p-6 mt-4"
                placeholder="Type your answer here..."
                rows="4"
              />

              <div className="flex p-5 justify-end gap-5">
                <button
                  className="btn btn-secondary"
                  onClick={() => setTopicId((prev) => Math.max(prev - 1, 1))}
                  disabled={topicId === 1}
                >
                  Previous
                </button>

                <button
                  className="btn btn-success"
                  onClick={() => setTopicId((prev) => prev + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 p-4 flex">
        <div className="w-full h-full flex flex-col bg-white rounded-lg shadow">
          <Lab
            topicData={topicData}
            topicId={topicId}
            setTopicId={setTopicId}
          />
        </div>
      </div>
    </div>
  );
}

export default SplitView;
