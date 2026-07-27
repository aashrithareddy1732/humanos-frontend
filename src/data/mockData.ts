import { Heart, Dumbbell, Brain, Target, BriefcaseBusiness } from 'lucide-react';
import type { ConnectedApp, Metric } from '../types';
export const metrics:Metric[]=[
 {name:'Health',score:84,detail:'Heart Rate, Sleep, Stress',color:'#a855f7',icon:Heart,data:[62,65,64,71,66,70,69,74]},
 {name:'Fitness',score:78,detail:'Steps, Workouts, Calories',color:'#2dd881',icon:Dumbbell,data:[50,55,68,58,54,63,57,70]},
 {name:'Mind',score:72,detail:'Stress, Focus, Mindfulness',color:'#38a9ff',icon:Brain,data:[45,49,60,52,48,58,55,62]},
 {name:'Productivity',score:88,detail:'Focus Time, Habits, Tasks',color:'#ff9f2e',icon:Target,data:[58,72,64,79,62,75,67,83]},
 {name:'Career',score:76,detail:'Skills, Learning, Progress',color:'#f43f8c',icon:BriefcaseBusiness,data:[48,50,59,52,65,57,70,64]},
];
export const weekly=[{day:'Mon',score:68,focus:55},{day:'Tue',score:72,focus:62},{day:'Wed',score:70,focus:70},{day:'Thu',score:78,focus:67},{day:'Fri',score:82,focus:76},{day:'Sat',score:79,focus:64},{day:'Sun',score:84,focus:80}];
export const connectedApps:ConnectedApp[]=[
 {name:'Google Calendar',description:'Sync events and protect focus time.',color:'#4285F4',initial:true},{name:'Fitbit',description:'Bring activity, sleep and heart data together.',color:'#00B0B9',initial:true},{name:'Health Connect',description:'Unify health data from Android apps.',color:'#34A853',initial:false},{name:'Apple Health',description:'Connect wellness and activity trends.',color:'#ef4f5f',initial:false},{name:'Microsoft To Do',description:'Turn priorities into a daily plan.',color:'#2564CF',initial:false},{name:'Notion',description:'Keep projects, notes and goals in sync.',color:'#8b8b99',initial:false}
];
