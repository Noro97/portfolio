'use client';

import { useRef, useState } from 'react';

export function StickyBoard({ accent }) {
  const [notes, setNotes] = useState([
    { id: 1, x: 8, y: 12, text: "ship beats perfect", rot: -3, color: "#ffe28a" },
    { id: 2, x: 35, y: 8, text: "the brief is the product", rot: 2, color: "#ffb3d4" },
    { id: 3, x: 62, y: 22, text: "motion = meaning", rot: -2, color: "#9fe8ff" },
    { id: 4, x: 12, y: 50, text: "say no, often", rot: 4, color: "#c8ffb3" },
    { id: 5, x: 42, y: 58, text: "type before color", rot: -1, color: "#ffd49b" },
    { id: 6, x: 70, y: 58, text: "show your work", rot: 3, color: "#d4b8ff" },
  ]);
  const boardRef = useRef(null);
  const dragRef = useRef(null);

  const onMouseDown = (e, id) => {
    const board = boardRef.current.getBoundingClientRect();
    const note = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      id,
      offsetX: e.clientX - note.left,
      offsetY: e.clientY - note.top,
      boardW: board.width,
      boardH: board.height,
      boardLeft: board.left,
      boardTop: board.top,
    };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };
  const onMouseMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const x = ((e.clientX - d.boardLeft - d.offsetX) / d.boardW) * 100;
    const y = ((e.clientY - d.boardTop - d.offsetY) / d.boardH) * 100;
    setNotes(prev => prev.map(n => n.id === d.id ? { ...n, x: Math.max(0, Math.min(85, x)), y: Math.max(0, Math.min(80, y)) } : n));
  };
  const onMouseUp = () => {
    dragRef.current = null;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };

  return (
    <section className="sticky-board" data-screen-label="Sticky board">
      <div className="section-head">
        <div className="section-eyebrow">
          <span>✱</span><span className="bar"></span><span>Studio principles · drag the notes</span>
        </div>
        <h2 className="section-title">
          Six rules taped to <em style={{ color: accent }}>the wall</em>.
        </h2>
      </div>
      <div ref={boardRef} className="sticky-canvas">
        <div className="sticky-grid"></div>
        {notes.map(n => (
          <div
            key={n.id}
            className="sticky-note"
            style={{
              left: `${n.x}%`, top: `${n.y}%`, background: n.color,
              transform: `rotate(${n.rot}deg)`,
            }}
            onMouseDown={(e) => onMouseDown(e, n.id)}
          >
            {n.text}
          </div>
        ))}
        <div className="sticky-corner-tl">PRINCIPLES.BOARD</div>
        <div className="sticky-corner-br">{notes.length} notes · drag any</div>
      </div>
    </section>
  );
}
