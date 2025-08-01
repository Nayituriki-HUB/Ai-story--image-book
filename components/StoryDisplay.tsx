import React, { useState, useEffect } from 'react';
import { GalleryItem } from '../types';

interface GalleryModalProps {
  item: GalleryItem;
  onClose: () => void;
  onDelete: (id: number) => void;
}

const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose, onDelete }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = item.image;
    link.download = `story-image-${item.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyStory = () => {
    navigator.clipboard.writeText(item.story).then(() => {
        alert('Story copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy story: ', err);
        alert('Failed to copy story.');
    });
  };

  const handleDeleteClick = () => {
    if (window.confirm('Are you sure you want to delete this creation?')) {
        onDelete(item.id);
        onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-full md:w-1/2 h-64 md:h-auto bg-slate-900 flex-shrink-0">
            <img src={item.image} alt="A saved image from the gallery" className="w-full h-full object-cover" />
        </div>
        <div className="p-6 md:p-8 flex flex-col flex-1 overflow-y-auto">
            <h3 className="text-2xl font-bold text-amber-400 mb-4 story-font">The Story</h3>
            <p className="text-slate-300 story-font text-lg leading-relaxed whitespace-pre-wrap flex-1">{item.story}</p>
            <div className="mt-6 flex flex-wrap gap-4 items-center">
                 <button 
                    onClick={onClose}
                    className="py-2 px-4 bg-slate-700 text-slate-300 font-semibold rounded-lg transition-colors duration-200 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-amber-500"
                >
                    Close
                </button>
                 <button 
                    onClick={handleDownload}
                    className="py-2 px-4 bg-sky-600 text-white font-semibold rounded-lg transition-colors duration-200 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500"
                >
                    Download Image
                </button>
                 <button 
                    onClick={handleCopyStory}
                    className="py-2 px-4 bg-emerald-600 text-white font-semibold rounded-lg transition-colors duration-200 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500"
                >
                    Copy Story
                </button>
                <button 
                    onClick={handleDeleteClick}
                    className="py-2 px-4 bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-500 md:ml-auto"
                >
                    Delete
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

interface MainViewProps {
    username: string;
    galleryItems: GalleryItem[];
    newlyGeneratedContent: Omit<GalleryItem, 'id'> | null;
    isGenerating: boolean;
    onGenerate: (prompt: string, aspectRatio: string) => void;
    onSave: () => void;
    onLogout: () => void;
    onDelete: (id: number) => void;
}

const MainView: React.FC<MainViewProps> = ({ username, galleryItems, newlyGeneratedContent, isGenerating, onGenerate, onSave, onLogout, onDelete }) => {
  const [prompt, setPrompt] = useState('A cute baby laughing, surrounded by sparkling lights.');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [aspectRatio, setAspectRatio] = useState('1:1');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if(prompt.trim()) {
      onGenerate(prompt, aspectRatio);
    }
  }

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this creation?')) {
        onDelete(id);
    }
  };

  const aspectRatios = [
      { value: '1:1', label: 'Square' },
      { value: '16:9', label: 'Landscape' },
      { value: '9:16', label: 'Portrait' },
      { value: '4:3', label: 'Wide' },
      { value: '3:4', label: 'Tall' },
  ];

  return (
    <div className="space-y-8 w-full max-w-7xl mx-auto">
      {selectedItem && <GalleryModal item={selectedItem} onClose={() => setSelectedItem(null)} onDelete={onDelete} />}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-100">
          Welcome, <span className="text-amber-400">{username}</span>!
        </h2>
        <button 
          onClick={onLogout} 
          className="py-2 px-4 bg-slate-700 text-slate-300 font-semibold rounded-lg transition-colors duration-200 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-500"
        >
          Logout
        </button>
      </div>

      <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold mb-4 text-slate-200">Create a new Story & Picture</h3>
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="text" 
              value={prompt} 
              onChange={e => setPrompt(e.target.value)} 
              placeholder="Enter a prompt for a picture and a story..." 
              disabled={isGenerating}
              className="flex-grow bg-slate-800 border border-slate-600/70 rounded-lg py-3 px-4 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 disabled:opacity-50"
            />
            <button 
              type="submit" 
              disabled={isGenerating || !prompt.trim()}
              className="py-3 px-6 bg-amber-600 text-white font-semibold rounded-lg transition-all duration-200 hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-500 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating...</span>
                </>
              ) : 'Generate'}
            </button>
          </div>
           <div className="mt-2">
                <label className="block text-sm font-medium text-slate-300 mb-2">Aspect Ratio (Premium)</label>
                <div className="flex flex-wrap gap-2">
                    {aspectRatios.map(ratio => (
                        <button
                            key={ratio.value}
                            type="button"
                            onClick={() => setAspectRatio(ratio.value)}
                            disabled={isGenerating}
                            className={`py-2 px-4 text-sm font-semibold rounded-lg transition-colors duration-200 disabled:opacity-50 ${
                                aspectRatio === ratio.value 
                                ? 'bg-amber-500 text-white ring-2 ring-offset-2 ring-offset-slate-800 ring-amber-500' 
                                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            }`}
                        >
                            {ratio.label} ({ratio.value})
                        </button>
                    ))}
                </div>
            </div>
        </form>
      </div>

      {(isGenerating || newlyGeneratedContent) && (
        <div className="p-6 bg-slate-800/50 rounded-lg shadow-lg flex flex-col items-center justify-center min-h-[400px]">
          {isGenerating && (
             <div className="flex flex-col items-center gap-4 text-slate-400">
                <div className="w-10 h-10 border-4 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-lg story-font">Creating your masterpiece...</span>
            </div>
          )}
          {newlyGeneratedContent && (
            <div className="w-full">
                <div className="grid md:grid-cols-2 gap-6 items-start">
                    <img src={newlyGeneratedContent.image} alt="A newly generated image from the prompt" className="w-full rounded-lg shadow-2xl object-contain"/>
                    <div className="flex flex-col gap-4 h-full">
                        <p className="text-slate-300 story-font text-lg leading-relaxed whitespace-pre-wrap flex-grow">{newlyGeneratedContent.story}</p>
                         <button 
                            onClick={onSave}
                            className="py-2 px-6 bg-green-600 text-white font-semibold rounded-lg transition-all duration-200 hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-green-500 self-start"
                        >
                            Save to Gallery
                        </button>
                    </div>
                </div>
            </div>
          )}
        </div>
      )}

      <div>
        <h3 className="text-xl font-semibold mb-4 text-slate-200">Your Premium Gallery</h3>
        {galleryItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {galleryItems.map((item) => (
              <div 
                key={item.id} 
                className="relative aspect-square bg-slate-800 rounded-lg overflow-hidden shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer group"
                onClick={() => setSelectedItem(item)}
                role="button"
                aria-label="View saved creation"
              >
                <img src={item.image} alt="A saved image from the gallery" className="w-full h-full object-cover"/>
                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white font-bold story-font">View Story</p>
                </div>
                <button 
                    onClick={(e) => handleDelete(e, item.id)}
                    className="absolute top-2 right-2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-200 z-10"
                    aria-label="Delete item"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 px-4 bg-slate-800/50 rounded-lg">
            <p className="text-slate-400">Your gallery is empty. Generate a story and picture above to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainView;