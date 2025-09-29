// import React from "react";

// function Topic({ topicData}) {
//   if (!topicData || topicData.length === 0) {
//     return <div className="p-6 text-lg">Loading topic...</div>;
//   }


//   return (
//     <>
//       {topicData.map((row, index) => (
//         <div key={index}>
//           {row.SectionTitle && (
//             <p className="text-xl p-3 font-medium ">{row.SectionTitle}</p>
//           )}

//           {row.Description && (
//             <ul className="list-disc list-inside space-y-2 p-6 pt-0 pb-3 text-lg">
//               <li>{row.Description}</li>
//             </ul>
//           )}
//         </div>
//       ))}
//     </>
//   );
// }

// export default Topic;
import React from "react";

function Topic({ topicData }) {
  if (!topicData || topicData.length === 0) {
    return <div className="p-6 text-lg">Loading topic...</div>;
  }

  return (
    <>
      {topicData.map((row, index) => (
        <div key={index} className="pl-4 text-gray-700 ">
          {/* Section Title */}
          {row.SectionTitle && (
            <p className="text-xl font-semibold pt-3">{row.SectionTitle}</p>
          )}

          {/* Section SubTitle */}
          {row.SectionSubTitle && (
            <p className="text-lg font-medium pl-4 pt-2">{row.SectionSubTitle}</p>
          )}

          {/* Description as bullet */}
          {row.Description && (
            <ul className="list-disc list-inside space-y-2 pl-10 text-base">
              <li>{row.Description}</li>
            </ul>
          )}
        </div>
      ))}
    </>
  );
}

export default Topic;
