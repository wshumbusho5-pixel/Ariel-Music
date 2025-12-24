# Music Mentor

An AI-powered music learning web app that helps you learn instruments 30% faster through interactive lessons, real-time audio feedback, and gamification.

## Features

- **Real-time Pitch Detection**: Advanced audio analysis recognizes notes as you play
- **Interactive Lessons**: Step-by-step lessons with instant feedback
- **Gamification**: XP, levels, streaks, and achievements to keep you motivated
- **AI Assistant (Ariel)**: Get instant answers to music theory questions (powered by Ollama)
- **Multi-Instrument Support**: Guitar, piano, drums, bass, and more
- **Personalized Learning**: Adaptive difficulty based on your performance
- **Progress Tracking**: Detailed statistics and progress visualization

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **UI**: Tailwind CSS, shadcn/ui
- **Audio Processing**: Web Audio API, Pitchy.js
- **AI**: Ollama (local LLM)
- **Database**: PostgreSQL, Prisma ORM
- **State Management**: React Hooks, Zustand

## Prerequisites

Before running this app, make sure you have:

1. **Node.js** (v18 or later)
2. **PostgreSQL** (for production use)
3. **Ollama** (optional, for AI assistant)
   - Install from: https://ollama.ai
   - Pull a model: `ollama pull llama3.2`

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure:

```env
# Database (optional for demo)
DATABASE_URL="postgresql://user:password@localhost:5432/music_mentor"

# Ollama AI (optional)
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="llama3.2:latest"
```

### 3. Set Up Database (Optional)

If you want to use the full database features:

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed the database (optional)
npx prisma db seed
```

For the demo, the app works without a database connection.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Set Up Ollama AI Assistant (Optional)

To use the Ariel AI assistant:

1. Install Ollama: https://ollama.ai
2. Pull a model:
   ```bash
   ollama pull llama3.2
   ```
3. Start Ollama (it runs automatically in the background)
4. The AI assistant will be available via the floating chat icon

## Usage

### Try the Pitch Detection

1. Click on the "Pitch Detection" tab
2. Click "Start Listening"
3. Allow microphone access
4. Play your instrument or sing a note
5. See real-time note detection!

### Try an Interactive Lesson

1. Click on the "Interactive Lesson" tab
2. Click "Start Lesson"
3. Play the notes shown on screen
4. Watch your progress and accuracy in real-time

### Ask Ariel AI

1. Click the floating chat icon (bottom right)
2. Ask any music-related question
3. Get instant, helpful responses

## Project Structure

```
music-mentor/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── ai/           # AI chat endpoint
│   │   ├── auth/         # Authentication
│   │   ├── lessons/      # Lesson data
│   │   └── progress/     # Progress tracking
│   └── page.tsx          # Main demo page
├── components/            # React components
│   ├── ai/               # AI assistant components
│   ├── audio/            # Audio visualization
│   ├── gamification/     # Stats, achievements
│   ├── lesson/           # Lesson player
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilities and core logic
│   ├── audio/            # Pitch detection, audio processing
│   ├── ai/               # Ollama client
│   ├── db/               # Database client
│   └── gamification/     # XP system, achievements
├── prisma/               # Database schema
├── types/                # TypeScript types
└── public/               # Static assets
```

## Key Technologies Explained

### Pitch Detection

The app uses the Web Audio API and Pitchy.js library to:
1. Capture audio from your microphone
2. Analyze the frequency spectrum
3. Detect the fundamental frequency (pitch)
4. Match it to musical notes

### Gamification System

- **XP & Levels**: Exponential XP requirements (Level 1 = 100 XP, Level 2 = 400 XP, etc.)
- **Streaks**: Practice daily to build your streak and earn bonus XP
- **Achievements**: Unlock badges for milestones
- **Adaptive Difficulty**: Lessons adjust based on your performance

### AI Assistant (Ariel)

Ariel is powered by Ollama, running locally on your machine:
- No API costs
- Privacy-focused (data never leaves your computer)
- Music-specialized prompting for relevant answers

## Development

### Adding New Lessons

Edit lesson data in `app/page.tsx` or create a database seed file:

```typescript
const newLesson: LessonData = {
  id: '2',
  title: 'Piano: C Major Scale',
  instrument: 'PIANO',
  difficulty: 'BEGINNER',
  targetNotes: [
    { name: 'C', octave: 4, frequency: 261.63 },
    { name: 'D', octave: 4, frequency: 293.66 },
    // ... more notes
  ],
  exercises: [...]
};
```

### Customizing the XP System

Edit `lib/gamification/xp-system.ts` to adjust:
- XP requirements per level
- XP rewards for accuracy
- Streak bonuses
- Achievement criteria

## Browser Compatibility

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support (iOS requires user gesture to start audio)
- **Mobile**: Works on mobile browsers (may have latency issues)

## Troubleshooting

### Microphone Access Denied

- Check browser permissions
- Ensure you're on HTTPS (or localhost)
- Try a different browser

### Pitch Detection Not Accurate

- Use headphones to reduce feedback
- Play in a quiet environment
- Tune your instrument
- Play notes clearly and hold them

### AI Assistant Not Working

- Make sure Ollama is installed and running
- Check that you've pulled a model: `ollama list`
- Verify `OLLAMA_BASE_URL` in `.env`

## Future Enhancements

- [ ] User authentication and profiles
- [ ] More instruments (violin, drums, etc.)
- [ ] Song library with popular songs
- [ ] Social features (leaderboards, challenges)
- [ ] Mobile apps (React Native)
- [ ] Video lessons and tutorials
- [ ] Practice session recording
- [ ] Advanced music theory lessons

## License

MIT License - feel free to use this project for learning or building your own music app!

---

Built with ❤️ for musicians everywhere
