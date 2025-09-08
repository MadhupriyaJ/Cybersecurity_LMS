import React, { useState } from "react";
import { Square } from "lucide-react";
function Lab({ topicData }) {
  const [selectedUrl, setSelectedUrl] = useState(null);
  // Filter only rows with a valid ImagePath
  const images = topicData.filter(
    (row) => row.ImagePath && row.ImagePath.trim() !== ""
  );
  if (images.length === 0) {
    console.log("Images in Lab:", images);

    return null;
  }
  return (
    <div className="w-full h-full">
      <div className="card flex flex-col w-full h-full  rounded-lg shadow min-h-0">
        <div className="card-body flex-1 min-h-0 overflow-hidden ">
          {/* ✅ Show images until user clicks */}
          {!selectedUrl ? (
            <div className="flex items-center justify-center h-full">
              {images.length === 1 ? (
                // ✅ Single image full width
                <div
                  className={`w-full bg-gray-100 rounded-xl flex items-center justify-center p-6 
            ${images[0].lab ? "cursor-pointer hover:bg-gray-200" : ""}`}
                  onClick={() => images[0].lab && setSelectedUrl(images[0].lab)}
                >
                  <img
                    src={images[0].ImagePath}
                    alt="single"
                    className="w-auto h-auto max-w-full max-h-[3300px] object-contain rounded-lg"
                    onError={(e) => e.target.parentNode.remove()}
                  />
                </div>
              ) : (
                // ✅ Multiple images → grid layout
                <div
                  className={`grid gap-4 ${
                    images.length === 2
                      ? "grid-cols-2 p-6 bg-white border rounded-2xl shadow"
                      : images.length === 3
                      ? "grid-cols-1"
                      : `grid-cols-${Math.min(images.length, 2)}`
                  }`}
                >
                  {images.map((row, idx) => (
                    <div
                      key={idx}
                      className={`bg-gray-100 rounded-xl flex items-center justify-center p-6
                ${row.lab ? "cursor-pointer hover:bg-gray-200" : ""}`}
                      onClick={() => row.lab && setSelectedUrl(row.lab)}
                    >
                      <img
                        src={row.ImagePath}
                        alt={`component-${idx}`}
                        className={
                          images.length === 2
                            ? "max-w-[300px] max-h-[250px] object-contain"
                            : "max-w-full max-h-[390px] object-contain"
                        }
                        onError={(e) => e.target.parentNode.remove()}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* ✅ Show lab iframe */
            <div className="w-full h-full pb-3">
              <div className="flex items-center justify-between px-10 py-2 bg-gray-100 rounded-t-lg ">
                <div></div>
                <div className="flex items-center gap-3">
                  <button
                    className="p-4 hover:bg-gray-300 rounded "
                    data-tooltip="#custom_tooltip"
                    onClick={() => {
                      if (selectedUrl) {
                        window.open(selectedUrl, "_blank");
                      }
                    }}
                  >
                    <Square className="text-success" size={24} />
                  </button>
                  <div
                    className="hidden rounded-xl shadow-default p-3 bg-light border border-gray-200 text-gray-700 text-xs font-normal"
                    id="custom_tooltip">
                    Maximize Lab
                  </div>
                  <div className="mt-2 flex justify-end">
                    <button
                      className="p-2 rounded hover:bg-gray-400 font-bold text-blue-600 text-xl"
                      onClick={() => setSelectedUrl(null)}
                    >
                      ⬅ Back
                    </button>
                  </div>
                </div>
              </div>
              <iframe
                src={selectedUrl}
                title="Lab"
                className="w-full h-full border-0 rounded-lg"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Lab;
