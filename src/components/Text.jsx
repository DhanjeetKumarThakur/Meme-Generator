import React, { useRef, useState } from "react";
import Draggable from "react-draggable";

const Text = () => {
  const nodeRef = useRef(null);
  const [editMode, setEditMode] = useState(false);
  const [val, setVal] = useState("Double click to Edit");

    const textStyle = {
  maxWidth: '200px',      // limit width to avoid overflow
  wordWrap: 'break-word', // break long words if needed
  whiteSpace: 'normal',   // allow wrapping
  cursor: 'move',         // show move cursor when dragging
  userSelect: 'none',     // disable text selection while dragging
  fontSize: '1.5rem',
};

const inputStyle = {
  maxWidth: '200px',
  whiteSpace: 'normal',
  wordWrap: 'break-word',
  fontSize: '1.5rem',
};

  return (
    <Draggable nodeRef={nodeRef}>
      {editMode ? (
        <textarea
    ref={nodeRef}
    onDoubleClick={() => setEditMode(false)}
    value={val}
    onChange={(e) => setVal(e.target.value)}
    style={{ ...inputStyle, height: 'auto', minHeight: '50px' }}
  />
      ) : (
        <h1 ref={nodeRef} onDoubleClick={() => setEditMode(true)}>
          {val}
        </h1>
      )}
    </Draggable>
  );
};

export default Text;
