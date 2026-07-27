import {Activity} from 'lucide-react';
export default function Logo({compact=false}:{compact?:boolean}){return <div className="flex items-center gap-3 font-bold tracking-tight"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-glow"><Activity size={20}/></span>{!compact&&<span className="text-xl">HumanOS</span>}</div>}
