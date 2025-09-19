import React from 'react';

function ConnectionLine({ connection, nodes }) {
  const sourceNode = nodes.find(n => n.id === connection.sourceId);
  const targetNode = nodes.find(n => n.id === connection.targetId);

  if (!sourceNode || !targetNode) return null;

  const sourceX = sourceNode.position.x + 120; // Node width
  const sourceY = sourceNode.position.y + 25; // Half node height
  const targetX = targetNode.position.x;
  const targetY = targetNode.position.y + 25;

  // Create curved path
  const midX = (sourceX + targetX) / 2;
  const pathD = `M ${sourceX},${sourceY} C ${midX},${sourceY} ${midX},${targetY} ${targetX},${targetY}`;

  return (
    <path
      d={pathD}
      className="connection-line"
      markerEnd="url(#arrowhead)"
    />
  );
}

export default ConnectionLine;