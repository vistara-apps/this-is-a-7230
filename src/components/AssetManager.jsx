import React, { useState } from 'react';
import { useFlow } from '../context/FlowContext';
import { Upload, Play, Image, Music, Trash2, Plus } from 'lucide-react';
import Button from './Button';
import Card from './Card';

function AssetManager() {
  const { assets, addAsset, deleteAsset } = useFlow();
  const [filter, setFilter] = useState('all');

  const getAssetIcon = (type) => {
    switch (type) {
      case 'video': return Play;
      case 'image': return Image;
      case 'audio': return Music;
      default: return Image;
    }
  };

  const filteredAssets = assets.filter(asset => 
    filter === 'all' || asset.type === filter
  );

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const type = file.type.startsWith('video/') ? 'video' :
                   file.type.startsWith('image/') ? 'image' :
                   file.type.startsWith('audio/') ? 'audio' : 'unknown';
      
      addAsset({
        name: file.name,
        type,
        url: URL.createObjectURL(file),
        thumbnail: '/api/placeholder/150/100'
      });
    });
    event.target.value = '';
  };

  return (
    <div className="p-4 h-full flex flex-col">
      {/* Upload area */}
      <Card className="mb-4 p-4 border-2 border-dashed border-gray-300 hover:border-primary transition-colors">
        <label className="cursor-pointer flex flex-col items-center space-y-2">
          <Upload className="w-8 h-8 text-gray-400" />
          <div className="text-sm text-text-secondary text-center">
            Click to upload or drag & drop
          </div>
          <div className="text-xs text-gray-400">
            Video, Images, Audio
          </div>
          <input
            type="file"
            multiple
            accept="video/*,image/*,audio/*"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>
      </Card>

      {/* Filter buttons */}
      <div className="flex space-x-2 mb-4 overflow-x-auto">
        {['all', 'video', 'image', 'audio'].map(filterType => (
          <Button
            key={filterType}
            variant={filter === filterType ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter(filterType)}
            className="whitespace-nowrap"
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </Button>
        ))}
      </div>

      {/* Assets grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {filteredAssets.map(asset => {
            const Icon = getAssetIcon(asset.type);
            return (
              <Card key={asset.id} className="p-2 group hover:shadow-md transition-shadow">
                <div className="aspect-video bg-gray-100 rounded mb-2 relative overflow-hidden">
                  {asset.type === 'image' ? (
                    <img 
                      src={asset.thumbnail} 
                      alt={asset.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                      <Icon className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  
                  <button
                    onClick={() => deleteAsset(asset.id)}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                
                <div className="text-xs font-medium text-text-primary truncate">
                  {asset.name}
                </div>
                <div className="text-xs text-text-secondary capitalize">
                  {asset.type}
                </div>
              </Card>
            );
          })}
        </div>

        {filteredAssets.length === 0 && (
          <div className="text-center py-8 text-text-secondary">
            <Image className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">No {filter === 'all' ? '' : filter} assets yet</p>
            <p className="text-xs text-gray-400 mt-1">Upload files to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssetManager;