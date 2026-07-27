import {Line,LineChart,ResponsiveContainer} from 'recharts';
export default function Sparkline({data,color}:{data:number[];color:string}){return <div className="h-10 w-28"><ResponsiveContainer width="100%" height="100%"><LineChart data={data.map((v,i)=>({i,v}))}><Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false}/></LineChart></ResponsiveContainer></div>}
