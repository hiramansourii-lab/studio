"use client"

import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Sparkles, 
  Flame, 
  Zap, 
  Trophy, 
  Clock, 
  ChevronRight, 
  LayoutDashboard, 
  BookOpen, 
  Settings, 
  Bell,
  Search,
  CheckCircle2,
  BrainCircuit,
  MessageSquare
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

import Background3D from '@/components/dashboard/Background3D';
import TiltCard from '@/components/dashboard/TiltCard';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { askStudentQuestion } from '@/ai/flows/ai-student-question-answering-flow';

// Mock Data
const WEEKLY_PROGRESS = [
  { day: 'Mon', study: 4.5, score: 78 },
  { day: 'Tue', study: 3.2, score: 82 },
  { day: 'Wed', study: 6.1, score: 85 },
  { day: 'Thu', study: 5.4, score: 81 },
  { day: 'Fri', study: 2.8, score: 88 },
  { day: 'Sat', study: 7.2, score: 92 },
  { day: 'Sun', study: 5.9, score: 87 },
];

const SKILLS_DATA = [
  { subject: 'Math', current: 85, target: 95 },
  { subject: 'Science', current: 72, target: 90 },
  { subject: 'Language', current: 91, target: 95 },
  { subject: 'Logic', current: 78, target: 92 },
  { subject: 'Speed', current: 65, target: 85 },
  { subject: 'Retention', current: 88, target: 94 },
];

const ACTIVE_COURSES = [
  { id: 1, name: 'Advanced Calculus', category: 'STEM', progress: 68, icon: BrainCircuit, color: 'text-indigo-400' },
  { id: 2, name: 'Quantum Physics', category: 'Science', progress: 45, icon: Zap, color: 'text-cyan-400' },
  { id: 3, name: 'Data Structures', category: 'CS', progress: 82, icon: LayoutDashboard, color: 'text-purple-400' },
  { id: 4, name: 'World History', category: 'Humanities', progress: 30, icon: BookOpen, color: 'text-emerald-400' },
];

const DEADLINES = [
  { id: 1, task: 'Calculus Quiz', course: 'Calculus', days: 1, status: 'urgent' },
  { id: 2, task: 'Lab Report', course: 'Physics', days: 3, status: 'upcoming' },
  { id: 3, task: 'Project Proposal', course: 'CS', days: 5, status: 'upcoming' },
  { id: 4, task: 'Reading Prep', course: 'History', days: -1, status: 'overdue' },
  { id: 5, task: 'Peer Review', course: 'English', days: 7, status: 'upcoming' },
];

const LEADERBOARD = [
  { rank: 1, name: 'Sophia L.', initials: 'SL', xp: 12450, score: 98, color: 'from-yellow-400 to-amber-600' },
  { rank: 2, name: 'James W.', initials: 'JW', xp: 11200, score: 95, color: 'from-gray-300 to-slate-400' },
  { rank: 3, name: 'Alex M. (You)', initials: 'AM', xp: 9840, score: 87, color: 'from-indigo-400 to-indigo-600' },
  { rank: 4, name: 'Elena R.', initials: 'ER', xp: 8500, score: 92, color: 'from-slate-500 to-slate-700' },
  { rank: 5, name: 'Marcus K.', initials: 'MK', xp: 7200, score: 84, color: 'from-slate-500 to-slate-700' },
];

export default function EduDashboard() {
  const [mounted, setMounted] = useState(false);
  const [aiMessage, setAiMessage] = useState("Need help with integrals? I've analyzed your weak spots — let's tackle Chapter 4 today.");
  const [isTyping, setIsTyping] = useState(true);
  const [leaderboardMode, setLeaderboardMode] = useState('weekly');

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsTyping(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleAiMessage = async () => {
    setIsTyping(true);
    try {
      // In a real app we'd use context.
      const res = await askStudentQuestion({ question: "Tell me something new about my progress." });
      setAiMessage(res.explanation);
    } catch {
      setAiMessage(m => m.includes("integrals") ? "Great work on the Quiz! You've jumped 5 spots in the leaderboard." : "Need help with integrals? I've analyzed your weak spots — let's tackle Chapter 4 today.");
    }
    setTimeout(() => setIsTyping(false), 1500);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-indigo-500/30 selection:text-white pb-20">
      <Background3D />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg neon-glow-primary">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Nova Learning OS
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {['Dashboard', 'Courses', 'Achievements', 'Settings'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-400 hover:text-white relative transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border border-[#05070F]" />
          </button>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/20 relative cursor-pointer">
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#05070F]" />
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 mt-28 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* [A] Hero Banner */}
          <TiltCard index={0} className="md:col-span-8 p-8 flex flex-col justify-center min-h-[220px]">
            <div className="flex items-center gap-2 text-indigo-400 mb-4 font-medium">
              <Sparkles className="w-4 h-4 animate-float" />
              <span className="text-xs uppercase tracking-widest">Active Analysis</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
              Good morning, <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Alex 👋</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-lg">
              You're on a <span className="text-indigo-300 font-semibold">14-day streak</span>. Your focus levels are 12% higher than last Tuesday.
            </p>
            <div className="mt-6 flex gap-3">
              <Button variant="default" className="bg-indigo-600 hover:bg-indigo-500 rounded-full px-6 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                Resume Calculus <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </TiltCard>

          {/* [B] Live Score Ring */}
          <TiltCard index={1} className="md:col-span-4 p-8 flex flex-col items-center justify-center text-center">
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-white/5"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={440}
                  initial={{ strokeDashoffset: 440 }}
                  animate={{ strokeDashoffset: 440 - (440 * 87) / 100 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="text-indigo-500 neon-glow-primary"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-4xl font-bold"
                >
                  87%
                </motion.span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500">Overall Score</span>
              </div>
            </div>
            <div className="grid grid-cols-3 w-full gap-2">
              {[
                { label: 'Accuracy', val: '92%' },
                { label: 'Speed', val: '4m/q' },
                { label: 'Growth', val: '+4%' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 p-2 rounded-xl">
                  <div className="text-xs text-slate-500 font-medium mb-1">{stat.label}</div>
                  <div className="text-sm font-semibold">{stat.val}</div>
                </div>
              ))}
            </div>
          </TiltCard>

          {/* [C] Weekly Progress Chart */}
          <TiltCard index={2} className="md:col-span-5 p-6 min-h-[400px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-semibold text-lg">Weekly Performance</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-[10px] text-slate-400 uppercase">Hours</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  <span className="text-[10px] text-slate-400 uppercase">Score</span>
                </div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY_PROGRESS}>
                  <defs>
                    <linearGradient id="colorStudy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="rgba(255,255,255,0.2)" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(5, 7, 15, 0.8)', 
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#F1F5F9'
                    }} 
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="study" 
                    stroke="#6366F1" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorStudy)" 
                    isAnimationActive 
                    animationDuration={1500}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#A855F7" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                    isAnimationActive 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TiltCard>

          {/* [D] Active Courses */}
          <TiltCard index={3} className="md:col-span-3 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg">Active Courses</h3>
              <button className="text-indigo-400 text-xs hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {ACTIVE_COURSES.map((course) => (
                <div key={course.id} className="group/item">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-white/5 ${course.color}`}>
                        <course.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium leading-none mb-1">{course.name}</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-tighter">{course.category}</div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400">{course.progress}%</div>
                  </div>
                  <Progress value={course.progress} className="h-1 bg-white/5" />
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-slate-400 hover:text-indigo-400 hover:bg-white/5 rounded-xl border border-white/5 transition-all">
              Launch Library
            </Button>
          </TiltCard>

          {/* [G] Upcoming Deadlines */}
          <TiltCard index={4} className="md:col-span-4 md:row-span-2 p-6 flex flex-col">
            <h3 className="font-semibold text-lg mb-6">Deadlines</h3>
            <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {DEADLINES.map((item) => (
                <div key={item.id} className="relative pl-6 pb-2 border-l border-white/10 last:border-0 group cursor-default">
                  <div className={`absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full ${
                    item.status === 'urgent' ? 'bg-amber-500 animate-pulse' : 
                    item.status === 'overdue' ? 'bg-rose-500 animate-pulse-slow shadow-[0_0_12px_rgba(244,63,94,0.5)]' : 
                    'bg-emerald-500'
                  }`} />
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-medium leading-tight group-hover:text-indigo-300 transition-colors">{item.task}</h4>
                    <Badge variant="outline" className={`text-[9px] h-5 ${
                      item.status === 'urgent' ? 'border-amber-500/20 text-amber-500' : 
                      item.status === 'overdue' ? 'border-rose-500/20 text-rose-500' : 
                      'border-white/10 text-slate-400'
                    }`}>
                      {item.days < 0 ? 'LATE' : `${item.days}D`}
                    </Badge>
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest">{item.course}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span className="text-xs text-slate-400">Next: Calculous Quiz</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
          </TiltCard>

          {/* [E] Stat Cards */}
          <div className="md:col-span-4 grid grid-cols-1 gap-4">
            <div className="grid grid-cols-2 gap-4">
              <TiltCard index={5} className="p-4 bg-gradient-to-br from-white/5 to-transparent border-rose-500/20">
                <Flame className="w-5 h-5 text-rose-500 mb-3 animate-float" />
                <div className="text-2xl font-bold tracking-tight">14</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Day Streak</div>
              </TiltCard>
              <TiltCard index={6} className="p-4 bg-gradient-to-br from-white/5 to-transparent border-cyan-500/20">
                <Zap className="w-5 h-5 text-cyan-400 mb-3" />
                <div className="text-2xl font-bold tracking-tight">2,840</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Total XP</div>
              </TiltCard>
            </div>
            <TiltCard index={7} className="p-4 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-between border-amber-500/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-amber-500/10">
                  <Trophy className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-xl font-bold leading-none">Rank #7</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-medium mt-1">Diamond League</div>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-[#05070F] bg-slate-800 text-[8px] flex items-center justify-center font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
            </TiltCard>
          </div>

          {/* [F] AI Tutor Chat */}
          <TiltCard index={8} className="md:col-span-4 p-6 bg-indigo-500/5 border-indigo-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BrainCircuit className="w-24 h-24 text-indigo-400" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center neon-glow-primary">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold leading-none">Nova AI Tutor</h3>
                <span className="text-[10px] text-indigo-400 animate-pulse">Online Assistant</span>
              </div>
            </div>
            <div className="min-h-[60px] mb-6">
              {isTyping ? (
                <div className="flex gap-1 items-center h-full">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                </div>
              ) : (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  className="text-sm text-slate-300 leading-relaxed italic"
                >
                  "{aiMessage}"
                </motion.p>
              )}
            </div>
            <Button 
              onClick={toggleAiMessage}
              className="w-full bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/30 text-indigo-100 rounded-xl"
            >
              Ask AI Tutor →
            </Button>
          </TiltCard>

          {/* [H] Skills Radar */}
          <TiltCard index={9} className="md:col-span-6 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg">Skills Spectrum</h3>
              <div className="flex gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-[10px] text-slate-400">CURRENT</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  <span className="text-[10px] text-slate-400">TARGET</span>
                </div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILLS_DATA}>
                  <PolarGrid stroke="rgba(255,255,255,0.05)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                  <Radar
                    name="Current"
                    dataKey="current"
                    stroke="#6366F1"
                    fill="#6366F1"
                    fillOpacity={0.4}
                  />
                  <Radar
                    name="Target"
                    dataKey="target"
                    stroke="#A855F7"
                    fill="#A855F7"
                    fillOpacity={0.1}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </TiltCard>

          {/* [I] Leaderboard */}
          <TiltCard index={10} className="md:col-span-6 p-6">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-semibold text-lg">Top Performers</h3>
              <div className="flex bg-white/5 rounded-full p-1 border border-white/5">
                <button 
                  onClick={() => setLeaderboardMode('weekly')}
                  className={`px-3 py-1 text-[10px] rounded-full transition-all ${leaderboardMode === 'weekly' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                >
                  WEEKLY
                </button>
                <button 
                  onClick={() => setLeaderboardMode('alltime')}
                  className={`px-3 py-1 text-[10px] rounded-full transition-all ${leaderboardMode === 'alltime' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                >
                  ALL-TIME
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <AnimatePresence mode="wait">
                {LEADERBOARD.map((user, idx) => (
                  <motion.div
                    key={user.rank + leaderboardMode}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex items-center gap-4 p-3 rounded-xl transition-all ${user.rank === 3 ? 'glass border-indigo-500/30' : 'hover:bg-white/5'}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br ${user.color}`}>
                      {user.rank === 1 ? '🥇' : user.initials}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-semibold">{user.name}</span>
                        <span className="text-xs text-indigo-400 font-bold">{user.xp.toLocaleString()} XP</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${user.score}%` }}
                          transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                          className={`h-full bg-gradient-to-r ${user.color}`} 
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </TiltCard>

        </div>
      </main>

      {/* Floating Action Menu (Mobile) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-50 glass rounded-full px-6 py-3 flex gap-8 items-center border border-white/10 shadow-2xl">
        <LayoutDashboard className="w-5 h-5 text-indigo-400" />
        <BookOpen className="w-5 h-5 text-slate-400" />
        <Settings className="w-5 h-5 text-slate-400" />
      </div>
    </div>
  );
}
