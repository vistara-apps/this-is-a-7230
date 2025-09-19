import React from 'react';
import { Play, Download, Save, Settings, Image, Menu } from 'lucide-react';
import Button from './Button';

function AppShell({ onSidebarToggle, activeSidebar }) {
  return (
    <header className="h-16 bg-surface border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold text-text-primary">
          VizRouteAI
        </h1>
        <div className="text-sm text-text-secondary">
          Visual Route Tree
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onSidebarToggle('assets')}
          className={activeSidebar === 'assets' ? 'bg-primary/10 text-primary' : ''}
        >
          <Image className="w-4 h-4 mr-2" />
          Assets
        </Button>

        <Button
          variant="secondary" 
          size="sm"
          onClick={() => onSidebarToggle('settings')}
          className={activeSidebar === 'settings' ? 'bg-primary/10 text-primary' : ''}
        >
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>

        <div className="w-px h-6 bg-gray-300" />

        <Button variant="secondary" size="sm">
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>

        <Button variant="primary" size="sm">
          <Play className="w-4 h-4 mr-2" />
          Render Video
        </Button>

        <Button variant="secondary" size="sm">
          <Download className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}

export default AppShell;