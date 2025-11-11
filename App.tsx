import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppMode, User, Match, Message, PrivacySettings } from './types';
import { HOBBIES, MOCK_USERS, SKILLS } from './constants';
import { BottomNav } from './components/BottomNav';
import { Icon } from './components/Icons';

// --- SCREENS (Defined in the same file for simplicity) ---

// Landing Screen
const LandingScreen: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => (
  <div className="h-screen w-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 text-white p-4">
    <h1 className="text-6xl font-bold mb-2">Vibe & Thrive</h1>
    <p className="text-lg mb-8">Connect. Grow. Belong.</p>
    <button
      onClick={onGetStarted}
      className="bg-white text-purple-600 font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200"
    >
      Get Started
    </button>
  </div>
);

// Login Screen
const LoginScreen: React.FC<{ onLogin: (email: string, pass: string) => void; onSwitchToSignup: () => void }> = ({ onLogin, onSwitchToSignup }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLoginClick = () => {
        if (!email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        setError('');
        onLogin(email, password);
    }
    
    return (
        <div className="h-screen w-screen flex flex-col justify-center items-center bg-gray-100 dark:bg-gray-900 p-4">
            <div className="w-full max-w-sm p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-2 text-gray-800 dark:text-white">Welcome Back</h1>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Login to continue your journey.</p>
                {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                <div className="space-y-4">
                    <div className="relative">
                        <Icon name="mail" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                            type="email" 
                            placeholder="Email or Mobile Number" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="relative">
                        <Icon name="lock-closed" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <button onClick={handleLoginClick} className="w-full mt-6 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold py-3 rounded-lg shadow-lg hover:opacity-90">
                    Login
                </button>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                    Don't have an account?{' '}
                    <button onClick={onSwitchToSignup} className="font-semibold text-blue-500 hover:underline">Sign Up</button>
                </p>
            </div>
        </div>
    );
};


// Signup Screen
const SignupScreen: React.FC<{ onSignup: (profile: Partial<User>) => void, onSwitchToLogin: () => void }> = ({ onSignup, onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSelection = <T,>(id: T, list: T[], setList: (list: T[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const handleSave = () => {
    if(name && age && email && password) {
      onSignup({
        name,
        age: parseInt(age),
        interests: selectedHobbies,
        skills: selectedSkills,
        email,
        password,
      });
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-100 dark:bg-gray-900 overflow-y-auto p-6">
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Create Your Profile</h2>
        
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" />
        </div>
        <hr className="my-6 border-gray-300 dark:border-gray-600"/>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Age</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" />
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Your Hobbies (for Vibe Mode)</h3>
          <div className="flex flex-wrap gap-2">
            {HOBBIES.map(hobby => (
              <button key={hobby.id} onClick={() => toggleSelection(hobby.id, selectedHobbies, setSelectedHobbies)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedHobbies.includes(hobby.id) ? 'bg-pink-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}>
                {hobby.emoji} {hobby.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Your Skills (for Thrive Mode)</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map(skill => (
              <button key={skill.id} onClick={() => toggleSelection(skill.id, selectedSkills, setSelectedSkills)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedSkills.includes(skill.id) ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}>
                {skill.name}
              </button>
            ))}
          </div>
        </div>
        
        <button onClick={handleSave} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-lg shadow-lg hover:opacity-90 disabled:opacity-50" disabled={!name || !age || !email || !password}>
          Sign Up & Continue
        </button>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="font-semibold text-blue-500 hover:underline">Login</button>
        </p>
      </div>
    </div>
  );
};

// Edit Profile Screen
const EditProfileScreen: React.FC<{
  currentUser: User;
  onSave: (user: User) => void;
  onCancel: () => void;
}> = ({ currentUser, onSave, onCancel }) => {
  const [name, setName] = useState(currentUser.name);
  const [age, setAge] = useState(currentUser.age.toString());
  const [bio, setBio] = useState(currentUser.bio);
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>(currentUser.interests);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(currentUser.skills);

  const toggleSelection = <T,>(id: T, list: T[], setList: (list: T[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const handleSave = () => {
    if (name && age) {
      onSave({
        ...currentUser,
        name,
        age: parseInt(age),
        bio,
        interests: selectedHobbies,
        skills: selectedSkills,
      });
    }
  };

  return (
    <div className="h-full w-full bg-gray-100 dark:bg-gray-900 overflow-y-auto p-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Edit Profile</h2>
            <button onClick={onCancel} className="text-gray-600 dark:text-gray-300 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700">Cancel</button>
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Age</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell us a bit about yourself..." className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white" rows={3}></textarea>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Edit Hobbies</h3>
          <div className="flex flex-wrap gap-2">
            {HOBBIES.map(hobby => (
              <button key={hobby.id} onClick={() => toggleSelection(hobby.id, selectedHobbies, setSelectedHobbies)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedHobbies.includes(hobby.id) ? 'bg-pink-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}>
                {hobby.emoji} {hobby.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Edit Skills</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map(skill => (
              <button key={skill.id} onClick={() => toggleSelection(skill.id, selectedSkills, setSelectedSkills)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedSkills.includes(skill.id) ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}>
                {skill.name}
              </button>
            ))}
          </div>
        </div>
        
        <button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold py-3 rounded-lg shadow-lg hover:opacity-90 disabled:opacity-50" disabled={!name || !age}>
          Save Changes
        </button>
      </div>
    </div>
  );
};

// Privacy Settings Screen
const PrivacySettingsScreen: React.FC<{
  currentUser: User;
  onSave: (user: User) => void;
  onCancel: () => void;
}> = ({ currentUser, onSave, onCancel }) => {
  const [email, setEmail] = useState(currentUser.email || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [settings, setSettings] = useState<PrivacySettings>(currentUser.privacySettings);

  const handleToggle = (key: keyof PrivacySettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    onSave({ ...currentUser, email, phone, privacySettings: settings });
  };
  
  const Toggle: React.FC<{ label: string; enabled: boolean; onToggle: () => void; }> = ({ label, enabled, onToggle }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
      <span className="text-gray-700 dark:text-gray-300">{label}</span>
      <button onClick={onToggle} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${enabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );

  return (
    <div className="h-full w-full bg-gray-100 dark:bg-gray-900 overflow-y-auto p-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Privacy</h2>
            <button onClick={onCancel} className="text-gray-600 dark:text-gray-300 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700">Done</button>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6">
            <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-2">Personal Information</h3>
            <div className="mb-3">
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Phone</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(123) 456-7890" className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-8">
            <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-1">Visibility Settings</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Choose what info is public. Private info is only shared with matches you approve.</p>
            <Toggle label="Show Email" enabled={settings.email} onToggle={() => handleToggle('email')} />
            <Toggle label="Show Phone" enabled={settings.phone} onToggle={() => handleToggle('phone')} />
            <Toggle label="Show Age" enabled={settings.age} onToggle={() => handleToggle('age')} />
            <Toggle label="Show Hobbies" enabled={settings.interests} onToggle={() => handleToggle('interests')} />
            <Toggle label="Show Skills" enabled={settings.skills} onToggle={() => handleToggle('skills')} />
        </div>
        
        <button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold py-3 rounded-lg shadow-lg hover:opacity-90">
          Save Privacy Settings
        </button>
      </div>
    </div>
  );
};


// Main App Screens (Home, Matches, Chat, Profile)
import { ModeSwitch } from './components/ModeSwitch';

// Profile Card Component
const ProfileCard: React.FC<{ user: User }> = ({ user }) => {
  const mode = user.isMentor ? AppMode.Thrive : AppMode.Vibe;
  const interests = HOBBIES.filter(h => user.interests.includes(h.id));
  const skills = SKILLS.filter(s => user.skills.includes(s.id));

  return (
    <div className="relative w-full h-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
      <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
      <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end text-white">
        <h3 className="text-3xl font-bold">{user.name}, {user.age}</h3>
        <p className="text-gray-200 mt-1 line-clamp-2">{user.bio}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {(mode === AppMode.Vibe ? interests : skills).slice(0, 3).map(item => (
            <span key={item.id} className={`px-3 py-1 text-sm rounded-full ${mode === AppMode.Vibe ? 'bg-pink-500/80' : 'bg-blue-500/80'}`}>
              {mode === AppMode.Vibe && 'emoji' in item ? `${item.emoji} ` : ''}{item.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Match Notification
const MatchNotification: React.FC<{ currentUser: User; user: User; appMode: AppMode; onChat: () => void; onKeepSwiping: () => void }> = ({ currentUser, user, appMode, onChat, onKeepSwiping }) => {
    const isVibe = appMode === AppMode.Vibe;
    const gradient = isVibe ? 'from-pink-500 to-orange-400' : 'from-blue-500 to-teal-400';

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[100]">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center max-w-sm w-full mx-4">
                <h2 className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${gradient} mb-2`}>
                    {isVibe ? "It's a Vibe!" : "You're Connected!"}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">You and {user.name} have connected.</p>
                <div className="flex justify-center items-center space-x-4 mb-6">
                    <img src={currentUser.avatarUrl} alt="You" className={`w-20 h-20 rounded-full border-4 ${isVibe ? 'border-pink-500' : 'border-blue-500'}`} />
                    <Icon name={isVibe ? 'check' : 'heart'} className={`w-8 h-8 ${isVibe ? 'text-green-500' : 'text-blue-500'}`} />
                    <img src={user.avatarUrl} alt={user.name} className={`w-20 h-20 rounded-full border-4 ${isVibe ? 'border-orange-400' : 'border-teal-400'}`} />
                </div>
                <button onClick={onChat} className={`w-full mb-3 bg-gradient-to-r ${gradient} text-white font-bold py-3 rounded-lg`}>Send a Message</button>
                <button onClick={onKeepSwiping} className="w-full text-gray-600 dark:text-gray-300 font-bold py-3 rounded-lg">{isVibe ? 'Keep Swiping' : 'Find Mentors'}</button>
            </div>
        </div>
    );
};

// Home Screen
const HomeScreen: React.FC<{
  appMode: AppMode; 
  setAppMode: (mode: AppMode) => void; 
  currentUser: User;
  matches: Match[];
  onMatch: (matchedUserId: string) => void;
  onViewProfile: (user: User) => void;
}> = ({ appMode, setAppMode, currentUser, matches, onMatch, onViewProfile }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastSwipeDirection, setLastSwipeDirection] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    if (appMode === AppMode.Vibe) {
      const potentialMatches = MOCK_USERS.filter(u => 
        !u.isMentor && u.id !== currentUser.id && u.interests.some(i => currentUser.interests.includes(i))
      );
      setUsers(potentialMatches);
    } else {
      setUsers(MOCK_USERS.filter(u => u.isMentor && u.id !== currentUser.id));
    }
    setCurrentIndex(0);
  }, [appMode, currentUser]);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (currentIndex >= users.length) return;
    setLastSwipeDirection(direction);
    
    if (direction === 'right') {
      // Simulate a mutual match for the first two "Vibe" users
      if (appMode === AppMode.Vibe && currentIndex < 2) {
        onMatch(users[currentIndex].id);
      } else if (appMode === AppMode.Thrive) {
        // In Thrive mode, a "right swipe" could be a "connect" request
        onMatch(users[currentIndex].id);
      }
    }
    
    setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setLastSwipeDirection(null);
    }, 300);
  };
  
  const rotation = lastSwipeDirection === 'right' ? 15 : lastSwipeDirection === 'left' ? -15 : 0;
  const translation = lastSwipeDirection ? (lastSwipeDirection === 'right' ? 100 : -100) : 0;
  
  return (
    <div className="flex flex-col h-full pt-4">
      <div className="px-4">
        <ModeSwitch mode={appMode} setMode={setAppMode} />
      </div>
      
      {appMode === AppMode.Vibe && (
        <div className="flex-grow flex flex-col items-center justify-center p-4 relative">
          {users.length > 0 && currentIndex < users.length ? (
            users.map((user, index) => {
              const isActive = index === currentIndex;
              return (
                  <div 
                      key={user.id} 
                      className={`absolute w-full h-full max-w-md max-h-[70vh] transition-all duration-300 ease-in-out ${isActive ? 'opacity-100' : 'opacity-0'}`}
                      style={{
                          transform: isActive ? `translateX(${translation}%) rotate(${rotation}deg)` : `scale(0.95)`,
                          zIndex: users.length - index,
                      }}
                  >
                      {isActive && <ProfileCard user={user} />}
                  </div>
              );
            }).reverse()
          ) : (
            <div className="text-center text-gray-500">
                <p className="text-xl">No more profiles</p>
                <p>Check back later for new people!</p>
            </div>
          )}
           <div className="absolute bottom-4 flex space-x-8 z-10">
                <button onClick={() => handleSwipe('left')} className="bg-white rounded-full p-4 shadow-lg text-red-500 transform hover:scale-110 transition-transform">
                    <Icon name="close" className="w-8 h-8" />
                </button>
                <button onClick={() => handleSwipe('right')} className="bg-white rounded-full p-4 shadow-lg text-green-500 transform hover:scale-110 transition-transform">
                    <Icon name="check" className="w-8 h-8" />
                </button>
            </div>
        </div>
      )}

      {appMode === AppMode.Thrive && (
         <div className="flex-grow overflow-y-auto p-4 space-y-4">
          <div className="relative">
            <input type="text" placeholder="Search mentors..." className="w-full pl-10 pr-4 py-3 rounded-full bg-gray-200 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:ring-0" />
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {users.map(mentor => {
            const isConnected = matches.some(m => m.userIds.includes(mentor.id) && m.mode === AppMode.Thrive);
            return (
            <div key={mentor.id} onClick={() => onViewProfile(mentor)} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex items-center space-x-4">
              <img src={mentor.avatarUrl} alt={mentor.name} className="w-16 h-16 rounded-full" />
              <div className="flex-grow">
                <h4 className="font-bold text-lg text-gray-800 dark:text-white">{mentor.name}</h4>
                <p className="text-sm text-blue-500">{mentor.skills.map(s => SKILLS.find(sk=>sk.id === s)?.name).join(', ')}</p>
                <div className="flex items-center mt-1">
                  <Icon name="vibe" className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300 ml-1">{mentor.rating}</span>
                </div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); if (!isConnected) onMatch(mentor.id); }}
                className={`font-semibold px-4 py-2 rounded-lg text-sm flex items-center justify-center space-x-2 transition-colors w-28 ${
                  isConnected
                    ? 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-300 cursor-default'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
                disabled={isConnected}
              >
                {isConnected && <Icon name="check" className="w-5 h-5"/>}
                <span>{isConnected ? 'Connected' : 'Connect'}</span>
              </button>
            </div>
          )})}
        </div>
      )}
    </div>
  );
};


// Matches Screen
const MatchesScreen: React.FC<{ matches: Match[]; appMode: AppMode; onOpenChat: (match: Match) => void; currentUser: User }> = ({ matches, appMode, onOpenChat, currentUser }) => {
    const getOtherUser = (match: Match) => {
        const otherUserId = match.userIds.find(id => id !== currentUser.id);
        return MOCK_USERS.find(u => u.id === otherUserId);
    };

    const filteredMatches = matches.filter(match => match.mode === appMode);

    return (
        <div className="p-4 pt-6 h-full overflow-y-auto">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                {appMode === AppMode.Vibe ? 'Vibe Chats' : 'Thrive Connections'}
            </h2>
            {filteredMatches.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                    <p className="text-xl">
                        {appMode === AppMode.Vibe ? 'No matches yet.' : 'No connections yet.'}
                    </p>
                    <p>
                        {appMode === AppMode.Vibe 
                            ? 'Start swiping to connect with people!'
                            : 'Connect with mentors to start a conversation.'}
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {filteredMatches.map(match => {
                        const otherUser = getOtherUser(match);
                        if (!otherUser) return null;
                        const lastMessage = match.messages[match.messages.length - 1];
                        return (
                            <div key={match.id} onClick={() => onOpenChat(match)} className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                                <img src={otherUser.avatarUrl} alt={otherUser.name} className="w-14 h-14 rounded-full" />
                                <div className="ml-4 flex-grow">
                                    <h4 className="font-bold text-gray-800 dark:text-white">{otherUser.name}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{lastMessage ? lastMessage.text : "You've connected!"}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

// Chat Screen & Related Components
const MessageActions: React.FC<{
    message: Message;
    isMyMessage: boolean;
    onReply: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onCopy: () => void;
    onForward: () => void;
}> = ({ message, isMyMessage, onReply, onEdit, onDelete, onCopy, onForward }) => {
    
    const actionButtons = [
        { name: 'reply', action: onReply, show: true },
        { name: 'copy', action: onCopy, show: true },
        { name: 'forward', action: onForward, show: true },
        { name: 'edit', action: onEdit, show: isMyMessage },
        { name: 'trash', action: onDelete, show: isMyMessage },
    ];

    return (
        <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1 gap-1">
            {actionButtons.filter(b => b.show).map(btn => (
                <button key={btn.name} onClick={btn.action} className="p-1.5 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                    <Icon name={btn.name} className="w-4 h-4" />
                </button>
            ))}
        </div>
    );
};


const ChatScreen: React.FC<{ 
    match: Match; 
    currentUser: User; 
    onSendMessage: (matchId: string, text: string, replyToId?: string) => void; 
    onBack: () => void;
    onDeleteMessage: (matchId: string, messageId: string) => void;
    onEditMessage: (matchId: string, messageId: string, newText: string) => void;
}> = ({ match, currentUser, onSendMessage, onBack, onDeleteMessage, onEditMessage }) => {
  const [message, setMessage] = useState('');
  const [toggledMessageId, setToggledMessageId] = useState<string | null>(null);
  const [menuOpenForMessageId, setMenuOpenForMessageId] = useState<string | null>(null);
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [replyingToMessage, setReplyingToMessage] = useState<Message | null>(null);
  const otherUser = MOCK_USERS.find(u => u.id === match.userIds.find(id => id !== currentUser.id));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [match.messages]);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(match.id, message.trim(), replyingToMessage?.id);
      setMessage('');
      setReplyingToMessage(null);
    }
  };

  const handleSaveEdit = (newText: string) => {
    if (editingMessage && newText.trim()) {
      onEditMessage(match.id, editingMessage.id, newText.trim());
    }
    setEditingMessage(null);
  };
  
  const closeAllMenus = () => {
      setToggledMessageId(null);
      setMenuOpenForMessageId(null);
  }
  
  const ReplyPreview = () => (
    <div className="p-2 bg-gray-200 dark:bg-gray-600 border-t-2 border-blue-500">
        <div className="flex justify-between items-center">
            <div>
                <p className="text-xs font-bold text-blue-500">Replying to {replyingToMessage?.senderId === currentUser.id ? 'yourself' : otherUser?.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 truncate">{replyingToMessage?.text}</p>
            </div>
            <button onClick={() => setReplyingToMessage(null)}>
                <Icon name="close" className="w-4 h-4"/>
            </button>
        </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-gray-100 dark:bg-gray-900">
      <div className="flex items-center p-3 bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
        <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">&lt;</button>
        <img src={otherUser?.avatarUrl} alt={otherUser?.name} className="w-10 h-10 rounded-full" />
        <h3 className="ml-3 font-bold text-lg text-gray-800 dark:text-white">{otherUser?.name}</h3>
      </div>
      
      <div className="flex-grow overflow-y-auto p-4 space-y-4" onClick={(e) => { if(e.target === e.currentTarget) closeAllMenus() }}>
        {match.messages.map(msg => {
            const isMyMessage = msg.senderId === currentUser.id;
            const repliedTo = msg.replyToId ? match.messages.find(m => m.id === msg.replyToId) : null;
            const isToggled = toggledMessageId === msg.id;
            const isMenuOpen = menuOpenForMessageId === msg.id;
            
            if (editingMessage?.id === msg.id) {
                return (
                    <div key={msg.id} className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}>
                        <input
                            type="text"
                            defaultValue={msg.text}
                            autoFocus
                            onBlur={(e) => handleSaveEdit(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit(e.currentTarget.value);
                                if (e.key === 'Escape') setEditingMessage(null);
                            }}
                            className="w-full max-w-xs md:max-w-md px-4 py-2 border rounded-2xl dark:bg-gray-600 dark:border-gray-500"
                        />
                    </div>
                );
            }
          
            const messageContent = (
                <div
                    onClick={() => {
                        if (isMenuOpen) {
                            closeAllMenus();
                        } else {
                            setMenuOpenForMessageId(null);
                            setToggledMessageId(isToggled ? null : msg.id);
                        }
                    }}
                    className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl break-words cursor-pointer ${isMyMessage ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}
                >
                    {repliedTo && (
                        <div className="border-l-2 border-blue-300 pl-2 mb-1 text-xs opacity-80">
                            <p className="font-bold">{repliedTo.senderId === currentUser.id ? 'You' : otherUser?.name}</p>
                            <p>{repliedTo.text}</p>
                        </div>
                    )}
                    <p>{msg.text}</p>
                    {msg.isEdited && <span className="text-xs opacity-70 ml-2">(edited)</span>}
                </div>
            );

            const toggleButton = (
                <button onClick={() => setMenuOpenForMessageId(msg.id)} className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600">
                    <Icon name="chevron-up" className="w-5 h-5" />
                </button>
            );

            const actionsMenu = (
                <MessageActions
                    message={msg}
                    isMyMessage={isMyMessage}
                    onReply={() => { setReplyingToMessage(msg); closeAllMenus(); }}
                    onEdit={() => { setEditingMessage(msg); closeAllMenus(); }}
                    onDelete={() => { onDeleteMessage(match.id, msg.id); closeAllMenus(); }}
                    onCopy={() => { navigator.clipboard.writeText(msg.text); closeAllMenus(); }}
                    onForward={() => { alert('Forwarding...'); closeAllMenus(); }}
                />
            );

            return (
                <div key={msg.id} className={`flex items-center gap-2 ${isMyMessage ? 'justify-end' : 'justify-start'}`} onClick={(e) => e.stopPropagation()}>
                    {isMyMessage && isMenuOpen && actionsMenu}
                    {isMyMessage && isToggled && !isMenuOpen && toggleButton}
                    {messageContent}
                    {!isMyMessage && isToggled && !isMenuOpen && toggleButton}
                    {!isMyMessage && isMenuOpen && actionsMenu}
                </div>
            );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white dark:bg-gray-800 border-t dark:border-gray-700">
        {replyingToMessage && <ReplyPreview />}
        <div className="p-4 flex items-center">
            <input 
              type="text" 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..." 
              className="flex-grow px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
            <button onClick={handleSend} className="ml-3 p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600">
              <Icon name="send" className="w-6 h-6" />
            </button>
        </div>
      </div>
    </div>
  );
};

// Profile Screen
const ProfileScreen: React.FC<{ user: User, onLogout: () => void, onEdit: () => void, onManagePrivacy: () => void }> = ({ user, onLogout, onEdit, onManagePrivacy }) => (
  <div className="p-6 h-full overflow-y-auto">
    <div className="flex items-start mb-6">
        <div className="flex items-center space-x-4">
            <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full border-4 border-purple-400" />
            <div>
                <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{user.name}, {user.privacySettings.age ? user.age : ''}</h2>
                    <button onClick={onEdit} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                        <Icon name="edit" className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </button>
                </div>
                <p className="text-gray-500">@{user.name.toLowerCase().replace(/\s/g, '')}{user.id.slice(-4)}</p>
            </div>
        </div>
    </div>

    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6">
      <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-2">Bio</h3>
      <p className="text-gray-600 dark:text-gray-300">{user.bio}</p>
    </div>

    {user.privacySettings.interests && <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6">
      <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-2">My Hobbies</h3>
      <div className="flex flex-wrap gap-2">
        {HOBBIES.filter(h => user.interests.includes(h.id)).map(h => 
          <span key={h.id} className="bg-pink-100 dark:bg-pink-900/50 text-pink-700 dark:text-pink-300 px-3 py-1 rounded-full text-sm">{h.emoji} {h.name}</span>
        )}
      </div>
    </div>}

    {user.privacySettings.skills && <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6">
      <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-2">My Skills</h3>
      <div className="flex flex-wrap gap-2">
        {SKILLS.filter(s => user.skills.includes(s.id)).map(s => 
          <span key={s.id} className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm">{s.name}</span>
        )}
      </div>
    </div>}
    
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6">
        <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-2">Profile Visibility</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Manage what other users see on your profile card versus your full profile.</p>
        <button onClick={onManagePrivacy} className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold py-2 rounded-lg">
            Manage Public/Private Details
        </button>
    </div>

    <button onClick={onLogout} className="w-full bg-red-500 text-white font-bold py-3 rounded-lg mt-4">
      Logout
    </button>
  </div>
);


// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  type AuthState = 'landing' | 'login' | 'signup' | 'logged_in';
  type View = 'home' | 'matches' | 'profile' | 'edit_profile' | 'privacy_settings';

  const [authState, setAuthState] = useState<AuthState>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [appMode, setAppMode] = useState<AppMode>(AppMode.Vibe);
  const [activeView, setActiveView] = useState<View>('home');
  
  const [matches, setMatches] = useState<Match[]>([]);
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);
  
  const [newMatchUser, setNewMatchUser] = useState<User | null>(null);

  // Check for logged in user on component mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('vibe_thrive_user');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
        setAuthState('logged_in');
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setAuthState('landing');
    }
  }, []);
  
  // Geolocation effect
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("User location:", position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        console.error("Error getting location:", error.message);
      }
    );
  }, []);

  const handleAttemptLogin = (email: string, pass: string) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
    if (user) {
      localStorage.setItem('vibe_thrive_user', JSON.stringify(user));
      setCurrentUser(user);
      setAuthState('logged_in');
    } else {
      alert("Invalid credentials. Please try again or sign up.");
    }
  };

  const handleSignup = (profile: Partial<User>) => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: profile.name!,
      age: profile.age!,
      avatarUrl: `https://picsum.photos/seed/${Date.now()}/200/200`,
      bio: "New to Vibe & Thrive! Let's connect.",
      interests: profile.interests!,
      skills: profile.skills!,
      isMentor: false,
      email: profile.email!,
      password: profile.password!,
      phone: '',
      privacySettings: {
        email: false,
        phone: false,
        age: true,
        interests: true,
        skills: true,
      },
    };
    setUsers(prev => [...prev, newUser]);
    localStorage.setItem('vibe_thrive_user', JSON.stringify(newUser));
    setCurrentUser(newUser);
    setAuthState('logged_in');
  };
  
  const handleUpdateProfile = (updatedUser: User) => {
    localStorage.setItem('vibe_thrive_user', JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    setActiveView('profile');
  };

  const handleLogout = () => {
      localStorage.removeItem('vibe_thrive_user');
      setCurrentUser(null);
      setAuthState('login');
      setMatches([]);
      setActiveMatch(null);
  }

  const handleMatch = (matchedUserId: string) => {
    if (!currentUser || matches.some(m => m.userIds.includes(matchedUserId))) return;
    
    const newMatch: Match = {
        id: `match_${Date.now()}`,
        userIds: [currentUser.id, matchedUserId],
        messages: [],
        timestamp: Date.now(),
        mode: appMode,
    };
    setMatches(prev => [...prev, newMatch]);
    
    const matchedUser = MOCK_USERS.find(u => u.id === matchedUserId);
    if(matchedUser) {
        setNewMatchUser(matchedUser);
    }
  };
  
  const updateMatchState = (matchId: string, messageUpdater: (messages: Message[]) => Message[]) => {
      const updateFn = (prev: Match[]) => prev.map(m => 
          m.id === matchId ? { ...m, messages: messageUpdater(m.messages) } : m
      );
      setMatches(updateFn);
      if (activeMatch?.id === matchId) {
          setActiveMatch(prev => prev ? { ...prev, messages: messageUpdater(prev.messages) } : null);
      }
  }

  const handleSendMessage = (matchId: string, text: string, replyToId?: string) => {
    if(!currentUser) return;
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      text,
      timestamp: Date.now(),
      ...(replyToId && { replyToId }),
    };
    updateMatchState(matchId, messages => [...messages, newMessage]);
  };
  
  const handleDeleteMessage = (matchId: string, messageId: string) => {
      updateMatchState(matchId, messages => messages.filter(msg => msg.id !== messageId));
  }

  const handleEditMessage = (matchId: string, messageId: string, newText: string) => {
      updateMatchState(matchId, messages => messages.map(msg => 
          msg.id === messageId ? { ...msg, text: newText, isEdited: true } : msg
      ));
  }


  const renderContent = () => {
    if (!currentUser) return null;
    
    if (activeView === 'edit_profile') {
        return <EditProfileScreen currentUser={currentUser} onSave={handleUpdateProfile} onCancel={() => setActiveView('profile')} />;
    }
    
    if (activeView === 'privacy_settings') {
        return <PrivacySettingsScreen currentUser={currentUser} onSave={handleUpdateProfile} onCancel={() => setActiveView('profile')} />;
    }

    if (activeMatch) {
      return <ChatScreen 
                match={activeMatch} 
                currentUser={currentUser} 
                onSendMessage={handleSendMessage} 
                onBack={() => setActiveMatch(null)}
                onDeleteMessage={handleDeleteMessage}
                onEditMessage={handleEditMessage}
             />
    }
    switch (activeView) {
      case 'home':
        return <HomeScreen appMode={appMode} setAppMode={setAppMode} currentUser={currentUser} onMatch={handleMatch} onViewProfile={() => {}} matches={matches} />;
      case 'matches':
        return <MatchesScreen matches={matches} appMode={appMode} currentUser={currentUser} onOpenChat={setActiveMatch} />;
      case 'profile':
        return <ProfileScreen user={currentUser} onLogout={handleLogout} onEdit={() => setActiveView('edit_profile')} onManagePrivacy={() => setActiveView('privacy_settings')} />;
      default:
        return null;
    }
  };

  if (authState === 'landing') {
    return <LandingScreen onGetStarted={() => setAuthState('login')} />;
  }
  if (authState === 'login') {
    return <LoginScreen onLogin={handleAttemptLogin} onSwitchToSignup={() => setAuthState('signup')} />;
  }
  if (authState === 'signup') {
    return <SignupScreen onSignup={handleSignup} onSwitchToLogin={() => setAuthState('login')} />;
  }

  return (
    <div className="h-screen w-screen max-w-lg mx-auto bg-gray-100 dark:bg-gray-900 flex flex-col font-sans relative shadow-2xl">
      <main className="flex-grow overflow-hidden pb-20">
        {renderContent()}
      </main>
      {!activeMatch && activeView !== 'edit_profile' && activeView !== 'privacy_settings' && <BottomNav activeView={activeView} appMode={appMode} onNavigate={setActiveView} />}
      {newMatchUser && currentUser && (
        <MatchNotification
            currentUser={currentUser}
            user={newMatchUser}
            appMode={appMode}
            onChat={() => {
                const match = matches.find(m => m.userIds.includes(newMatchUser.id) && m.mode === appMode);
                if (match) setActiveMatch(match);
                setNewMatchUser(null);
            }}
            onKeepSwiping={() => setNewMatchUser(null)}
        />
      )}
    </div>
  );
};

export default App;
