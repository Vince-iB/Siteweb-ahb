'use client';
import {useState} from 'react';
import {safeImage} from '@/lib/sitePresentation';
import {staffAvatarUrl} from '@/lib/staffAvatars';

export function TeamCoachPortrait({photo,avatar,name,priority=false}:{photo?:string|null;avatar?:string|null;name:string;priority?:boolean}){
 const src=safeImage(photo||undefined,'');
 const [failed,setFailed]=useState(false);
 const isPhoto=!!src&&!failed;
 return <div className="ah-coach-avatar"><img src={isPhoto?src:staffAvatarUrl(avatar)} alt={isPhoto?`Portrait de ${name}`:'Avatar du clan'} loading={priority?"eager":"lazy"} onError={isPhoto?()=>setFailed(true):undefined}/></div>;
}
