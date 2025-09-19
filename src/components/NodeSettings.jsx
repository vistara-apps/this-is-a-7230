import React, { useState, useEffect } from 'react';
import { useFlow } from '../context/FlowContext';
import Button from './Button';
import Input from './Input';
import Card from './Card';

function NodeSettings({ selectedNodeId }) {
  const { nodes, updateNode, deleteNode } = useFlow();
  const [nodeData, setNodeData] = useState(null);

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  useEffect(() => {
    if (selectedNode) {
      setNodeData({
        label: selectedNode.data.label || '',
        subtitle: selectedNode.data.subtitle || '',
        conditionalLogic: selectedNode.data.conditionalLogic || '',
        duration: selectedNode.data.duration || '',
        transition: selectedNode.data.transition || 'fade'
      });
    }
  }, [selectedNode]);

  if (!selectedNode) {
    return (
      <div className="p-4 text-center text-text-secondary">
        <div className="py-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
          </div>
          <p className="text-sm">Select a node to edit its settings</p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateNode(selectedNodeId, {
      data: {
        ...selectedNode.data,
        ...nodeData
      }
    });
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this node?')) {
      deleteNode(selectedNodeId);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <Card className="p-4">
        <h4 className="font-medium text-text-primary mb-3">
          {selectedNode.type.charAt(0).toUpperCase() + selectedNode.type.slice(1)} Node
        </h4>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Label
            </label>
            <Input
              value={nodeData?.label || ''}
              onChange={(e) => setNodeData(prev => ({ ...prev, label: e.target.value }))}
              placeholder="Node label"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Subtitle
            </label>
            <Input
              value={nodeData?.subtitle || ''}
              onChange={(e) => setNodeData(prev => ({ ...prev, subtitle: e.target.value }))}
              placeholder="Optional subtitle"
            />
          </div>

          {selectedNode.type === 'video' && (
            <>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Duration (seconds)
                </label>
                <Input
                  type="number"
                  value={nodeData?.duration || ''}
                  onChange={(e) => setNodeData(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Transition
                </label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={nodeData?.transition || 'fade'}
                  onChange={(e) => setNodeData(prev => ({ ...prev, transition: e.target.value }))}
                >
                  <option value="fade">Fade</option>
                  <option value="slide">Slide</option>
                  <option value="zoom">Zoom</option>
                  <option value="cut">Cut</option>
                </select>
              </div>
            </>
          )}

          {selectedNode.type === 'decision' && (
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Conditional Logic
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                rows={3}
                value={nodeData?.conditionalLogic || ''}
                onChange={(e) => setNodeData(prev => ({ ...prev, conditionalLogic: e.target.value }))}
                placeholder="if (user.age > 18) { ... }"
              />
            </div>
          )}
        </div>

        <div className="flex space-x-2 mt-4">
          <Button variant="primary" onClick={handleSave} className="flex-1">
            Save Changes
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Card>

      {selectedNode.type === 'video' && (
        <Card className="p-4">
          <h4 className="font-medium text-text-primary mb-3">
            Attached Assets
          </h4>
          <div className="text-sm text-text-secondary">
            No assets attached. Drag assets from the Asset Manager to this node.
          </div>
        </Card>
      )}

      <Card className="p-4">
        <h4 className="font-medium text-text-primary mb-3">
          Connections
        </h4>
        <div className="text-sm text-text-secondary">
          <div className="space-y-1">
            <div>Input connections: 0</div>
            <div>Output connections: 0</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default NodeSettings;