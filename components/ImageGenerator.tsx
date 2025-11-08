
import React, { useState, useCallback } from 'react';
import { generateImage } from '../services/geminiService';
import { ImageStyle, AspectRatio } from '../types';
import { IMAGE_STYLES, ASPECT_RATIOS } from '../constants';
import Card from './common/Card';
import Spinner from './common/Spinner';
import { Download } from 'lucide-react';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [style, setStyle] = useState<ImageStyle>(ImageStyle.None);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    const stylePrefix = IMAGE_STYLES.find(s => s.value === style)?.promptPrefix || '';
    const fullPrompt = stylePrefix + prompt;

    try {
      const imageUrl = await generateImage(fullPrompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, style, aspectRatio]);

  const handleDownload = useCallback(() => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `anis-generator-${Date.now()}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [generatedImage]);


  return (
    <Card className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-text-primary">Image Generation</h2>
        
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-text-secondary mb-2">Your Prompt</label>
          <textarea
            id="prompt"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A majestic lion wearing a crown, sitting on a throne"
            className="w-full bg-background border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="style" className="block text-sm font-medium text-text-secondary mb-2">Artistic Style</label>
            <select
              id="style"
              value={style}
              onChange={(e) => setStyle(e.target.value as ImageStyle)}
              className="w-full bg-background border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition"
            >
              {IMAGE_STYLES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="aspectRatio" className="block text-sm font-medium text-text-secondary mb-2">Aspect Ratio</label>
            <select
              id="aspectRatio"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="w-full bg-background border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition"
            >
              {ASPECT_RATIOS.map(ar => <option key={ar} value={ar}>{ar}</option>)}
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-primary to-secondary text-background font-bold py-3 px-6 rounded-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
        >
          {isLoading ? <Spinner /> : 'Generate Image'}
        </button>
      </div>

      <div className="flex flex-col items-center justify-center bg-background rounded-lg p-4 min-h-[300px] lg:min-h-0 space-y-4">
        <div className="flex-grow flex items-center justify-center w-full">
            {isLoading && <div className="text-center space-y-2"><Spinner /><p className="text-text-secondary">Generating your vision...</p></div>}
            {error && <p className="text-red-400 text-center">{error}</p>}
            {generatedImage && (
              <img src={generatedImage} alt="Generated art" className="rounded-lg object-contain max-h-full max-w-full shadow-lg"/>
            )}
            {!isLoading && !error && !generatedImage && (
                <div className="text-center text-text-secondary">
                    <p>Your generated image will appear here.</p>
                </div>
            )}
        </div>
        {generatedImage && !isLoading && (
            <button
                onClick={handleDownload}
                className="w-full max-w-xs bg-surface text-text-primary font-semibold py-2 px-4 rounded-lg hover:bg-gray-600 transition-all duration-300 flex items-center justify-center gap-2"
            >
                <Download size={18} />
                Download Image
            </button>
        )}
      </div>
    </Card>
  );
};

export default ImageGenerator;
