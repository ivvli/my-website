'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';

// 随机Emoji列表
const emojis = ['💃', '🎤', '✨', '🦄', '🔥', '🎧', '👑', '🍜'];

export default function About() {
  const [randomEmoji, setRandomEmoji] = useState('💃');
  
  // 趣味技能数据 (KPOP+MBTI主题)
  const skills = [
    { name: 'KPOP达人', value: 95, emoji: '🎤' },
    { name: 'ENFP能量', value: 100, emoji: '⚡' },
    { name: '随机舞蹈', value: 85, emoji: '💃' },
    { name: '认人专家', value: 90, emoji: '👀' },
    { name: '应援打call', value: 88, emoji: '📢' },
    { name: '熬夜刷MV', value: 120, emoji: '🌙' }
  ];

  useEffect(() => {
    setRandomEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
  }, []);

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '40px',
      background: 'linear-gradient(45deg, #f9f9f9, #fff8f0)',
      borderRadius: '20px',
      color: '#333' // 所有文字改为深灰色
    }}>
      {/* 标题 - 文字颜色加深 */}
      <h1 style={{
        fontSize: '3rem',
        textAlign: 'center',
        marginBottom: '40px',
        color: '#222', // 标题接近黑色
        animation: 'pulse 2s infinite'
      }}>
        {randomEmoji} ivvli {randomEmoji}
      </h1>

      {/* 雷达图容器 */}
      <div style={{ 
        position: 'relative', 
        width: '300px', 
        height: '300px',
        margin: '0 auto'
      }}>
        {/* 雷达图背景 */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at center, 
              transparent 0%, 
              transparent 20%, 
              rgba(255,20,147,0.1) 20%,
              rgba(255,20,147,0.1) 40%,
              transparent 40%,
              transparent 60%,
              rgba(100,149,237,0.1) 60%,
              rgba(100,149,237,0.1) 80%,
              transparent 80%
            )
          `,
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
        }}></div>

        {/* 技能区域 - KPOP粉色调 */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          clipPath: skills.map((_, i) => {
            const angle = (i * 360 / skills.length) - 90;
            const value = Math.min(skills[i].value, 100) / 100;
            return `polygon(50% 50%, ${50 + Math.cos(angle * Math.PI / 180) * 50}% ${50 + Math.sin(angle * Math.PI / 180) * 50}%, ${50 + Math.cos(angle * Math.PI / 180) * 50 * value}% ${50 + Math.sin(angle * Math.PI / 180) * 50 * value}%)`;
          }).join(', ')
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(255,20,147,0.6), rgba(100,149,237,0.8))',
            transition: 'all 0.5s'
          }}></div>
        </div>

        {/* 技能标签 - 添加emoji */}
        {skills.map((skill, i) => {
          const angle = (i * 360 / skills.length) - 90;
          return (
            <div 
              key={i}
              style={{
                position: 'absolute',
                left: `calc(50% + ${Math.cos(angle * Math.PI / 180) * 120}px)`,
                top: `calc(50% + ${Math.sin(angle * Math.PI / 180) * 120}px)`,
                transform: 'translate(-50%, -50%)',
                background: 'white',
                padding: '6px 12px',
                borderRadius: '15px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                color: '#222', // 标签文字加深
                transition: 'all 0.3s',
                ':hover': {
                  transform: 'translate(-50%, -50%) scale(1.15)',
                  background: 'linear-gradient(to right, #ff1493, #6495ed)',
                  color: 'white'
                }
              }}
            >
              {skill.emoji} {skill.name}
            </div>
          );
        })}
      </div>

      {/* 个性描述 - 文字颜色加深 */}
      <div style={{
        textAlign: 'center',
        marginTop: '50px',
        lineHeight: '1.8',
        color: '#444' // 正文深灰色
      }}>
        <p>
          <span style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>ENFP快乐修勾</span> 🐶<br/>
          白天：懒惰小人 💻<br/>
          晚上：精力充沛🌙<br/>
          人生信条：<span style={{ color: '#ff1493' }}>"在代码里写满应援弹幕"</span>
        </p>
      </div>

      {/* 返回按钮 - 改为KPOP应援色 */}
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link href="/">
          <button style={{
            background: 'linear-gradient(to right, #ff1493, #6495ed)',
            color: 'white',
            padding: '12px 25px',
            borderRadius: '30px',
            border: 'none',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s',
            ':hover': {
              transform: 'translateY(-3px)',
              boxShadow: '0 8px 20px rgba(255,20,147,0.3)'
            }
          }}>
            🏠 撤回
          </button>
        </Link>
      </div>

      {/* 全局动画 */}
      <style jsx global>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}