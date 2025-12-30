
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { MagicControls } from './components/MagicControls';
import { LoadingOverlay } from './components/LoadingOverlay';
import { editImageWithGemini } from './services/geminiService';
import { ImageState } from './types';

const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    original: null,
    edited: null,
    isLoading: false,
    error: null,
  });

  const handleUpload = (base64: string) => {
    setImageState({
      original: base64,
      edited: null,
      isLoading: false,
      error: null,
    });
  };

  const handleClear = () => {
    setImageState({
      original: null,
      edited: null,
      isLoading: false,
      error: null,
    });
  };

  const handleMagic = async (prompt: string) => {
    if (!imageState.original) return;

    setImageState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // We always edit the current "original" image or could chained if needed, 
      // but for simple UX we edit the last result or original.
      const sourceImage = imageState.edited || imageState.original;
      const result = await editImageWithGemini(sourceImage, prompt);
      setImageState(prev => ({
        ...prev,
        edited: result,
        isLoading: false,
      }));
    } catch (err: any) {
      setImageState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Flooby's wand is acting up. Try again!",
      }));
    }
  };

  return (
    <Layout>
      <Header />
      
      <main className="space-y-8 flex flex-col items-center">
        {/* Main Workspace */}
        {!imageState.original ? (
          <ImageUploader 
            onUpload={handleUpload} 
            onClear={handleClear} 
            currentImage={imageState.original} 
          />
        ) : (
          <div className="w-full space-y-8">
            {/* Image Preview Container */}
            <div className="relative group mx-auto max-w-2xl bg-white p-4 rounded-[2rem] shadow-2xl border-8 border-white ring-4 ring-sky-100 overflow-hidden min-h-[300px] flex items-center justify-center">
              {imageState.isLoading && <LoadingOverlay />}
              
              <img 
                src={imageState.edited || imageState.original} 
                alt="Your Magic Artwork" 
                className="w-full h-auto rounded-2xl object-contain max-h-[60vh]"
              />

              {imageState.error && (
                <div className="absolute bottom-4 left-4 right-4 bg-red-500 text-white px-4 py-2 rounded-xl text-center text-sm font-bold shadow-lg animate-bounce">
                  Oops! {imageState.error}
                </div>
              )}
              
              {/* Reset/Download Overlay Controls */}
              <div className="absolute top-4 right-4 flex gap-2">
                {imageState.edited && (
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = imageState.edited!;
                      link.download = 'floobydoo-magic.png';
                      link.click();
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                    title="Download result"
                  >
                    💾
                  </button>
                )}
                <button 
                  onClick={handleClear}
                  className="bg-white/90 hover:bg-white text-red-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                  title="Remove image"
                >
                  ❌
                </button>
              </div>
            </div>

            {/* Editing Controls */}
            <MagicControls onMagic={handleMagic} isLoading={imageState.isLoading} />

            <div className="text-center">
              <ImageUploader 
                onUpload={handleUpload} 
                onClear={handleClear} 
                currentImage={imageState.original} 
              />
            </div>
          </div>
        )}

        {/* Info/Fun Section */}
        {!imageState.original && (
          <section className="bg-white/60 backdrop-blur-sm rounded-[2rem] p-8 text-center max-w-lg mx-auto">
            <h4 className="text-2xl font-bold text-sky-800 mb-4">How to Play?</h4>
            <div className="grid grid-cols-1 gap-6 text-left">
              <div className="flex gap-4 items-start">
                <div className="bg-pink-100 text-pink-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold">1</div>
                <p className="text-sky-700 font-medium">Pick a fun photo of yourself, your pet, or a toy!</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-yellow-100 text-yellow-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold">2</div>
                <p className="text-sky-700 font-medium">Choose a magic spell or tell Flooby what to add!</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold">3</div>
                <p className="text-sky-700 font-medium">Watch the magic happen and save your masterpiece!</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-16 text-center text-sky-400 text-sm font-semibold pb-8">
        Made with 💖 by Floobydoo & Gemini
      </footer>
    </Layout>
  );
};

export default App;
