import React, { createContext, useContext, useReducer, useCallback } from 'react';

const FlowContext = createContext();

const initialState = {
  nodes: [
    {
      id: '1',
      type: 'start',
      position: { x: 100, y: 200 },
      data: { label: 'Start' }
    }
  ],
  connections: [],
  assets: [
    {
      id: 'asset1',
      name: 'intro_video.mp4',
      type: 'video',
      url: '/placeholder-video.mp4',
      thumbnail: '/api/placeholder/150/100'
    },
    {
      id: 'asset2', 
      name: 'logo.png',
      type: 'image',
      url: '/placeholder-image.png',
      thumbnail: '/api/placeholder/150/100'
    },
    {
      id: 'asset3',
      name: 'background_music.mp3',
      type: 'audio',
      url: '/placeholder-audio.mp3',
      thumbnail: '/api/placeholder/150/100'
    }
  ]
};

function flowReducer(state, action) {
  switch (action.type) {
    case 'ADD_NODE':
      return {
        ...state,
        nodes: [...state.nodes, action.payload]
      };
    
    case 'UPDATE_NODE':
      return {
        ...state,
        nodes: state.nodes.map(node => 
          node.id === action.payload.id 
            ? { ...node, ...action.payload.updates }
            : node
        )
      };
    
    case 'DELETE_NODE':
      return {
        ...state,
        nodes: state.nodes.filter(node => node.id !== action.payload),
        connections: state.connections.filter(
          conn => conn.sourceId !== action.payload && conn.targetId !== action.payload
        )
      };
    
    case 'ADD_CONNECTION':
      return {
        ...state,
        connections: [...state.connections, action.payload]
      };
    
    case 'DELETE_CONNECTION':
      return {
        ...state,
        connections: state.connections.filter(
          conn => conn.id !== action.payload
        )
      };
    
    case 'ADD_ASSET':
      return {
        ...state,
        assets: [...state.assets, action.payload]
      };
    
    case 'DELETE_ASSET':
      return {
        ...state,
        assets: state.assets.filter(asset => asset.id !== action.payload)
      };
    
    default:
      return state;
  }
}

export function FlowProvider({ children }) {
  const [state, dispatch] = useReducer(flowReducer, initialState);

  const addNode = useCallback((nodeData) => {
    const node = {
      id: `node_${Date.now()}`,
      ...nodeData
    };
    dispatch({ type: 'ADD_NODE', payload: node });
    return node;
  }, []);

  const updateNode = useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_NODE', payload: { id, updates } });
  }, []);

  const deleteNode = useCallback((id) => {
    dispatch({ type: 'DELETE_NODE', payload: id });
  }, []);

  const addConnection = useCallback((connectionData) => {
    const connection = {
      id: `conn_${Date.now()}`,
      ...connectionData
    };
    dispatch({ type: 'ADD_CONNECTION', payload: connection });
    return connection;
  }, []);

  const deleteConnection = useCallback((id) => {
    dispatch({ type: 'DELETE_CONNECTION', payload: id });
  }, []);

  const addAsset = useCallback((assetData) => {
    const asset = {
      id: `asset_${Date.now()}`,
      ...assetData
    };
    dispatch({ type: 'ADD_ASSET', payload: asset });
    return asset;
  }, []);

  const deleteAsset = useCallback((id) => {
    dispatch({ type: 'DELETE_ASSET', payload: id });
  }, []);

  const value = {
    ...state,
    addNode,
    updateNode,
    deleteNode,
    addConnection,
    deleteConnection,
    addAsset,
    deleteAsset
  };

  return (
    <FlowContext.Provider value={value}>
      {children}
    </FlowContext.Provider>
  );
}

export function useFlow() {
  const context = useContext(FlowContext);
  if (!context) {
    throw new Error('useFlow must be used within a FlowProvider');
  }
  return context;
}