import React from 'react';
import { Play, Square, Diamond, StopCircle, FileVideo } from 'lucide-react';

const nodeIcons = {
  start: Play,
  video: FileVideo,
  decision: Diamond,
  end: StopCircle,
  assetInput: Square
};

const nodeColors = {
  start: 'bg-green-500',
  video: 'bg-blue-500',
  decision: 'bg-orange-500',
  end: 'bg-red-500',
  assetInput: 'bg-purple-500'
};

function Node({ node, isSelected, isDragging, onDragStart, onClick }) {
  const Icon = nodeIcons[node.type] || Square;
  const colorClass = nodeColors[node.type] || 'bg-gray-500';

  const handleMouseDown = (event) => {
    event.preventDefault();
    onDragStart(node.id, event);
  };

  return (
    <div
      className={`
        absolute cursor-pointer select-none transition-all duration-200
        ${isDragging ? 'node-dragging' : ''}
        ${isSelected ? 'ring-2 ring-primary ring-offset-2' : ''}
      `}
      style={{
        left: node.position.x,
        top: node.position.y,
        transform: isDragging ? 'scale(1.05)' : 'scale(1)'
      }}
      onMouseDown={handleMouseDown}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Node connectors */}
      <div className="node-connector node-connector-input" />
      <div className="node-connector node-connector-output" />
      
      {/* Node body */}
      <div className={`
        ${colorClass} text-white rounded-lg p-3 min-w-[120px] shadow-card
        flex items-center space-x-2 border-2 border-white
      `}>
        <Icon className="w-5 h-5 flex-shrink-0" />
        <div className="flex-1">
          <div className="font-medium text-sm">
            {node.data.label}
          </div>
          {node.data.subtitle && (
            <div className="text-xs opacity-80">
              {node.data.subtitle}
            </div>
          )}
        </div>
      </div>
      
      {/* Conditional logic indicator */}
      {node.type === 'decision' && (
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-xs px-2 py-1 rounded shadow text-gray-600">
          IF/THEN
        </div>
      )}
    </div>
  );
}

export default Node;