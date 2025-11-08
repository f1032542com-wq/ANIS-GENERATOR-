
import React, { useState, useCallback } from 'react';
import ImageGenerator from './ImageGenerator';
import ImageEditor from './ImageEditor';
import Chat from './Chat';
import { Sparkles, Image, MessageSquare } from 'lucide-react';

type Tab = 'generate' | 'edit' | 'chat';

const MainPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('generate');

  const renderTabContent = useCallback(() => {
    switch (activeTab) {
      case 'generate':
        return <ImageGenerator />;
      case 'edit':
        return <ImageEditor />;
      case 'chat':
        return <Chat />;
      default:
        return null;
    }
  }, [activeTab]);

  const TabButton: React.FC<{ tabName: Tab; icon: React.ReactNode; label: string }> = ({ tabName, icon, label }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-t-lg transition-all duration-300 ${
        activeTab === tabName
          ? 'bg-surface text-primary border-b-2 border-primary'
          : 'bg-transparent text-text-secondary hover:bg-surface/50'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          Anis Generator AI Suite
        </h1>
        <p className="text-text-secondary mt-2">Bring your imagination to life.</p>
      </header>
      
      <div className="flex border-b border-gray-700">
        <TabButton tabName="generate" icon={<Sparkles size={20} />} label="Generate Image" />
        <TabButton tabName="edit" icon={<Image size={20} />} label="Edit Image" />
        <TabButton tabName="chat" icon={<MessageSquare size={20} />} label="Quick Chat" />
      </div>

      <main className="mt-6">
        {renderTabContent()}
      </main>
    </div>
  );
};

export default MainPage;
