import React from 'react';
import { X } from 'lucide-react';
import AssetManager from './AssetManager';
import NodeSettings from './NodeSettings';
import Button from './Button';

function Sidebar({ type, selectedNodeId, onClose }) {
  return (
    <div className="w-80 bg-surface border-l border-gray-200 flex flex-col shadow-lg animate-slide-in">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-text-primary">
          {type === 'assets' ? 'Asset Manager' : 'Node Settings'}
        </h3>
        <Button
          variant="secondary"
          size="sm"
          onClick={onClose}
          className="p-1"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">
        {type === 'assets' ? (
          <AssetManager />
        ) : (
          <NodeSettings selectedNodeId={selectedNodeId} />
        )}
      </div>
    </div>
  );
}

export default Sidebar;