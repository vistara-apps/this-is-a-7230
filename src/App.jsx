import React, { useState, useCallback } from 'react';
import AppShell from './components/AppShell';
import FlowCanvas from './components/FlowCanvas';
import Sidebar from './components/Sidebar';
import { FlowProvider } from './context/FlowContext';
import './App.css';

function App() {
  const [activeSidebar, setActiveSidebar] = useState('assets');
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  const handleNodeSelect = useCallback((nodeId) => {
    setSelectedNodeId(nodeId);
    setActiveSidebar('settings');
  }, []);

  const handleSidebarToggle = useCallback((sidebarType) => {
    setActiveSidebar(activeSidebar === sidebarType ? null : sidebarType);
  }, [activeSidebar]);

  return (
    <FlowProvider>
      <div className="h-screen w-full overflow-hidden bg-bg-main">
        <AppShell 
          onSidebarToggle={handleSidebarToggle}
          activeSidebar={activeSidebar}
        />
        
        <div className="flex h-[calc(100vh-64px)]">
          <div className="flex-1 relative">
            <FlowCanvas 
              onNodeSelect={handleNodeSelect}
              selectedNodeId={selectedNodeId}
            />
          </div>
          
          {activeSidebar && (
            <Sidebar 
              type={activeSidebar}
              selectedNodeId={selectedNodeId}
              onClose={() => setActiveSidebar(null)}
            />
          )}
        </div>
      </div>
    </FlowProvider>
  );
}

export default App;