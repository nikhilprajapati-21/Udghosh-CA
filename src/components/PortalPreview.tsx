import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Users, Award, Calendar, CheckCircle2, 
  Search, Bell, User, Clock, ShieldCheck, Zap, 
  ArrowRight, Sparkles, ChevronRight, CheckCircle, Flame, Plus, Gift
} from 'lucide-react';
import { TASKS, LEADERBOARD, PERKS, Task, LeaderboardEntry, Perk } from '../data';

export default function PortalPreview() {
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'leaderboard' | 'perks'>('overview');
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [perks, setPerks] = useState<Perk[]>(PERKS);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(LEADERBOARD);
  const [searchQuery, setSearchQuery] = useState('');
  const [claimNotification, setClaimNotification] = useState<string | null>(null);

  // Compute stats based on state
  const currentUser = leaderboard.find(u => u.isCurrentUser);
  const currentPoints = currentUser ? currentUser.points : 1850;
  const completedTasksCount = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasksCount = tasks.filter(t => t.status === 'Pending Review').length;

  // Handle claiming a task
  const handleClaimTask = (taskId: string, title: string, points: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: 'Pending Review' };
      }
      return t;
    }));

    triggerNotification(`Submitted "${title}" for review! +${points} points pending.`);
  };

  // Handle unlocking a perk
  const handleUnlockPerk = (perkId: string, title: string, pointsRequired: number) => {
    if (currentPoints < pointsRequired) return;

    // Deduct points from current user
    setLeaderboard(prev => prev.map(u => {
      if (u.isCurrentUser) {
        return { ...u, points: u.points - pointsRequired };
      }
      return u;
    }));

    // Mark perk as unlocked
    setPerks(prev => prev.map(p => {
      if (p.id === perkId) {
        return { ...p, unlocked: true };
      }
      return p;
    }));

    triggerNotification(`Unlocked: ${title}! Swag details sent to your email.`);
  };

  const triggerNotification = (message: string) => {
    setClaimNotification(message);
    setTimeout(() => {
      setClaimNotification(null);
    }, 4000);
  };

  return (
    <div className="relative w-full rounded-none border border-blue-500/20 bg-black overflow-hidden shadow-2xl shadow-blue-500/5" id="portal-preview-card">
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between border-b border-blue-500/20 bg-black px-6 py-4" id="portal-chrome">
        <div className="flex items-center space-x-3">
          {/* Traffic lights */}
          <div className="flex space-x-1.5">
            <span className="h-2.5 w-2.5 rounded-none bg-blue-500/30" />
            <span className="h-2.5 w-2.5 rounded-none bg-blue-500/30" />
            <span className="h-2.5 w-2.5 rounded-none bg-blue-500/30" />
          </div>
          <span className="text-blue-400/60 text-[10px] font-mono select-none border-l border-blue-500/20 pl-3 uppercase tracking-wider">
            portal.quantix.edu/ambassador
          </span>
        </div>

        {/* Search Bar & User Status */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-blue-400/60" />
            <input
              type="text"
              placeholder="SEARCH ASSETS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-48 rounded-none border border-blue-500/20 bg-black py-1.5 pl-8 pr-3 text-[10px] font-mono tracking-wider text-white placeholder-blue-400/30 outline-none focus:border-blue-500/40 transition uppercase"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button className="relative p-1 text-white/50 hover:text-blue-400 transition" aria-label="Notifications">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-blue-500 shadow-sm shadow-blue-500" />
            </button>
            <div className="h-6 w-px bg-blue-500/20" />
            <div className="flex items-center space-x-2">
              <img
                src={currentUser?.avatar}
                alt="User Avatar"
                className="h-6 w-6 rounded-none border border-blue-500/30 object-cover"
              />
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/75 hidden md:inline">Alex Chen</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main App Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]" id="portal-main-grid">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 border-r border-blue-500/20 bg-black p-4 space-y-6 flex flex-col justify-between" id="portal-sidebar">
          <div className="space-y-6">
            <div>
              <div className="text-blue-400/40 text-[9px] font-bold font-mono uppercase tracking-[0.15em] mb-3 px-2">
                Ambassador Hub
              </div>
              <nav className="space-y-1">
                {[
                  { id: 'overview', label: 'My Dashboard', icon: ShieldCheck },
                  { id: 'tasks', label: 'Active Tasks', icon: Clock, count: tasks.filter(t => t.status === 'Available').length },
                  { id: 'leaderboard', label: 'Leaderboard', icon: Award },
                  { id: 'perks', label: 'Exclusive Perks', icon: Gift }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-[10px] uppercase tracking-wider font-bold rounded-none transition-all ${
                        isActive
                          ? 'bg-blue-500/10 text-blue-400 border-l-2 border-blue-500'
                          : 'text-white/50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className={`h-4 w-4 ${isActive ? 'text-blue-400' : 'text-white/30'}`} />
                        <span>{tab.label}</span>
                      </div>
                      {tab.count !== undefined && tab.count > 0 && (
                        <span className="bg-blue-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-none shadow-sm shadow-blue-500/30">
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-2">
              <div className="text-blue-400/40 text-[9px] font-bold font-mono uppercase tracking-[0.15em] mb-2 px-2">
                Active Program
              </div>
              <div className="bg-black border border-blue-500/20 rounded-none p-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <Flame className="h-4 w-4 text-orange-400" />
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-white">6 Day Streak</span>
                </div>
                <div className="h-1 w-full bg-blue-950 rounded-none overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-none shadow-md shadow-blue-500" style={{ width: '85%' }} />
                </div>
                <p className="text-[9px] text-white/40 font-mono tracking-tight leading-normal">
                  Complete 1 task this week to lock in your ambassador stipend.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-blue-500/20 bg-blue-500/5 rounded-none p-3 space-y-2 mt-6 lg:mt-0">
            <div className="flex items-center space-x-1.5">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-blue-400">Cohort 2026</span>
            </div>
            <p className="text-[10px] text-white/60 font-light leading-normal">
              You are representing <strong className="text-blue-400 font-semibold">UC Berkeley</strong>. Current ranking: #3.
            </p>
          </div>
        </aside>

        {/* Inner Panel */}
        <main className="lg:col-span-9 p-6 bg-black" id="portal-inner-panel">
          <AnimatePresence mode="wait">
            {/* OVERVIEW PANEL */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
                id="panel-overview"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white uppercase tracking-wider">
                      My Performance
                    </h3>
                    <p className="text-xs text-white/50 font-light">
                      Real-time updates of your campus contributions.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 text-[9px] font-mono uppercase tracking-wider text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-none bg-blue-500/5">
                    <span className="h-1.5 w-1.5 rounded-none bg-blue-500 animate-pulse" />
                    <span>Live Tracking Cohort v1.0.3</span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Points', value: currentPoints, icon: Award, trend: '+150 this week' },
                    { label: 'Campus Signups', value: '128', icon: Users, trend: 'Target: 150' },
                    { label: 'Completed Tasks', value: `${completedTasksCount}/5`, icon: CheckCircle2, trend: `${pendingTasksCount} pending` },
                    { label: 'Stipend Unlocked', value: '$250/mo', icon: TrendingUp, trend: 'Fully qualified' }
                  ].map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={i}
                        className="p-4 rounded-none border border-blue-500/15 bg-black flex flex-col justify-between transition hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[9px] uppercase font-mono tracking-[0.1em] font-semibold text-blue-400/60">
                            {stat.label}
                          </span>
                          <Icon className="h-4 w-4 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-xl font-bold text-white mb-1">
                            {stat.value}
                          </div>
                          <div className="text-[9px] font-mono uppercase tracking-wide text-blue-400/40">
                            {stat.trend}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Mid Section layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Recent Tasks */}
                  <div className="md:col-span-7 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] uppercase tracking-widest font-mono font-bold text-white/40">
                        Priority Tasks
                      </h4>
                      <button
                        onClick={() => setActiveTab('tasks')}
                        className="text-[9px] font-bold uppercase tracking-wider text-white/60 hover:text-white transition flex items-center space-x-0.5"
                      >
                        <span>View All</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {tasks.slice(0, 3).map((task) => (
                        <div
                          key={task.id}
                          className="flex items-center justify-between p-3.5 rounded-none border border-blue-500/10 bg-black hover:border-blue-500/25 transition"
                        >
                          <div className="space-y-1.5 pr-2">
                            <span className="text-[8px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 bg-blue-500/5 text-blue-400 border border-blue-500/15">
                              {task.category}
                            </span>
                            <div className="text-xs font-bold text-white uppercase tracking-tight line-clamp-1">
                              {task.title}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 shrink-0">
                            <span className="text-xs font-mono font-bold text-blue-400">
                              +{task.points} pts
                            </span>
                            {task.status === 'Available' ? (
                              <button
                                onClick={() => handleClaimTask(task.id, task.title, task.points)}
                                className="px-3 py-1.5 text-[9px] uppercase tracking-wider font-black bg-blue-600 hover:bg-blue-500 text-white rounded-none transition"
                              >
                                Submit Work
                              </button>
                            ) : (
                              <span className={`text-[9px] font-mono uppercase tracking-wider font-bold px-2 py-1 rounded-none border ${
                                task.status === 'Completed' ? 'border-blue-500/35 text-blue-400 bg-blue-500/5' : 'border-blue-500/10 text-white/40'
                              }`}>
                                {task.status}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Leaderboard Glimpse */}
                  <div className="md:col-span-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] uppercase tracking-widest font-mono font-bold text-blue-400/50">
                        Top Performers
                      </h4>
                      <button
                        onClick={() => setActiveTab('leaderboard')}
                        className="text-[9px] font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 transition flex items-center space-x-0.5"
                      >
                        <span>View Rankings</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="rounded-none border border-blue-500/20 bg-black p-3 space-y-2.5">
                      {leaderboard.slice(0, 3).map((user) => (
                        <div
                          key={user.rank}
                          className={`flex items-center justify-between p-2 rounded-none transition ${
                            user.isCurrentUser ? 'bg-blue-500/10 border border-blue-500/30' : ''
                          }`}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className="text-xs font-mono font-bold text-blue-400/40 w-3">
                              #{user.rank}
                            </span>
                            <img src={user.avatar} className="h-7 w-7 rounded-none object-cover border border-blue-500/20" alt={user.name} />
                            <div>
                              <div className="text-xs font-bold text-white uppercase tracking-tight">
                                {user.name}
                              </div>
                              <div className="text-[9px] text-white/40 font-mono uppercase tracking-tight">
                                {user.university}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-blue-400">
                            {user.points} pts
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TASKS PANEL */}
            {activeTab === 'tasks' && (
              <motion.div
                key="tasks"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
                id="panel-tasks"
              >
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">
                    Active Tasks List
                  </h3>
                  <p className="text-xs text-white/50 font-light">
                    Complete weekly challenges to build experience and claim high-tier developer gear.
                  </p>
                </div>

                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 rounded-none border border-blue-500/10 bg-black hover:border-blue-500/25 transition gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-500/5 text-blue-400 border border-blue-500/15">
                            {task.category}
                          </span>
                          <span className="text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-500/10 text-blue-300 border border-blue-500/20">
                            {task.difficulty}
                          </span>
                          <span className="text-[9px] font-mono text-blue-400/40">
                            Due: {task.deadline}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-tight">
                          {task.title}
                        </h4>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end space-x-4 shrink-0">
                        <span className="text-sm font-mono font-bold text-blue-400">
                          +{task.points} pts
                        </span>
                        {task.status === 'Available' ? (
                          <button
                            onClick={() => handleClaimTask(task.id, task.title, task.points)}
                            className="px-4 py-2 text-[10px] font-black uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white rounded-none transition shadow-sm shadow-blue-500/15"
                          >
                            Submit Proof
                          </button>
                        ) : (
                          <span className="text-[9px] font-mono uppercase tracking-wider font-bold px-3 py-1.5 rounded-none border border-blue-500/20 text-blue-400 bg-blue-500/5">
                            {task.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* LEADERBOARD PANEL */}
            {activeTab === 'leaderboard' && (
              <motion.div
                key="leaderboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
                id="panel-leaderboard"
              >
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">
                    Leaderboard Standing
                  </h3>
                  <p className="text-xs text-white/50 font-light">
                    Highest campus advocates. Top 3 receive special stipends and priority career opportunities.
                  </p>
                </div>

                <div className="rounded-none border border-blue-500/20 bg-black overflow-hidden">
                  <div className="grid grid-cols-12 gap-2 p-3 border-b border-blue-500/10 text-[9px] font-mono text-blue-400/60 uppercase tracking-wider">
                    <div className="col-span-2 text-center">Rank</div>
                    <div className="col-span-6">Ambassador</div>
                    <div className="col-span-4 text-right pr-4">Points</div>
                  </div>

                  <div className="divide-y divide-blue-500/10 max-h-[310px] overflow-y-auto">
                    {leaderboard.map((user) => (
                      <div
                        key={user.rank}
                        className={`grid grid-cols-12 items-center gap-2 p-3 transition ${
                          user.isCurrentUser ? 'bg-blue-500/10' : 'hover:bg-blue-500/5'
                        }`}
                      >
                        <div className="col-span-2 flex justify-center">
                          <span className={`h-6 w-6 rounded-none flex items-center justify-center font-mono font-bold text-xs ${
                            user.rank === 1 ? 'bg-blue-500 text-white font-black shadow-sm shadow-blue-500/40' :
                            user.rank === 2 ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                            user.rank === 3 ? 'bg-blue-500/10 text-blue-400 border border-blue-500/15' : 'text-white/40'
                          }`}>
                            {user.rank}
                          </span>
                        </div>
                        <div className="col-span-6 flex items-center space-x-3">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="h-8 w-8 rounded-none object-cover border border-white/10"
                          />
                          <div>
                            <div className="text-xs font-bold text-white uppercase tracking-tight flex items-center space-x-1.5">
                              <span>{user.name}</span>
                              {user.isCurrentUser && (
                                <span className="text-[8px] uppercase tracking-widest font-mono font-black px-1.5 py-0.2 bg-white text-black">
                                  You
                                </span>
                              )}
                            </div>
                            <div className="text-[9px] text-white/40 font-mono uppercase tracking-tight">
                              {user.university}
                            </div>
                          </div>
                        </div>
                        <div className="col-span-4 text-right pr-4">
                          <span className="text-xs font-mono font-bold text-white">
                            {user.points.toLocaleString()} pts
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* PERKS PANEL */}
            {activeTab === 'perks' && (
              <motion.div
                key="perks"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
                id="panel-perks"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white uppercase tracking-wider">
                      Exclusive Rewards
                    </h3>
                    <p className="text-xs text-white/50 font-light">
                      Redeem your earned points for cool gear, tech products, or direct career accelerators.
                    </p>
                  </div>
                  <div className="text-xs font-semibold font-mono text-white/70 bg-black px-3 py-1.5 rounded-none border border-white/10">
                    My Balance: <span className="text-white font-black">{currentPoints} pts</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-1">
                  {perks.map((perk) => {
                    const isAffordable = currentPoints >= perk.pointsRequired;
                    return (
                      <div
                        key={perk.id}
                        className={`p-4 rounded-none border flex flex-col justify-between gap-4 transition bg-black ${
                          perk.unlocked 
                            ? 'border-blue-500/30 bg-blue-500/5' 
                            : isAffordable 
                              ? 'border-blue-500/15' 
                              : 'border-blue-500/5 opacity-50'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-500/5 text-blue-400 border border-blue-500/15">
                              {perk.category}
                            </span>
                            <span className="text-xs font-mono font-bold text-blue-400/80">
                              {perk.pointsRequired} pts
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-white uppercase tracking-tight">
                            {perk.title}
                          </h4>
                          <p className="text-[10px] text-white/50 font-light leading-normal">
                            {perk.description}
                          </p>
                        </div>

                        {perk.unlocked ? (
                          <div className="w-full text-center py-2 text-[9px] font-black uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-none flex items-center justify-center space-x-1">
                            <CheckCircle className="h-3 w-3" />
                            <span>Claimed / Unlocked</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleUnlockPerk(perk.id, perk.title, perk.pointsRequired)}
                            disabled={!isAffordable}
                            className={`w-full py-2 text-[9px] font-black uppercase tracking-widest rounded-none transition ${
                              isAffordable
                                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                                : 'bg-black text-white/20 border border-blue-500/5 cursor-not-allowed'
                            }`}
                          >
                            {isAffordable ? 'Redeem Reward' : 'Insufficient Points'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Interactive Toast Alert */}
      <AnimatePresence>
        {claimNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-4 right-4 left-4 sm:left-auto z-30 max-w-sm flex items-center space-x-3 bg-black border border-blue-500/30 rounded-none p-4 shadow-2xl shadow-blue-500/10"
            id="portal-toast"
          >
            <div className="h-8 w-8 rounded-none bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/20">
              <Zap className="h-4 w-4" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white leading-snug">
                Portal Update
              </p>
              <p className="text-[10px] text-white/60 font-light leading-normal line-clamp-2">
                {claimNotification}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
