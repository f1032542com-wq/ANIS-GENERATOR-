
import React, { useState, useCallback, useRef } from 'react';
import { editImage } from '../services/geminiService';
import { fileToBase64 } from '../utils/fileUtils';
import Card from './common/Card';
import Spinner from './common/Spinner';
import { Upload, Wand2, Download } from 'lucide-react';

const ImageEditor: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [sourceImage, setSourceImage] = useState<{ file: File; url: string; base64: string } | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        setSourceImage({
          file: file,
          url: URL.createObjectURL(file),
          base64: base64,
        });
        setEditedImage(null); // Reset edited image on new upload
        setError(null);
      } catch (e) {
        setError('Failed to load image.');
      }
    }
  };

  const handleEdit = useCallback(async () => {
    if (!sourceImage) {
      setError('Please upload an image first.');
      return;
    }
    if (!prompt.trim()) {
      setError('Please enter an editing instruction.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const imageUrl = await editImage(sourceImage.base64, sourceImage.file.type, prompt);
      setEditedImage(imageUrl);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred during editing.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, sourceImage]);

  const handleDownload = useCallback(() => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    const mimeType = editedImage.substring(editedImage.indexOf(':') + 1, editedImage.indexOf(';'));
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `anis-editor-${Date.now()}.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [editedImage]);

  return (
    <Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-text-primary">Image Editor</h2>

          <div 
            className="relative border-2 border-dashed border-gray-600 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange}
              className="hidden"
              ref={fileInputRef}
            />
            {sourceImage ? (
              <img src={sourceImage.url} alt="Source" className="mx-auto max-h-48 rounded-md" />
            ) : (
              <div className="space-y-2 text-text-secondary">
                <Upload className="mx-auto h-12 w-12" />
                <p>Click to upload or drag & drop</p>
                <p className="text-xs">PNG, JPG, WEBP</p>
              </div>
            )}
          </div>
          
          <div>
            <label htmlFor="edit-prompt" className="block text-sm font-medium text-text-secondary mb-2">Editing Instruction</label>
            <textarea
              id="edit-prompt"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Add a retro filter, or remove the person in the background"
              className="w-full bg-background border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition"
              disabled={!sourceImage}
            />
          </div>

          <button
            onClick={handleEdit}
            disabled={isLoading || !sourceImage}
            className="w-full bg-gradient-to-r from-primary to-secondary text-background font-bold py-3 px-6 rounded-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
          >
            {isLoading ? <Spinner /> : <><Wand2 size={20} /> Transform Image</>}
          </button>
        </div>
        
        <div className="flex flex-col items-center justify-center bg-background rounded-lg p-4 min-h-[300px] lg:min-h-0 space-y-4">
          <div className="flex-grow flex items-center justify-center w-full">
            {isLoading && <div className="text-center space-y-2"><Spinner /><p className="text-text-secondary">Applying AI magic...</p></div>}
            {error && <p className="text-red-400 text-center">{error}</p>}
            {editedImage && (
              <img src={editedImage} alt="Edited art" className="rounded-lg object-contain max-h-full max-w-full shadow-lg"/>
            )}
            {!isLoading && !error && !editedImage && (
                <div className="text-center text-text-secondary">
                    <p>Your edited image will appear here.</p>
                </div>
            )}
          </div>
          {editedImage && !isLoading && (
            <button
              onClick={handleDownload}
              className="w-full max-w-xs bg-surface text-text-primary font-semibold py-2 px-4 rounded-lg hover:bg-gray-600 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Download Image
            </button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ImageEditor;
