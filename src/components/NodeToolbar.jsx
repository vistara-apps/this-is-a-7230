import React from 'react';
import { Play, FileVideo, Diamond, StopCircle, Square } from 'lucide-react';
import Button from './Button';

const nodeTypes = [
  { type: 'start', icon: Play, label: 'Start', color: 'text-green-600' },
  { type: 'video', icon: FileVideo, label: 'Video', color: 'text-blue-600' },
  { type: 'decision', icon: Diamond, label: 'Decision', color: 'text-orange-600' },
  { type: 'assetInput', icon: Square, label: 'Asset Input', color: 'text-purple-600' },
  { type: 'end', icon: StopCircle, label: 'End', color: 'text-red-600' },
];

function NodeToolbar({ onNodeCreate }) {
  return (
    <div className="absolute top-4 left-4 bg-surface rounded-lg shadow-card p-2 flex flex-col space-y-2">
      <div className="text-xs font-medium text-text-secondary px-2 py-1">
        Add Nodes
      </div>
      {nodeTypes.map(({ type, icon: Icon, label, color }) => (
        <Button
          key={type}
          variant="secondary"
          size="sm"
          className={`justify-start ${color} hover:bg-gray-50`}
          onClick={(e) => {
            // Simulate double click for demo
            const rect = e.target.getBoundingClientRect();
            const mockEvent = {
              clientX: rect.right + 50,
              clientY: rect.top,
            };
            onNodeCreate(mockEvent, type);
          }}
        >
          <Icon className="w-4 h-4 mr-2" />
          {label}
        </Button>
      ))}
    </div>
  );
}

export default NodeToolbar;