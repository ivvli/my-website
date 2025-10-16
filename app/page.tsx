import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div style={{
      padding: '40px',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      {/* 图片+文字并排布局 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '40px',
        marginBottom: '30px'
      }}>
        {/* 图片在左侧 */}
        <Image
          src="/my-photo.jpg"
          alt="Ivyii的照片"
          width={300}
          height={200}
          style={{
            borderRadius: '12px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            objectFit: 'cover'
          }}
        />

        {/* 文字在右侧 */}
        <div>
          <h1 style={{
            fontSize: '2rem',
            color: '#FF6B00',
            marginBottom: '16px'
          }}>
            ✨ 我的第一个Next.js网站
          </h1>
          <p style={{
            fontSize: '1.2rem',
            lineHeight: '1.6',
            color: '#666'
          }}>
            🎨 欢迎来到ivvli的创意空间！
          </p>
        </div>
      </div>

      {/* 按钮组 */}
      <div style={{ display: 'flex', gap: '15px' }}>
        <Link href="/about" passHref>
          <button style={{
            background: '#FF6B00',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'all 0.3s',
            ':hover': {
              transform: 'scale(1.05)'
            }
          }}>
            了解更多
          </button>
        </Link>
        
        <Link href="mailto:ivyii@example.com" passHref>
          <button style={{
            background: 'transparent',
            color: '#FF6B00',
            padding: '12px 24px',
            borderRadius: '8px',
            border: '2px solid #FF6B00',
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'all 0.3s',
            ':hover': {
              background: '#FFF5EE'
            }
          }}>
            联系我
          </button>
        </Link>
      </div>
    </div>
  )
}