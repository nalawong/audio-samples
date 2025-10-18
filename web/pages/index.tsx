import React, { useState, useEffect, useRef } from 'react';
import { SearchBar } from '../components/SearchBar';
import { VoiceCard } from '../components/VoiceCard';
import { Voice, filterVoices } from '../lib/utils';

export default function Home() {
  const [voices, setVoices] = useState<Voice[]>([]);
  const [filteredVoices, setFilteredVoices] = useState<Voice[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load voices data on component mount
  useEffect(() => {
    const loadVoices = async () => {
      try {
        const response = await fetch('/api/voices');
        if (response.ok) {
          const data = await response.json();
          setVoices(data);
          setFilteredVoices(data);
        } else {
          console.error('Failed to load voices');
        }
      } catch (error) {
        console.error('Error loading voices:', error);
      } finally {
        setLoading(false);
      }
    };

    loadVoices();
  }, []);

  // Filter voices when search query changes
  useEffect(() => {
    const filtered = filterVoices(voices, searchQuery);
    setFilteredVoices(filtered);
  }, [voices, searchQuery]);

  // Handle audio playback
  const handlePlay = (voice: Voice) => {
    const audioUrl = `/${voice.sample}`;
    
    // If clicking the same voice that's currently playing, toggle pause/play
    if (currentlyPlaying === voice.sample) {
      if (audioRef.current) {
        if (audioRef.current.paused) {
          audioRef.current.play();
        } else {
          audioRef.current.pause();
        }
      }
      return;
    }

    // Stop current audio if playing
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // Create new audio element
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    setCurrentlyPlaying(voice.sample);

    // Handle audio events
    audio.onended = () => {
      setCurrentlyPlaying(null);
      audioRef.current = null;
    };

    audio.onerror = () => {
      console.error('Error playing audio:', audioUrl);
      setCurrentlyPlaying(null);
      audioRef.current = null;
    };

    // Play the audio
    audio.play().catch(error => {
      console.error('Error playing audio:', error);
      setCurrentlyPlaying(null);
      audioRef.current = null;
    });
  };

  // Cleanup audio on component unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading voices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            TTS Voice Browser
          </h1>
          <p className="text-gray-600">
            {filteredVoices.length} of {voices.length} voices
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {filteredVoices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchQuery ? 'No voices found matching your search.' : 'No voices available.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVoices.map((voice, index) => (
              <VoiceCard
                key={`${voice.name}-${index}`}
                voice={voice}
                isPlaying={currentlyPlaying === voice.sample}
                onPlay={handlePlay}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
