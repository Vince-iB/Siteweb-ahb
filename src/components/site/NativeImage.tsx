"use client";
import Image,{type ImageProps} from "next/image";
import {useNativeValue} from "./VisualPage";
export function NativeImage({field,src,...props}:ImageProps&{field:string}){const custom=useNativeValue(field);return <Image {...props} src={custom||src}/>;}
