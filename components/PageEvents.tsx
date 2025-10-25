'use client'
import { useEffect } from 'react'
import { track } from '@/lib/tracking'
export default function PageEvents(){ useEffect(()=>{ track('view_item',{ items:[{item_id:'S8NS-PRE-001'}], currency:'DKK', value:320 })},[]); return null }
