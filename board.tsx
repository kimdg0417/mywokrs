import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Edit2, Lock, Plus, ArrowLeft, Image as ImageIcon } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  content: string;
  password: string; // for local demo only
  image?: string; // base64
  createdAt: number;
}

export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [view, setView] = useState<'list' | 'write' | 'read' | 'edit'>('list');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [password, setPassword] = useState('');
  const [image, setImage] = useState<string>('');

  // Password prompt state
  const [promptAction, setPromptAction] = useState<'edit' | 'delete' | null>(null);
  const [promptPassword, setPromptPassword] = useState('');
  const [promptError, setPromptError] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('robo_board_posts');
    if (saved) {
      try {
        setPosts(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const savePosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    localStorage.setItem('robo_board_posts', JSON.stringify(newPosts));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('이미지 크기는 5MB 이하여야 합니다.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (view === 'write') {
      const newPost: Post = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        content,
        password,
        image,
        createdAt: Date.now()
      };
      savePosts([newPost, ...posts]);
    } else if (view === 'edit' && selectedPost) {
      const updatedPosts = posts.map(p => 
        p.id === selectedPost.id ? { ...p, title, content, image } : p
      );
      savePosts(updatedPosts);
    }
    
    resetForm();
    setView('list');
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setPassword('');
    setImage('');
    setPromptAction(null);
    setPromptPassword('');
    setPromptError(false);
  };

  const goToWrite = () => {
    resetForm();
    setView('write');
  };

  const readPost = (post: Post) => {
    setSelectedPost(post);
    resetForm();
    setView('read');
  };

  const handleActionPrompt = (action: 'edit' | 'delete') => {
    setPromptAction(action);
    setPromptPassword('');
    setPromptError(false);
  };

  const confirmAction = () => {
    if (!selectedPost) return;
    
    if (promptPassword !== selectedPost.password) {
      setPromptError(true);
      return;
    }

    if (promptAction === 'delete') {
      const newPosts = posts.filter(p => p.id !== selectedPost.id);
      savePosts(newPosts);
      setView('list');
    } else if (promptAction === 'edit') {
      setTitle(selectedPost.title);
      setContent(selectedPost.content);
      setPassword(selectedPost.password); // allow changing password or keeping it? keep it simple and hidden
      setImage(selectedPost.image || '');
      setView('edit');
    }
    setPromptAction(null);
  };

  return (
    <div className="min-h-screen bg-background text-white relative flex flex-col font-sans">
      <Head>
        <title>Community Board | Robo.Eng</title>
      </Head>
      
      {/* Background Effect */}
      <div className="fixed inset-0 z-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

      {/* Nav */}
      <nav className="relative z-50 glass-card border-b-0 py-4 px-6 md:px-12 flex justify-between items-center bg-black/50 backdrop-blur-md">
        <Link href="/" className="font-orbitron text-xl font-bold tracking-wider text-neon-cyan hover:text-white transition-colors">
          ROBO.ENG
        </Link>
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-300 hover:text-neon-blue transition-colors font-bold tracking-wider">
          <ArrowLeft size={16} /> 홈으로 돌아가기
        </Link>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-grow max-w-5xl w-full mx-auto p-6 pt-12">
        <h1 className="font-orbitron text-3xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan border-b border-white/10 pb-4">
          COMMUNITY BOARD
        </h1>

        {/* LIST VIEW */}
        {view === 'list' && (
          <div className="space-y-6 animate-fade-in relative z-10">
            <div className="flex justify-end">
              <button onClick={goToWrite} className="flex items-center gap-2 px-5 py-2.5 bg-neon-blue/20 text-neon-blue border border-neon-blue/50 hover:bg-neon-blue hover:text-background font-bold rounded-lg transition-all duration-300">
                <Plus size={18} /> 새 글 작성
              </button>
            </div>
            
            <div className="bg-[#0B1220] border border-white/10 rounded-xl overflow-hidden shadow-xl shadow-neon-blue/5">
              <table className="w-full text-left">
                <thead className="bg-[#151c2c] border-b border-white/10 text-gray-400">
                  <tr>
                    <th className="py-4 px-6 font-semibold w-20 text-center">No</th>
                    <th className="py-4 px-6 font-semibold">제목</th>
                    <th className="py-4 px-6 font-semibold w-40 text-center">날짜</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {posts.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-12 text-center text-gray-500">등록된 게시글이 없습니다.</td>
                    </tr>
                  ) : (
                    posts.map((post, idx) => (
                      <tr 
                        key={post.id} 
                        onClick={() => readPost(post)}
                        className="hover:bg-white/5 cursor-pointer transition-colors group"
                      >
                        <td className="py-4 px-6 text-center text-gray-500">{posts.length - idx}</td>
                        <td className="py-4 px-6 text-gray-200 font-medium group-hover:text-neon-cyan transition-colors flex items-center gap-2">
                          {post.title}
                          {post.image && <ImageIcon size={14} className="text-neon-blue opacity-70" />}
                        </td>
                        <td className="py-4 px-6 text-center text-sm text-gray-500">
                          {new Date(post.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* WRITE / EDIT VIEW */}
        {(view === 'write' || view === 'edit') && (
          <div className="bg-[#0B1220] border border-white/10 rounded-xl p-8 shadow-xl max-w-3xl mx-auto animate-fade-in relative z-10">
            <h2 className="text-2xl font-bold mb-6">{view === 'write' ? '새 게시글 작성' : '게시글 수정'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-300">제목</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)} 
                  required 
                  placeholder="제목을 입력하세요" 
                  className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-colors"
                />
              </div>

              {view === 'write' && (
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-300">비밀번호 (수정/삭제용)</label>
                  <input 
                    type="password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                    placeholder="비밀번호를 지정하세요" 
                    className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-colors"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-300">첨부 이미지</label>
                <div className="border border-dashed border-white/20 rounded-lg p-6 bg-[#151c2c] text-center hover:border-neon-cyan transition-colors">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                    className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neon-blue/10 file:text-neon-blue hover:file:bg-neon-blue/20 cursor-pointer"
                  />
                  {image && (
                    <div className="mt-4 relative h-64 w-full rounded-md overflow-hidden bg-black flex items-center justify-center">
                      <img src={image} alt="Preview" className="max-h-full object-contain" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-300">내용</label>
                <textarea 
                  value={content} 
                  onChange={e => setContent(e.target.value)} 
                  required 
                  rows={8} 
                  placeholder="내용을 입력하세요" 
                  className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={() => setView(view === 'edit' ? 'read' : 'list')} className="px-6 py-3 rounded-lg text-gray-400 hover:text-white transition-colors">
                  취소
                </button>
                <button type="submit" className="px-6 py-3 rounded-lg bg-neon-blue text-background font-bold hover:bg-neon-cyan transition-colors">
                  {view === 'write' ? '등록하기' : '수정 완료'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* READ VIEW */}
        {view === 'read' && selectedPost && (
          <div className="bg-[#0B1220] border border-white/10 rounded-xl overflow-hidden shadow-xl animate-fade-in relative z-10">
            <div className="p-8 border-b border-white/5">
              <h2 className="text-2xl font-bold text-white mb-4">{selectedPost.title}</h2>
              <div className="flex text-sm text-gray-500 gap-4">
                <span>작성일: {new Date(selectedPost.createdAt).toLocaleString()}</span>
              </div>
            </div>
            
            <div className="p-8 min-h-[300px]">
              {selectedPost.image && (
                <div className="mb-8 relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden border border-white/10 flex justify-center bg-black/50 p-4">
                  <img src={selectedPost.image} alt="Attached" className="max-h-[500px] object-contain" />
                </div>
              )}
              <div className="whitespace-pre-wrap text-gray-300 leading-relaxed font-light">
                {selectedPost.content}
              </div>
            </div>

            <div className="p-6 border-t border-white/5 bg-[#151c2c] flex justify-between items-center">
              <button onClick={() => setView('list')} className="px-4 py-2 text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                <ArrowLeft size={16} /> 목록으로
              </button>
              <div className="flex gap-4">
                <button onClick={() => handleActionPrompt('edit')} className="flex items-center gap-2 px-4 py-2 rounded text-blue-400 hover:bg-blue-500/10 transition-colors bg-blue-500/5">
                  <Edit2 size={16} /> 수정
                </button>
                <button onClick={() => handleActionPrompt('delete')} className="flex items-center gap-2 px-4 py-2 rounded text-red-400 hover:bg-red-500/10 transition-colors bg-red-500/5">
                  <Trash2 size={16} /> 삭제
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* PASSWORD PROMPT MODAL */}
      {promptAction && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0B1220] border border-white/10 rounded-xl p-6 w-full max-w-sm shadow-2xl relative border-t-2 border-t-neon-cyan">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Lock size={20} className="text-neon-cyan" /> 
              {promptAction === 'edit' ? '수정 권한 확인' : '삭제 권한 확인'}
            </h3>
            <p className="text-gray-400 text-sm mb-4">게시글 작성 시 입력한 비밀번호를 입력해주세요.</p>
            
            <input 
              type="password" 
              value={promptPassword}
              onChange={e => setPromptPassword(e.target.value)}
              placeholder="비밀번호" 
              className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white mb-2 focus:border-neon-cyan focus:outline-none"
            />
            {promptError && <p className="text-red-400 text-sm mb-4">비밀번호가 일치하지 않습니다.</p>}
            
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setPromptAction(null)} className="px-4 py-2 rounded text-gray-400 hover:text-white transition-colors">
                취소
              </button>
              <button 
                onClick={confirmAction} 
                className={`px-4 py-2 rounded font-bold transition-colors shadow-lg ${
                  promptAction === 'delete' 
                    ? 'bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white border border-red-600/30' 
                    : 'bg-neon-cyan/20 text-neon-cyan hover:bg-neon-cyan hover:text-background border border-neon-cyan/30'
                }`}
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
