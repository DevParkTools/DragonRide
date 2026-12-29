'use strict';
const MP={on:false,hold:false,match:null};
THREE.ColorManagement.enabled=false;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a);
const canvas=$('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xff9a76,60,210);
const camera=new THREE.PerspectiveCamera(62,1,0.1,900);

const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const opt=Object.assign({sound:true,bloom:true,shake:true,flash:true,vib:true},load('dr_opt',{}));
const slots=load('dr_slots',[null,null,null]);

const hemi=new THREE.HemisphereLight(0xfff0e0,0x7a4a38,2.1);
const sun=new THREE.DirectionalLight(0xffd8a8,1.5);
sun.position.set(-4,5,-8);
const rim=new THREE.DirectionalLight(0xfff2e0,1.5);
rim.position.set(5,3,6);
scene.add(hemi,sun,rim);
