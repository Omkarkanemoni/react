import React from "react";

function ListView() {
  const sampleList = ["Apples", "Bananas", "Oranges", "Grapes"];

  return (
    <ul>
      {sampleList.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default ListView;
