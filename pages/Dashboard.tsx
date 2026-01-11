import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Button } from '../components/Button';

export const Dashboard: React.FC = () => {
  const tasks = [
    { id: 1, text: "Refine 'Unique Value Proposition' in Lean Canvas", status: 'high' },
    { id: 2, text: "Upload 3 competitor pitch decks for analysis", status: 'medium' },
    { id: 3, text: "Draft initial email to 5 potential lead investors", status: 'medium' },
  ];

  const data = [
    { name: 'Mon', tasks: 2 },
    { name: 'Tue', tasks: 4 },
    { name: 'Wed', tasks: 3 },
    { name: 'Thu', tasks: 6 },
    { name: 'Fri', tasks: 4 },
    { name: 'Sat', tasks: 1 },
    { name: 'Sun', tasks: 1 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-3xl font-serif font-medium text-stone-900">Founder Dashboard</h1>
           <p className="text-stone-500 mt-1">Good morning. Here is your execution plan.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline">Refresh Data</Button>
           <Button>New Task</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Priorities */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
             <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">Today's Priorities</h2>
             <span className="text-xs text-stone-400">AI Curated</span>
          </div>
          <div className="space-y-3">
            {tasks.map(task => (
              <div key={task.id} className="group flex items-center p-4 bg-white border border-stone-200 hover:border-stone-400 transition-colors shadow-sm cursor-pointer">
                <div className={`w-1.5 h-1.5 rounded-full mr-4 ${task.status === 'high' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                <span className="flex-1 text-stone-700 font-medium">{task.text}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-stone-400 uppercase">Start</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Metrics */}
        <div className="space-y-4">
           <div className="flex items-center justify-between pb-2 border-b border-stone-200">
             <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">Velocity</h2>
          </div>
          <div className="bg-white border border-stone-200 p-4 h-[250px] shadow-sm">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                  <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#f5f5f4'}} 
                    contentStyle={{backgroundColor: '#1c1917', color: '#fafaf9', border: 'none', fontSize: '12px'}}
                  />
                  <Bar dataKey="tasks" fill="#1c1917" radius={[2, 2, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white border border-stone-200 p-6 shadow-sm">
           <h3 className="text-lg font-serif font-medium mb-2">Fundraising Readiness</h3>
           <div className="flex items-end gap-2 mb-4">
             <span className="text-4xl font-light">42%</span>
             <span className="text-sm text-stone-500 mb-1">Not Ready</span>
           </div>
           <div className="w-full bg-stone-100 h-2">
             <div className="bg-stone-900 h-full w-[42%]"></div>
           </div>
           <p className="text-sm text-stone-500 mt-4">
             Critical Gaps: Pitch Deck (Slide 4 missing), Financial Model (Incomplete).
           </p>
         </div>

         <div className="bg-white border border-stone-200 p-6 shadow-sm">
           <h3 className="text-lg font-serif font-medium mb-2">Runway</h3>
           <div className="flex items-end gap-2 mb-4">
             <span className="text-4xl font-light">8.5</span>
             <span className="text-sm text-stone-500 mb-1">Months</span>
           </div>
           <p className="text-sm text-stone-500">
             Based on current burn rate of $12k/mo. Targeted close date for Seed round: Nov 15.
           </p>
         </div>
      </div>
    </div>
  );
};