import type { LucideIcon } from 'lucide-react';
export interface Metric { name:string; score:number; detail:string; color:string; icon:LucideIcon; data:number[] }
export interface ConnectedApp { name:string; description:string; color:string; initial:boolean }
export interface ChatMessage { role:'assistant'|'user'; content:string }
