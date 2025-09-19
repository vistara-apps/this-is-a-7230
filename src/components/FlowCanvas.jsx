import React, { useState, useRef, useCallback } from 'react';
import { useFlow } from '../context/FlowContext';
import Node from './Node';
import ConnectionLine from './ConnectionLine';
import NodeToolbar from './NodeToolbar';

function FlowCanvas({ onNodeSelect, selectedNodeId }) {
  const { nodes, connections, addNode } = useFlow();
  const [draggedNode, setDraggedNode] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [canvasOffset, setCanvasOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  const handleNodeDragStart = useCallback((nodeId, event) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;

    const rect = event.target.getBoundingClientRect();
    setDragOffset({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    });
    setDraggedNode(nodeId);
    onNodeSelect(nodeId);
  }, [nodes, onNodeSelect]);

  const handleMouseMove = useCallback((event) => {
    if (draggedNode) {
      const canvasRect = canvasRef.current.getBoundingClientRect();
      const newPosition = {
        x: event.clientX - canvasRect.left - dragOffset.x + canvasOffset.x,
        y: event.clientY - canvasRect.top - dragOffset.y + canvasOffset.y
      };
      
      // Update node position through context
      const { updateNode } = useFlow();
      updateNode(draggedNode, { position: newPosition });
    } else if (isPanning) {
      const deltaX = event.clientX - panStart.x;
      const deltaY = event.clientY - panStart.y;
      setCanvasOffset({
        x: canvasOffset.x + deltaX,
        y: canvasOffset.y + deltaY
      });
      setPanStart({ x: event.clientX, y: event.clientY });
    }
  }, [draggedNode, dragOffset, isPanning, panStart, canvasOffset]);

  const handleMouseUp = useCallback(() => {
    setDraggedNode(null);
    setIsPanning(false);
  }, []);

  const handleCanvasMouseDown = useCallback((event) => {
    if (event.target === canvasRef.current) {
      setIsPanning(true);
      setPanStart({ x: event.clientX, y: event.clientY });
      onNodeSelect(null);
    }
  }, [onNodeSelect]);

  const handleNodeDoubleClick = useCallback((event, nodeType) => {
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const position = {
      x: event.clientX - canvasRect.left + canvasOffset.x,
      y: event.clientY - canvasRect.top + canvasOffset.y
    };

    addNode({
      type: nodeType,
      position,
      data: { label: nodeType.charAt(0).toUpperCase() + nodeType.slice(1) }
    });
  }, [addNode, canvasOffset]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        ref={canvasRef}
        className="flow-canvas w-full h-full cursor-grab"
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          transform: `translate(${-canvasOffset.x}px, ${-canvasOffset.y}px)`
        }}
      >
        {/* Render connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          {connections.map(connection => (
            <ConnectionLine
              key={connection.id}
              connection={connection}
              nodes={nodes}
            />
          ))}
        </svg>

        {/* Render nodes */}
        <div className="relative" style={{ zIndex: 2 }}>
          {nodes.map(node => (
            <Node
              key={node.id}
              node={node}
              isSelected={selectedNodeId === node.id}
              isDragging={draggedNode === node.id}
              onDragStart={handleNodeDragStart}
              onClick={() => onNodeSelect(node.id)}
            />
          ))}
        </div>
      </div>

      {/* Node creation toolbar */}
      <NodeToolbar onNodeCreate={handleNodeDoubleClick} />
    </div>
  );
}

export default FlowCanvas;