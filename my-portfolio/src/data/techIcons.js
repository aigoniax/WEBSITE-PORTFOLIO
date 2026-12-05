import {
    SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss3, SiSpringboot, SiPython, SiDjango,
    SiKotlin, SiAndroid, SiPostgresql, SiSupabase, SiMysql, SiFigma, SiCanva, SiGit, SiGithub,
    SiIntellijidea, SiAndroidstudio, SiPostman, SiC, SiTensorflow, SiMediapipe,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { TbBrandVscode } from 'react-icons/tb';
import {
    Database, LayoutTemplate, MousePointerClick, PenTool, Palette, Image as ImageIcon,
    Gamepad2, Feather, Bug, Puzzle, Mic,
} from 'lucide-react';

// Logo and brand colour for each skill or tag name.
// `dark` is used instead of `color` in dark mode when the brand colour is too dark to see.
const techIcons = {
    'React':                  { icon: SiReact,         color: '#149ECA', dark: '#61DAFB' },
    'JavaScript':             { icon: SiJavascript,    color: '#C9A800', dark: '#F7DF1E' },
    'Tailwind CSS':           { icon: SiTailwindcss,   color: '#06B6D4' },
    'HTML':                   { icon: SiHtml5,         color: '#E34F26' },
    'CSS':                    { icon: SiCss3,          color: '#1572B6', dark: '#3E9BDB' },
    'Java':                   { icon: FaJava,          color: '#E76F00' },
    'Spring Boot':            { icon: SiSpringboot,    color: '#6DB33F' },
    'Python':                 { icon: SiPython,        color: '#3776AB', dark: '#FFD43B' },
    'Django':                 { icon: SiDjango,        color: '#0C4B33', dark: '#44B78B' },
    'Kotlin':                 { icon: SiKotlin,        color: '#7F52FF' },
    'Android':                { icon: SiAndroid,       color: '#2DB86E', dark: '#3DDC84' },
    'Android SDK':            { icon: SiAndroid,       color: '#2DB86E', dark: '#3DDC84' },
    'PostgreSQL':             { icon: SiPostgresql,    color: '#4169E1', dark: '#6C8EF0' },
    'Supabase':               { icon: SiSupabase,      color: '#3ECF8E' },
    'MySQL':                  { icon: SiMysql,         color: '#00758F', dark: '#4FA8C7' },
    'SQL':                    { icon: Database,        color: '#4169E1', dark: '#6C8EF0' },
    'Figma':                  { icon: SiFigma,         color: '#F24E1E' },
    'Canva':                  { icon: SiCanva,         color: '#00C4CC' },
    'Git':                    { icon: SiGit,           color: '#F05032' },
    'GitHub':                 { icon: SiGithub,        color: '#181717', dark: '#FFFFFF' },
    'VS Code':                { icon: TbBrandVscode,   color: '#007ACC', dark: '#3CA4F0' },
    'IntelliJ IDEA':          { icon: SiIntellijidea,  color: '#FE315D' },
    'Android Studio':         { icon: SiAndroidstudio, color: '#2DB86E', dark: '#3DDC84' },
    'Postman':                { icon: SiPostman,       color: '#FF6C37' },
    'C':                      { icon: SiC,             color: '#283593', dark: '#A8B9CC' },
    'TensorFlow Lite':        { icon: SiTensorflow,    color: '#FF6F00' },
    'MediaPipe':              { icon: SiMediapipe,     color: '#0097A7', dark: '#26C6DA' },
    'Vosk':                   { icon: Mic,             color: '#722F37', dark: '#E8A7B0' },
    'UI/UX':                  { icon: LayoutTemplate,  color: '#A259FF' },
    'Prototyping':            { icon: MousePointerClick, color: '#A259FF' },
    'Wireframing':            { icon: PenTool,         color: '#A259FF' },
    'Graphic Design':         { icon: Palette,         color: '#E8577E' },
    'Thumbnails':             { icon: ImageIcon,       color: '#E8577E' },
    'Game Design':            { icon: Gamepad2,        color: '#7C4DFF', dark: '#A78BFA' },
    'Story Writing':          { icon: Feather,         color: '#A8803F', dark: '#D9BA7C' },
    'Bug Testing':            { icon: Bug,             color: '#E53935', dark: '#F87171' },
    'Feature Implementation': { icon: Puzzle,          color: '#2E7D32', dark: '#4ADE80' },
};

export default techIcons;
