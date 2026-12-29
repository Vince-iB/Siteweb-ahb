'use client'
import React from 'react'
import {usePartnerSeen} from '../../lib/stats'
/** Logo d'un partenaire sur la carte. `food` : carte filtrée sur la restauration, comptée à part. */
export function PartnerSpot({id,food=false,...rest}){
 const seen=usePartnerSeen(id,food?'restauration':'')
 return <a ref={seen} data-stat-partner={id} data-stat-map={food?'restauration':''} {...rest}/>
}
