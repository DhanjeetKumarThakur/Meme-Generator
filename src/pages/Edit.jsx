// import { useRef, useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import Button from 'react-bootstrap/Button';
// import Text from '../components/Text';
// import { exportComponentAsJPEG } from 'react-component-export-image';

// const EditPage = () => {
//   const [count, setCount] = useState(0);
//   const [params] = useSearchParams();
//   const memeRef = useRef(null);  // Use useRef

//   const addText = () => {
//     setCount(count + 1);
//   };

//   return (
//     <div>
//       <div
//         style={{ width: "700px", border: "1px solid" }}
//         ref={memeRef}
//         className="meme mt-5 mb-5"
//       >
//         <img
//           src={params.get("url")}
//           width="250px"
//           style={{ margin: "10px 10px" }}
//         />
//         {Array(count)
//           .fill(0)
//           .map((e, index) => (
//             <Text key={index} />
//           ))}
//       </div>
//       <Button onClick={addText}>Add Text</Button>
//       <Button variant="success" onClick={() => exportComponentAsJPEG(memeRef)}>
//         Save
//       </Button>
//     </div>
//   );
// };

// export default EditPage;

import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Text from '../components/Text';
import html2canvas from 'html2canvas';

const EditPage = () => {
  const [count, setCount] = useState(0);
  const [params] = useSearchParams();
  const memeRef = useRef(null);
  const addText = () => {
    setCount(count + 1);
  };

  const saveAsImage = () => {
    if (!memeRef.current) return;

    html2canvas(memeRef.current, { useCORS: true }).then((canvas) => {
      const link = document.createElement('a');
      link.download = 'meme.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }).catch(err => {
      console.error("Error saving image:", err);
    });
  };

  return (
    <div>
      <div
        style={{ width: "700px", border: "1px solid" }}
        ref={memeRef}
        className="meme mt-5 mb-5"
      >
        <img
          src={params.get("url")}
          width="250px"
          style={{ margin: "10px 10px" }}
          crossOrigin="anonymous" // important for CORS images
        />
        {Array(count)
          .fill(0)
          .map((e, index) => (
            <Text key={index} />
          ))}
      </div>
      <Button onClick={addText}>Add Text</Button>
      <Button variant="success" onClick={saveAsImage}>
        Save
      </Button>
    </div>
  );
};

export default EditPage;

