import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import Header from './components/Header';
import LoginForm from './components/StorySetup';
import MainView from './components/StoryDisplay';
import { GalleryItem } from './types';

const App: React.FC = () => {
    const [username, setUsername] = useState<string | null>(null);
    const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
    const [newlyGeneratedContent, setNewlyGeneratedContent] = useState<Omit<GalleryItem, 'id'> | null>(null);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('ai-story-gen-user');
        if (storedUser) {
            handleLogin(storedUser);
        }
    }, []);

    const handleLogin = (name: string) => {
        const userGalleryJson = localStorage.getItem(`gallery_${name}`);
        let items: GalleryItem[] = [];
        if (userGalleryJson) {
            const storedItems = JSON.parse(userGalleryJson);
            items = storedItems.map((item: any, index: number) => ({
                ...item,
                id: item.id || Date.now() + index,
            }));
        }
        setGalleryItems(items);
        setUsername(name);
        localStorage.setItem('ai-story-gen-user', name);
    };

    const handleLogout = () => {
        setUsername(null);
        setGalleryItems([]);
        setNewlyGeneratedContent(null);
        setError(null);
        localStorage.removeItem('ai-story-gen-user');
    };

    const handleDelete = (id: number) => {
        if (!username) return;
        
        const updatedGallery = galleryItems.filter(item => item.id !== id);
        setGalleryItems(updatedGallery);
        localStorage.setItem(`gallery_${username}`, JSON.stringify(updatedGallery));
    };

    const handleGenerate = async (prompt: string, aspectRatio: string) => {
        if (!process.env.API_KEY) {
            setError("API_KEY environment variable not set.");
            return;
        }
        setIsGenerating(true);
        setError(null);
        setNewlyGeneratedContent(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const imagePromise = ai.models.generateImages({
                model: 'imagen-3.0-generate-002',
                prompt: `A photorealistic, adorable baby picture: ${prompt}`,
                config: {
                    numberOfImages: 1,
                    outputMimeType: 'image/jpeg',
                    aspectRatio: aspectRatio,
                },
            });

            const storyPromise = ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Write a short, whimsical baby story (2-3 paragraphs) based on this scene: "${prompt}". The story should be sweet and simple, perfect for a very young child.`
            });

            const [imageResponse, storyResponse] = await Promise.all([imagePromise, storyPromise]);

            const base64Image = imageResponse.generatedImages[0].image.imageBytes;
            const imageUrl = `data:image/jpeg;base64,${base64Image}`;
            const storyText = storyResponse.text;
            
            setNewlyGeneratedContent({ image: imageUrl, story: storyText });

        } catch (err) {
            const message = err instanceof Error ? err.message : "An unknown error occurred.";
            console.error(err);
            setError(`Failed to generate content. ${message}`);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSave = () => {
        if (newlyGeneratedContent && username) {
            const itemToSave: GalleryItem = { ...newlyGeneratedContent, id: Date.now() };
            const updatedGallery = [...galleryItems, itemToSave];
            setGalleryItems(updatedGallery);
            localStorage.setItem(`gallery_${username}`, JSON.stringify(updatedGallery));
            setNewlyGeneratedContent(null);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-slate-900 text-slate-200">
            <Header />
            <main className="flex-1 p-4 md:p-6 flex flex-col">
                {!username ? (
                    <LoginForm onLogin={handleLogin} />
                ) : (
                    <MainView
                        username={username}
                        galleryItems={galleryItems}
                        newlyGeneratedContent={newlyGeneratedContent}
                        isGenerating={isGenerating}
                        onGenerate={handleGenerate}
                        onSave={handleSave}
                        onLogout={handleLogout}
                        onDelete={handleDelete}
                    />
                )}
            </main>
            {error && (
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-red-800/90 text-red-200 text-center shadow-lg" role="alert" onClick={() => setError(null)}>
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default App;