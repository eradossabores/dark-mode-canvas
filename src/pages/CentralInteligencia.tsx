import { useEffect } from 'react';
import { CentralPanel } from '@/components/inteligencia/CentralPanel';
export default function CentralInteligencia(){
 useEffect(()=>{document.title='Central de Inteligência | ICETECH';},[]);
 return <CentralPanel/>;
}
