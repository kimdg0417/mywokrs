// @ts-nocheck
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { Github, Linkedin, Mail, ChevronDown, Bot, BrainCircuit, Code, Cpu } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Head>
        <title>Robotics Software Engineer Portfolio</title>
      </Head>
      <main className="min-h-screen relative overflow-hidden bg-background">
        {/* Background Effects */}
        <div className="fixed inset-0 z-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
        <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-neon-blue/20 rounded-full blur-[150px] pointer-events-none z-0"></div>
        <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-neon-cyan/20 rounded-full blur-[150px] pointer-events-none z-0"></div>

        {/* Navigation */}
        <nav className="fixed w-full z-50 glass-card border-b-0 py-4 px-6 md:px-12 flex justify-between items-center transition-all">
          <h1 className="font-orbitron text-xl font-bold tracking-wider text-neon-cyan">ROBO.ENG</h1>
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium text-gray-300">
            <a href="#about" className="hover:text-neon-cyan transition-colors">About</a>
            <a href="#projects" className="hover:text-neon-cyan transition-colors">Projects</a>
            <a href="#skills" className="hover:text-neon-cyan transition-colors">Skills</a>
            <a href="#contact" className="hover:text-neon-cyan transition-colors">Contact</a>
            <Link href="/board" className="hover:text-neon-cyan transition-colors">Board</Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/10 text-neon-blue text-sm font-medium tracking-wider mb-4 animate-pulse">
              ROBOTICS SOFTWARE ENGINEER
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold leading-tight mb-4 tracking-tighter">
              ENGINEERING <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">BEYOND GRAVITY</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
              ROS, AI, Embedded 기술 기반의 <br className="hidden md:block" /> 자율 시스템을 개발하는 혁신적인 로봇 엔지니어 김동건입니다.
            </p>

            <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#projects" className="px-8 py-3.5 rounded-full font-bold bg-white text-background hover:bg-neon-cyan border border-transparent transition-all duration-300 text-center">
                EXPLORE PROJECTS
              </a>
              <Link href="/board" className="px-8 py-3.5 rounded-full font-bold bg-neon-blue/20 text-neon-blue border border-neon-blue/50 hover:bg-neon-blue hover:text-background transition-all duration-300 text-center">
                COMMUNITY BOARD (게시판)
              </Link>
              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3.5 rounded-full glass-card hover:border-neon-blue/50 hover:text-neon-blue transition-all">
                  <Github size={22} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3.5 rounded-full glass-card hover:border-neon-blue/50 hover:text-neon-blue transition-all">
                  <Linkedin size={22} />
                </a>
              </div>
            </div>
          </div>

          <a href="#about" className="absolute bottom-10 animate-bounce text-gray-500 hover:text-neon-cyan transition-colors">
            <ChevronDown size={32} />
          </a>
        </section>

        {/* About Section */}
        <section id="about" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2 space-y-6">
              <h2 className="font-orbitron text-3xl md:text-5xl font-bold">ABOUT ME</h2>
              <div className="w-20 h-1 bg-neon-blue shadow-[0_0_10px_#00f0ff]"></div>
              <p className="text-gray-300 leading-relaxed font-light text-lg">
                저는 로봇의 인지와 판단, 그리고 제어의 끝없는 가능성을 탐구합니다. 최첨단 로보틱스 기술과 인공지능을 융합하여 인간의 삶을 실질적으로 변화시키는 자율 주행 로봇 시스템을 설계하고 개발합니다.
              </p>
              <p className="text-gray-300 leading-relaxed font-light text-lg">
                기계적인 움직임에 인텔리전스를 부여하여, 어제 불가능했던 것을 오늘 현실로 만들어내는 것이 저의 목표입니다.
              </p>
            </div>
            <div className="md:w-1/2 relative">
              <div className="aspect-square max-w-md mx-auto glass-card rounded-2xl p-2 relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                <div className="w-full h-full bg-surface rounded-xl flex items-center justify-center border border-white/5 relative overflow-hidden">
                  <Bot size={120} className="text-gray-600 group-hover:text-neon-blue transition-colors duration-500 z-20" />
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity mix-blend-overlay"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="relative z-10 py-24 px-6 bg-black/40 border-y border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-orbitron text-3xl md:text-5xl font-bold inline-block relative">
                TECHNICAL ARSENAL
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-neon-cyan shadow-[0_0_10px_#00ffff]"></span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Skill Card 1 */}
              <div className="glass-card rounded-xl p-8 hover:-translate-y-2 transition-transform duration-300 group">
                <Bot className="text-neon-blue mb-6 border border-neon-blue/30 p-3 rounded-lg w-14 h-14 bg-neon-blue/10 group-hover:bg-neon-blue/20 transition-colors" />
                <h3 className="font-orbitron text-xl font-bold mb-4">ROS / ROS2</h3>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• Navigation Stack (Nav2)</li>
                  <li>• Sensor Fusion & Calibration</li>
                  <li>• Custom Node / Plugin Dev</li>
                  <li>• URDF, Gazebo Simulation</li>
                </ul>
              </div>

              {/* Skill Card 2 */}
              <div className="glass-card rounded-xl p-8 hover:-translate-y-2 transition-transform duration-300 group">
                <BrainCircuit className="text-neon-cyan mb-6 border border-neon-cyan/30 p-3 rounded-lg w-14 h-14 bg-neon-cyan/10 group-hover:bg-neon-cyan/20 transition-colors" />
                <h3 className="font-orbitron text-xl font-bold mb-4">AI / CV / SLAM</h3>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• LiDAR & Visual SLAM</li>
                  <li>• Deep Learning in Robotics</li>
                  <li>• OpenCV, PCL</li>
                  <li>• Object Detection & Tracking</li>
                </ul>
              </div>

              {/* Skill Card 3 */}
              <div className="glass-card rounded-xl p-8 hover:-translate-y-2 transition-transform duration-300 group">
                <Code className="text-neon-blue mb-6 border border-neon-blue/30 p-3 rounded-lg w-14 h-14 bg-neon-blue/10 group-hover:bg-neon-blue/20 transition-colors" />
                <h3 className="font-orbitron text-xl font-bold mb-4">Software Eng.</h3>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• Modern C++ / Python</li>
                  <li>• Multi-threading / IPC</li>
                  <li>• CI/CD & Docker</li>
                  <li>• System Architecture Design</li>
                </ul>
              </div>

              {/* Skill Card 4 */}
              <div className="glass-card rounded-xl p-8 hover:-translate-y-2 transition-transform duration-300 group">
                <Cpu className="text-neon-cyan mb-6 border border-neon-cyan/30 p-3 rounded-lg w-14 h-14 bg-neon-cyan/10 group-hover:bg-neon-cyan/20 transition-colors" />
                <h3 className="font-orbitron text-xl font-bold mb-4">Embedded</h3>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• RTOS (FreeRTOS)</li>
                  <li>• Microcontrollers (STM32)</li>
                  <li>• CAN, SPI, I2C 통신</li>
                  <li>• Motor Control (PID)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-16 text-center">ROBOTICS PROJECTS</h2>

          <div className="space-y-24">
            {/* Project 1 */}
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="lg:w-7/12 glass-card rounded-2xl p-2 relative group overflow-hidden h-[300px] md:h-[400px] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <Image
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop"
                  alt="Autonomous Mobile Robot"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="lg:w-5/12 space-y-6">
                <h3 className="font-orbitron text-2xl font-bold text-neon-blue">Autonomous Delivery AMR</h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  복잡한 실내 환경에서 동적 장애물을 회피하며 목적지까지 안전하게 주행하는 자율 이동 로봇 파이프라인 개발. 2D LiDAR 기반 SLAM과 DWA 로컬 플래너를 결합하여 개발.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">ROS</span>
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">C++</span>
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">NavStack</span>
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">Cartographer</span>
                </div>
                <button className="text-sm font-bold text-white border-b border-neon-blue pb-1 hover:text-neon-blue transition-colors">
                  VIEW DETAILS ↗
                </button>
              </div>
            </div>

            {/* Project 2: Reverse layout */}
            <div className="flex flex-col lg:flex-row-reverse gap-10 items-center">
              <div className="lg:w-7/12 glass-card rounded-2xl p-2 relative group overflow-hidden h-[300px] md:h-[400px] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <Image
                  src="https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1200&auto=format&fit=crop"
                  alt="Robot Arm Manipulation"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="lg:w-5/12 space-y-6">
                <h3 className="font-orbitron text-2xl font-bold text-neon-cyan">6-DoF Robotic Arm Manipulation</h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  컴퓨터 비전을 활용한 6자유도 로봇 팔 정밀 조작 시스템. 카메라 인식을 통해 객체의 Pose를 추정하고 궤적을 생성하여 빈 피킹(Bin-picking) 작업 수행.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">ROS2</span>
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">Python</span>
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">MoveIt2</span>
                  <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-medium">OpenCV</span>
                </div>
                <button className="text-sm font-bold text-white border-b border-neon-cyan pb-1 hover:text-neon-cyan transition-colors">
                  VIEW DETAILS ↗
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative z-10 py-24 px-6 border-t border-white/5 bg-[#050816]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 justify-between">
              
              {/* Left Info */}
              <div className="lg:w-1/2 space-y-8">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h2 className="font-bold text-2xl md:text-3xl text-white">Direct Inquiry: 이메일 문의</h2>
                </div>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  궁금하신 점이나 제안사항이 있으시면 아래 양식을 통해 직접 메일을 보내주세요. 확인 후 최대한 빨리 답변 드리겠습니다.
                </p>

                <div className="space-y-4 pt-4 text-gray-300">
                  <div className="flex">
                    <span className="font-bold w-32">Department:</span>
                    <span>로봇자동화공학부</span>
                  </div>
                  <div className="flex">
                    <span className="font-bold w-32">Tel:</span>
                    <span>010-1234-5678</span>
                  </div>
                  <div className="flex">
                    <span className="font-bold w-32">e-mail:</span>
                    <span>kimdg0417@dongyang.ac.kr</span>
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <div className="lg:w-1/2">
                <div className="bg-[#0B1220] border border-white/10 rounded-xl p-8 shadow-lg">
                  <form 
                    action="mailto:kimdg0417@dongyang.ac.kr"
                    method="POST"
                    encType="text/plain"
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-300">이름 / 소속</label>
                      <input type="text" name="이름 및 소속" required placeholder="성함을 입력해 주세요" className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors" />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-300">연락처 / 이메일</label>
                      <input type="text" name="연락처" required placeholder="답변받으실 연락처를 입력해 주세요" className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors" />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-300">문의 내용</label>
                      <textarea name="문의 내용" required placeholder="문의하실 내용을 입력해 주세요" rows={5} className="w-full bg-[#151c2c] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
                    </div>

                    <button type="submit" className="w-full bg-[#0052cc] hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-colors duration-300">
                      질문 보내기 (이메일 앱 열기)
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 py-8 text-center text-gray-500 text-sm border-t border-white/5">
          <p>© {new Date().getFullYear()} Robotics Software Engineer. System Operational.</p>
        </footer>
      </main>
    </>
  );
}
