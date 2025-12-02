import React, { useState, useRef, useEffect } from 'react';
import './styles.css';

import SplashScreen from './components/SplashScreen';
import Menu from './components/Menu';
import Lesson from './components/Lesson';
import QuestionBank from './components/QuestionBank';
import Instructions from './components/Instructions';
import Team from './components/Team';
import LearningGoals from './components/LearningGoals';
import ActivitySelection from './components/ActivitySelection';
import LearningActivities from './components/LearningActivities';
import LessonContent from './components/LessonContent';

// ❗ Tambahan import yang hilang (ini pemicu error)
import SoalBilanganDesimal from './components/SoalBilanganDesimal';

export default function App() {
  const [route, setRoute] = useState('splash');
  const [lessonId, setLessonId] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  // 🔊 Backsound state
  const [isAudioPlaying, setIsAudioPlaying] = useState(false); // mulai nonaktif
  const audioRef = useRef(null);

  // Coba play audio saat ada interaksi pertama (opsional)
  const playAudio = () => {
    const audio = audioRef.current;
    if (audio && !isAudioPlaying) {
      audio.volume = 0.25; // 25% volume
      audio.play().catch(e => console.log("Gagal play audio:", e));
      setIsAudioPlaying(true);
    }
  };

  // Toggle audio on/off
  const toggleAudio = () => {
    const audio = audioRef.current;
    if (audio) {
      if (isAudioPlaying) {
        audio.pause();
      } else {
        audio.play().catch(e => console.log("Gagal play audio:", e));
      }
      setIsAudioPlaying(!isAudioPlaying);
    }
  };

  const goToLesson = (id) => {
    playAudio(); // 🔊 Play saat mulai pelajaran (opsional)
    setLessonId(id);
    setRoute('lesson');
  };

  const goToActivity = () => {
    playAudio();
    setRoute('activity');
  };

  const goToLearningActivities = () => {
    playAudio();
    setRoute('learning-activities');
  };

  const handleSelectActivity = (activityId, category) => {
    playAudio();
    setSelectedActivity(activityId);
    setSelectedCategory(category);
    setRoute('lesson-content');
  };

  const openNewQuestionBank = () => {
    playAudio();
    setRoute('soal-bilangan-desimal');
  };

  // Di SplashScreen, kita juga trigger play saat mulai
  const handleSplashStart = () => {
    playAudio();
    setRoute('menu');
  };

  return (
    <div>
      {/* 🎵 Elemen audio tersembunyi — letakkan di root */}
      <audio
        ref={audioRef}
        src="/assets/audio/sound.mp3"
        loop
        preload="auto"
      />

      {/* 🌌 Background global */}
      <div className="space-bg" />
      <div className="stars" />

      {/* 🎵 Tombol kontrol audio */}
      <button
        onClick={toggleAudio}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 1000,
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          backgroundColor: 'rgba(30, 41, 59, 0.85)',
          border: '2px solid #FFD700',
          color: isAudioPlaying ? '#FFD700' : '#999',
          fontSize: '20px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          transition: 'all 0.2s ease'
        }}
        aria-label={isAudioPlaying ? "Matikan musik latar" : "Nyalakan musik latar"}
      >
        {isAudioPlaying ? '🔊' : '🔇'}
      </button>

      <div className="app-root">
        {route === 'splash' && <SplashScreen onStart={handleSplashStart} />}

        {route === 'menu' && (
          <Menu
            onStartLesson={goToLearningActivities}
            onOpenBank={openNewQuestionBank}
            onOpenInstructions={() => setRoute('instructions')}
            onOpenTeam={() => setRoute('team')}
            onOpenLearningGoals={() => setRoute('learninggoals')}
          />
        )}

        {route === 'activity' && (
          <ActivitySelection
            onBack={() => setRoute('menu')}
            onGoToLesson={goToLesson}
          />
        )}

        {route === 'learning-activities' && (
          <LearningActivities
            onBackToMenu={() => setRoute('menu')}
            onSelectActivity={handleSelectActivity}
          />
        )}

        {route === 'lesson-content' && (
          <LessonContent
            activityId={selectedActivity}
            category={selectedCategory}
            onBackToActivities={() => setRoute('learning-activities')}
            onBackToMenu={() => setRoute('menu')}
          />
        )}

        {/* ✔ Bank Soal Baru — sudah diperbaiki */}
        {route === 'soal-bilangan-desimal' && (
          <SoalBilanganDesimal onBack={() => setRoute('menu')} />
        )}

        {/* Komponen lama */}
        {route === 'lesson' && (
          <Lesson 
            id={lessonId} 
            onBack={() => setRoute('activity')} 
          />
        )}

        {route === 'bank' && <QuestionBank onBack={() => setRoute('menu')} />}
        {route === 'instructions' && <Instructions onBack={() => setRoute('menu')} />}
        {route === 'team' && <Team onBack={() => setRoute('menu')} />}
        {route === 'learninggoals' && <LearningGoals onBack={() => setRoute('menu')} />}
      </div>
    </div>
  );
}