import React, { useState, useEffect } from 'react';
import { Github, Mail, ExternalLink, Star, GitFork, Code2, Menu, X, ArrowRight, Calendar, Eye, Globe, Sparkles, Zap, Target, Users, ChevronRight } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [repos, setRepos] = useState([]);
  const [githubStats, setGithubStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  const roles = [
    'Web Developer',
    'Photo Editor',
    'Poster Designer',
    'Photographer'
  ];

  const githubUsername = 'rtayan';

  // Enhanced typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let currentIndex = typedText.length;
    
    if (isTyping) {
      if (currentIndex <= currentRole.length) {
        const timeout = setTimeout(() => {
          setTypedText(currentRole.slice(0, currentIndex + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsTyping(false), 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (currentIndex > 0) {
        const timeout = setTimeout(() => {
          setTypedText(currentRole.slice(0, currentIndex - 1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
  }, [typedText, roleIndex, isTyping, roles]);

  // Fetch GitHub data
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const reposResponse = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
        );
        const reposData = await reposResponse.json();
        const filteredRepos = reposData.filter(repo => !repo.fork);
        setRepos(filteredRepos);

        const userResponse = await fetch(`https://api.github.com/users/${githubUsername}`);
        const userData = await userResponse.json();
        setGithubStats(userData);

        setLoading(false);
      } catch (error) {
        console.error('Error fetching GitHub data:', error);
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [repos]);

  // Active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    const offset = 80;
    const elementPosition = element?.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth'
    });
    setIsMenuOpen(false);
  };

  const skills = {
    frontend: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript', level: 88 }
    ],
    backend: [
      { name: 'Python', level: 92 }
    ],
    tools: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 88 },
      { name: 'AI Tools', level: 85 },
      { name: 'Automation', level: 82 }
    ]
  };

  const featuredProjects = repos.slice(0, 3);

  const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={onClose}>
        <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-purple-500/30 shadow-2xl" onClick={e => e.stopPropagation()}>
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full transition-all z-10 border border-slate-700"
          >
            <X size={20} />
          </button>

          <div className="p-8 md:p-12">
            <div className="flex items-start gap-6 mb-8">
              <div className="p-5 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl">
                <Code2 className="text-white" size={36} />
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{project.name}</h2>
                <p className="text-slate-300 text-lg">{project.description || 'An innovative project showcasing modern development practices'}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {project.language && (
                <span className="px-5 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full text-purple-300 font-semibold">
                  {project.language}
                </span>
              )}
              <span className="px-5 py-2 bg-slate-800 rounded-full text-slate-200 flex items-center gap-2 border border-slate-700">
                <Star size={16} className="text-yellow-400" fill="currentColor" />
                {project.stargazers_count} stars
              </span>
              <span className="px-5 py-2 bg-slate-800 rounded-full text-slate-200 flex items-center gap-2 border border-slate-700">
                <GitFork size={16} className="text-slate-400" />
                {project.forks_count} forks
              </span>
            </div>

            <div className="space-y-8">
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 text-white">
                  <Sparkles className="text-purple-400" size={24} />
                  Key Features
                </h3>
                <ul className="space-y-3 text-slate-300 text-lg">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                    <span>Built with modern {project.language || 'development'} best practices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                    <span>Clean, maintainable code architecture</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                    <span>Fully documented and tested</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-4">
                <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Github size={20} />
                  View on GitHub
                </a>
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={20} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Sora:wght@300;400;500;600;700;800&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
          background: #000000;
        }

        h1, h2, h3 {
          font-family: 'Sora', sans-serif;
        }

        .reveal {
          opacity: 0;
          transform: translateY(50px);
          transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .revealed {
          opacity: 1;
          transform: translateY(0);
        }

        .typing-cursor::after {
          content: '|';
          animation: blink 1s infinite;
          color: #a78bfa;
          margin-left: 2px;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .float-animation {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 40px rgba(147, 51, 234, 0.4), 0 0 80px rgba(168, 85, 247, 0.2);
          }
          50% {
            box-shadow: 0 0 60px rgba(147, 51, 234, 0.6), 0 0 120px rgba(168, 85, 247, 0.3);
          }
        }

        .profile-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .card-hover {
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .card-hover:hover {
          transform: translateY(-12px) scale(1.02);
        }

        .mesh-bg {
          background-image: 
            radial-gradient(at 0% 0%, rgba(147, 51, 234, 0.2) 0px, transparent 50%),
            radial-gradient(at 100% 0%, rgba(168, 85, 247, 0.15) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(192, 132, 252, 0.2) 0px, transparent 50%),
            radial-gradient(at 0% 100%, rgba(147, 51, 234, 0.15) 0px, transparent 50%);
        }

        .grid-pattern {
          background-image: 
            linear-gradient(rgba(147, 51, 234, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 51, 234, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-2xl z-50 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Rt Ayan
            </div>

            <div className="hidden md:flex items-center gap-2">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`px-5 py-2.5 capitalize text-sm font-medium rounded-xl transition-all ${
                    activeSection === item 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {item}
                </button>
              ))}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all flex items-center gap-2"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-xl border-t border-slate-800/50">
            <div className="px-4 py-6 space-y-2">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize px-5 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative mesh-bg grid-pattern pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-500/30 rounded-full text-purple-300 text-sm font-semibold mb-8">
                <Sparkles size={16} />
                Available for opportunities
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-slate-200">Hi, I'm</span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Rt Ayan
                </span>
              </h1>
              
              <div className="text-2xl sm:text-3xl lg:text-4xl mb-8 h-14 flex items-center justify-center lg:justify-start">
                <span className="font-semibold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent typing-cursor">
                  {typedText}
                </span>
              </div>
              
              <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Creating stunning digital experiences through web development, creative design, and photography. 
                Passionate about bringing ideas to life with code and creativity.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg shadow-purple-500/50"
                >
                  View Projects <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl font-semibold transition-all flex items-center gap-2"
                >
                  Contact Me <Mail size={20} />
                </button>
              </div>
            </div>

            {/* Profile Image */}
            <div className="reveal flex justify-center lg:justify-end">
              <div className="relative float-animation">
                <div className="profile-glow w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-purple-500/30 bg-gradient-to-br from-purple-600 to-pink-600 p-2">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
                    <img 
                      src="/profile.png" 
                      alt="Rt Ayan" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-gradient-to-r from-slate-900 to-slate-800 border border-purple-500/30 rounded-xl backdrop-blur-xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                    <span className="text-sm font-semibold">Available for work</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative bg-gradient-to-b from-black via-slate-950/50 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Developer, Designer & Creative Professional
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal space-y-6 text-slate-300 text-lg leading-relaxed">
              <p className="text-xl">
                I'm a multi-talented creative professional with expertise in web development, photo editing, 
                poster design, and photography. I bring together technical skills and artistic vision to create 
                impactful digital experiences.
              </p>
              <p>
                With strong proficiency in <span className="text-purple-400 font-bold">Python</span> and 
                modern web technologies, I build responsive, user-friendly websites. My design skills in 
                photo editing and poster creation help me craft visually stunning content that captures attention.
              </p>
              <p>
                As a photographer, I have a keen eye for composition and lighting. Whether it's code, design, 
                or photography, I'm passionate about creating work that makes a lasting impression and tells 
                a compelling story.
              </p>
            </div>
            
            <div className="reveal grid grid-cols-2 gap-6">
              {[
                { icon: Code2, title: 'Web Development', desc: 'Building modern, responsive websites', color: 'purple' },
                { icon: Sparkles, title: 'Photo Editing', desc: 'Professional image enhancement', color: 'pink' },
                { icon: Target, title: 'Poster Design', desc: 'Eye-catching visual designs', color: 'blue' },
                { icon: Eye, title: 'Photography', desc: 'Capturing memorable moments', color: 'green' }
              ].map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all card-hover">
                  <item.icon className="text-purple-400 mb-4" size={36} />
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h2>
            <p className="text-slate-400 text-xl">Technologies I work with daily</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="reveal bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all">
                <h3 className="text-3xl font-bold mb-8 capitalize bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {category}
                </h3>
                <div className="space-y-8">
                  {skillList.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-4">
                        <span className="text-slate-200 font-semibold text-lg">{skill.name}</span>
                        <span className="text-purple-400 font-bold text-lg">{skill.level}%</span>
                      </div>
                      <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-gradient-to-b from-black via-slate-950/50 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                My Projects
              </span>
            </h2>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center py-32">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-4 border-purple-500/20"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 animate-spin"></div>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {repos.slice(0, 6).map((repo, index) => (
                <div
                  key={repo.id}
                  className="reveal bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all card-hover cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setSelectedProject(repo)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex-1">{repo.name}</h3>
                    {repo.stargazers_count > 0 && (
                      <div className="flex items-center gap-1 px-3 py-1 bg-slate-800 rounded-lg">
                        <Star size={14} className="text-yellow-400" fill="currentColor" />
                        <span className="text-sm font-semibold">{repo.stargazers_count}</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {repo.description || 'No description provided'}
                  </p>
                  
                  {repo.language && (
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-purple-600/10 border border-purple-500/30 rounded-lg text-purple-300 text-sm">
                        {repo.language}
                      </span>
                    </div>
                  )}
                  
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2">
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* GitHub Stats */}
      {githubStats && (
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="reveal text-center mb-20">
              <h2 className="text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  GitHub Stats
                </span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {[
                { label: 'Repositories', value: githubStats.public_repos },
                { label: 'Followers', value: githubStats.followers },
                { label: 'Following', value: githubStats.following },
                { label: 'Total Stars', value: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0) }
              ].map((stat, idx) => (
                <div key={idx} className="reveal bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50 text-center">
                  <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="reveal bg-gradient-to-br from-slate-900 to-slate-800 p-10 rounded-2xl border border-slate-700/50 text-center">
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-bold text-xl transition-all shadow-lg shadow-purple-500/50"
              >
                <Github size={24} />
                Visit My GitHub Profile
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-gradient-to-b from-black via-slate-950/50 to-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-slate-400 text-xl">
              Let's work together on your next project!
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="reveal space-y-6">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Mail className="text-purple-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold mb-3">Email</h3>
                <p className="text-slate-400">Reach out for collaborations</p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Github className="text-purple-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold mb-3">GitHub</h3>
                <a
                  href={`https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300"
                >
                  github.com/{githubUsername}
                </a>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Globe className="text-purple-400 mb-4" size={32} />
                <h3 className="text-2xl font-bold mb-3">Portfolio</h3>
                <a
                  href="https://rtayan.github.io/Ayanweb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300"
                >
                  rtayan.github.io/Ayanweb
                </a>
              </div>
            </div>
            
            <div className="reveal bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl focus:border-purple-500 focus:outline-none text-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Email</label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl focus:border-purple-500 focus:outline-none text-white"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Message</label>
                  <textarea
                    rows="5"
                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl focus:border-purple-500 focus:outline-none text-white resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/50"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-400">
              © 2024 Rt Ayan. Built with React & Tailwind CSS
            </div>
            <div className="flex gap-6">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-slate-400 hover:text-purple-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
};

export default Portfolio;
