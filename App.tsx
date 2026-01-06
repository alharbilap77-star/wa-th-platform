
import React, { useState, useEffect, useRef } from 'react';
import { ViewType, Sheikh, Mosque, Lecture, User } from './types';
import { initialSheikhs, initialMosques, initialLectures } from './data/mock';
import { 
  Home as HomeIcon, 
  Users, 
  MapPin, 
  Settings as SettingsIcon, 
  PlusCircle, 
  Search, 
  User as UserIcon,
  Youtube,
  X,
  Trash2,
  Edit,
  Save,
  Image as ImageIcon,
  Lock,
  ShieldCheck,
  SearchX,
  ArrowRight,
  Heart,
  Moon,
  Sun,
  Upload,
  Play,
  Calendar,
  Eye,
  ExternalLink,
  LogIn,
  UserPlus,
  ArrowLeft,
  ShieldAlert,
  Key
} from 'lucide-react';

const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

// واجهة المصادقة (دخول / إنشاء حساب)
const AuthScreen: React.FC<{ 
  onAuth: (user: User) => void; 
  onSkip: () => void;
  isDark: boolean;
  registeredUsers: User[];
  onRegister: (user: User) => void;
}> = ({ onAuth, onSkip, isDark, registeredUsers, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const user = registeredUsers.find(u => u.email === email && u.password === password);
      if (user) {
        onAuth(user);
      } else {
        alert('بيانات الدخول غير صحيحة');
      }
    } else {
      if (registeredUsers.some(u => u.email === email)) {
        alert('البريد الإلكتروني مسجل مسبقاً');
        return;
      }
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        password,
        name,
        role: email.includes('admin') ? 'admin' : 'user'
      };
      onRegister(newUser);
      onAuth(newUser);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 islamic-pattern ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className={`w-full max-w-md p-10 rounded-[3rem] shadow-2xl border transition-all-custom animate-fade-in ${isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white/80 border-white/20'} backdrop-blur-xl`}>
        <div className="text-center mb-10">
          <div className="bg-emerald-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-900/20">
            <HomeIcon className="text-white w-10 h-10" />
          </div>
          <h1 className={`text-4xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>منصة وعظ</h1>
          <p className="text-slate-500 font-bold">مرحباً بك في بوابتك للمواعظ الإيمانية</p>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8 gap-2">
          <button onClick={() => setIsLogin(true)} className={`flex-1 py-3 rounded-xl font-black transition-all-custom ${isLogin ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-500'}`}>دخول</button>
          <button onClick={() => setIsLogin(false)} className={`flex-1 py-3 rounded-xl font-black transition-all-custom ${!isLogin ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-500'}`}>إنشاء حساب</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className={`block text-xs font-black mb-2 mr-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>الاسم الكامل</label>
              <div className="relative">
                <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input required type="text" value={name} onChange={e => setName(e.target.value)} className={`w-full pr-12 pl-6 py-4 rounded-2xl border outline-none font-bold ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200'}`} placeholder="أدخل اسمك" />
              </div>
            </div>
          )}
          <div>
            <label className={`block text-xs font-black mb-2 mr-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>البريد الإلكتروني</label>
            <div className="relative">
              <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className={`w-full pr-12 pl-6 py-4 rounded-2xl border outline-none font-bold ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200'}`} placeholder="name@example.com" />
            </div>
          </div>
          <div>
            <label className={`block text-xs font-black mb-2 mr-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className={`w-full pr-12 pl-6 py-4 rounded-2xl border outline-none font-bold ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200'}`} placeholder="••••••••" />
            </div>
          </div>
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl transition-all-custom shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-3">
            {isLogin ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            <span>{isLogin ? 'تسجيل الدخول' : 'تأكيد الإنشاء'}</span>
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col gap-4">
          <button onClick={onSkip} className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-black transition-all-custom ${isDark ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-500 hover:bg-slate-100'}`}>
            <span>تخطي والدخول كزائر</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [appMode, setAppMode] = useState<ViewType>(user ? 'HOME' : 'AUTH');
  const [currentView, setCurrentView] = useState<ViewType>('HOME');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');
  
  // حفظ المستخدمين المسجلين
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('registeredUsers');
    const defaultAdmin: User = { id: 'admin-1', email: 'admin@waaz.com', name: 'مدير النظام الأساسي', role: 'admin', password: 'admin558414' };
    if (!saved) return [defaultAdmin];
    const parsed = JSON.parse(saved);
    if (!parsed.some((u: User) => u.id === 'admin-1')) return [defaultAdmin, ...parsed];
    return parsed;
  });

  const [lectures, setLectures] = useState<Lecture[]>(() => {
    const saved = localStorage.getItem('lectures');
    return saved ? JSON.parse(saved) : initialLectures;
  });
  const [sheikhs, setSheikhs] = useState<Sheikh[]>(() => {
    const saved = localStorage.getItem('sheikhs');
    return saved ? JSON.parse(saved) : initialSheikhs;
  });
  const [mosques, setMosques] = useState<Mosque[]>(() => {
    const saved = localStorage.getItem('mosques');
    return saved ? JSON.parse(saved) : initialMosques;
  });
  
  // تحميل المفضلات بناءً على المستخدم الحالي
  const getFavKey = (type: string) => `${type}_${user?.id || 'guest'}`;

  const [favLecs, setFavLecs] = useState<string[]>(() => {
    const savedUser = localStorage.getItem('currentUser');
    const u = savedUser ? JSON.parse(savedUser) : null;
    return JSON.parse(localStorage.getItem(`favLecs_${u?.id || 'guest'}`) || '[]');
  });
  const [favSheikhs, setFavSheikhs] = useState<string[]>(() => {
    const savedUser = localStorage.getItem('currentUser');
    const u = savedUser ? JSON.parse(savedUser) : null;
    return JSON.parse(localStorage.getItem(`favSheikhs_${u?.id || 'guest'}`) || '[]');
  });
  const [favMosques, setFavMosques] = useState<string[]>(() => {
    const savedUser = localStorage.getItem('currentUser');
    const u = savedUser ? JSON.parse(savedUser) : null;
    return JSON.parse(localStorage.getItem(`favMosques_${u?.id || 'guest'}`) || '[]');
  });

  const [selectedSheikh, setSelectedSheikh] = useState<Sheikh | null>(null);
  const [selectedMosque, setSelectedMosque] = useState<Mosque | null>(null);

  const [adminTab, setAdminTab] = useState<'LECTURES' | 'SHEIKHS' | 'MOSQUES' | 'USERS'>('LECTURES');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formState, setFormState] = useState<any>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // حفظ المفضلات باستخدام مفتاح المستخدم الحالي
    const suffix = user?.id || 'guest';
    localStorage.setItem(`favLecs_${suffix}`, JSON.stringify(favLecs));
    localStorage.setItem(`favSheikhs_${suffix}`, JSON.stringify(favSheikhs));
    localStorage.setItem(`favMosques_${suffix}`, JSON.stringify(favMosques));
    
    localStorage.setItem('lectures', JSON.stringify(lectures));
    localStorage.setItem('sheikhs', JSON.stringify(sheikhs));
    localStorage.setItem('mosques', JSON.stringify(mosques));
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    if (user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
  }, [isDark, favLecs, favSheikhs, favMosques, lectures, sheikhs, mosques, registeredUsers, user]);

  const loadUserFavorites = (u: User | null) => {
    const suffix = u?.id || 'guest';
    setFavLecs(JSON.parse(localStorage.getItem(`favLecs_${suffix}`) || '[]'));
    setFavSheikhs(JSON.parse(localStorage.getItem(`favSheikhs_${suffix}`) || '[]'));
    setFavMosques(JSON.parse(localStorage.getItem(`favMosques_${suffix}`) || '[]'));
  };

  const handleLogin = (u: User) => {
    setUser(u);
    loadUserFavorites(u);
    setAppMode('HOME');
    setCurrentView('HOME');
  };

  const handleSkip = () => {
    const guestUser: User = { id: 'guest', name: 'زائر المنصة', email: '', role: 'user' };
    setUser(guestUser);
    loadUserFavorites(guestUser);
    setAppMode('HOME');
    setCurrentView('HOME');
  };

  const handleLogout = () => {
    setUser(null);
    loadUserFavorites(null); // العودة لمفضلة الزائر أو فارغ
    setAppMode('AUTH');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormState({ ...formState, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleFav = (type: 'lec' | 'sh' | 'mq', id: string) => {
    if (type === 'lec') setFavLecs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    if (type === 'sh') setFavSheikhs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    if (type === 'mq') setFavMosques(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const navigateTo = (view: ViewType, data?: any) => {
    if (view === 'SHEIKH_DETAIL') setSelectedSheikh(data);
    if (view === 'MOSQUE_DETAIL') setSelectedMosque(data);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleSaveLecture = () => {
    const videoId = getYoutubeId(formState.youtubeUrl || '');
    if (!formState.title || !videoId) {
      alert('يرجى التأكد من العنوان وصحة رابط اليوتيوب');
      return;
    }
    const thumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    if (editingItem) {
      setLectures(lectures.map(l => l.id === editingItem.id ? { ...l, ...formState, thumbnail } : l));
    } else {
      const newLec: Lecture = {
        id: Math.random().toString(36).substr(2, 9),
        title: formState.title,
        youtubeUrl: formState.youtubeUrl,
        thumbnail: thumbnail,
        sheikhId: formState.sheikhId || sheikhs[0]?.id || '1',
        mosqueId: formState.mosqueId || mosques[0]?.id || '1',
        date: new Date().toLocaleDateString('ar-YE'),
        views: 0
      };
      setLectures([newLec, ...lectures]);
    }
    setFormState({}); setEditingItem(null);
  };

  const handleSaveSheikh = () => {
    if (!formState.name) { alert('الاسم مطلوب'); return; }
    if (editingItem) {
      setSheikhs(sheikhs.map(s => s.id === editingItem.id ? { ...s, ...formState } : s));
    } else {
      const newSh: Sheikh = {
        id: Math.random().toString(36).substr(2, 9),
        name: formState.name,
        bio: formState.bio || '',
        image: formState.image || `https://picsum.photos/seed/${formState.name}/400/400`
      };
      setSheikhs([...sheikhs, newSh]);
    }
    setFormState({}); setEditingItem(null);
  };

  const handleSaveMosque = () => {
    if (!formState.name) { alert('اسم المسجد مطلوب'); return; }
    if (editingItem) {
      setMosques(mosques.map(m => m.id === editingItem.id ? { ...m, ...formState } : m));
    } else {
      const newMq: Mosque = {
        id: Math.random().toString(36).substr(2, 9),
        name: formState.name,
        location: formState.location || 'عدن',
        city: formState.city || 'عدن',
        image: formState.image || `https://picsum.photos/seed/${formState.name}/600/400`
      };
      setMosques([...mosques, newMq]);
    }
    setFormState({}); setEditingItem(null);
  };

  const deleteItem = (type: 'lec' | 'sh' | 'mq' | 'user', id: string) => {
    if (id === 'admin-1') {
      alert('خطأ حرج: لا يمكن حذف مدير النظام الأساسي!');
      return;
    }
    if (!window.confirm('هل أنت متأكد من الحذف؟')) return;
    if (type === 'lec') setLectures(prev => prev.filter(i => i.id !== id));
    else if (type === 'sh') setSheikhs(prev => prev.filter(i => i.id !== id));
    else if (type === 'mq') setMosques(prev => prev.filter(i => i.id !== id));
    else if (type === 'user') {
      if (id === user?.id) { alert('لا يمكنك حذف حسابك الحالي'); return; }
      setRegisteredUsers(prev => prev.filter(i => i.id !== id));
    }
  };

  const toggleUserRole = (id: string) => {
    if (id === 'admin-1') {
      alert('خطأ حرج: لا يمكن تعديل رتبة مدير النظام الأساسي!');
      return;
    }
    if (id === user?.id) { alert('لا يمكنك تغيير دورك بنفسك'); return; }
    setRegisteredUsers(prev => prev.map(u => u.id === id ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' } : u));
  };

  const getSheikhName = (id: string) => sheikhs.find(s => s.id === id)?.name || 'غير معروف';
  const getMosqueName = (id: string) => mosques.find(m => m.id === id)?.name || 'غير معروف';

  const renderLectureGrid = (lectureList: Lecture[]) => {
    if (lectureList.length === 0) return (
      <div className={`text-center p-16 rounded-[3rem] border-2 border-dashed ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
        <Youtube className="w-16 h-16 text-slate-300 mx-auto mb-6" />
        <h4 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>لا توجد محاضرات</h4>
        <p className="text-slate-400 font-bold max-w-xs mx-auto">لم نتمكن من العثور على أي محاضرات في هذا القسم حالياً.</p>
      </div>
    );
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-6 lg:gap-8">
        {lectureList.map(lecture => (
          <div key={lecture.id} className={`group flex flex-col h-full rounded-[2rem] overflow-hidden transition-all-custom transform hover:-translate-y-2 border ${isDark ? 'bg-slate-800 border-slate-700 shadow-xl shadow-black/20' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}>
            <div className="relative aspect-video cursor-pointer overflow-hidden" onClick={() => window.open(lecture.youtubeUrl, '_blank')}>
              <img src={lecture.thumbnail} alt={lecture.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                 <div className="bg-emerald-600 p-4 rounded-full text-white shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                   <Play className="w-8 h-8 fill-current" />
                 </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-white text-[11px] font-black flex items-center gap-1.5 border border-white/10">
                <Calendar className="w-3 h-3 text-emerald-400" />
                {lecture.date}
              </div>
              <button onClick={(e) => { e.stopPropagation(); toggleFav('lec', lecture.id); }} className={`absolute top-3 left-3 p-2.5 rounded-xl backdrop-blur-md transition-all-custom z-10 ${favLecs.includes(lecture.id) ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-black/20 text-white hover:bg-black/40'}`}>
                <Heart className={`w-4.5 h-4.5 ${favLecs.includes(lecture.id) ? 'fill-current' : ''}`} />
              </button>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className={`font-black text-lg lg:text-xl mb-6 line-clamp-2 leading-tight group-hover:text-emerald-500 transition-colors ${isDark ? 'text-white' : 'text-slate-800'}`}>{lecture.title}</h3>
              <div className="mt-auto space-y-3">
                <button onClick={() => navigateTo('SHEIKH_DETAIL', sheikhs.find(s => s.id === lecture.sheikhId))} className={`w-full flex items-center gap-3 font-bold text-xs p-3 rounded-2xl transition-all-custom text-right ${isDark ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700'}`}>
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-emerald-100 flex-shrink-0"><img src={sheikhs.find(s => s.id === lecture.sheikhId)?.image} className="w-full h-full object-cover" /></div>
                  <div className="flex-1 truncate"><span className="opacity-60 block text-[10px] mb-0.5">بصوت الشيخ:</span><span className="font-black">{getSheikhName(lecture.sheikhId)}</span></div>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <button onClick={() => navigateTo('MOSQUE_DETAIL', mosques.find(m => m.id === lecture.mosqueId))} className={`w-full flex items-center gap-3 font-bold text-xs p-3 rounded-2xl transition-all-custom text-right ${isDark ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700'}`}>
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 text-emerald-500"><MapPin className="w-4 h-4" /></div>
                  <div className="flex-1 truncate"><span className="opacity-60 block text-[10px] mb-0.5">في مسجد:</span><span className="font-black">{getMosqueName(lecture.mosqueId)}</span></div>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        const q = searchQuery.toLowerCase();
        const filteredLectures = lectures.filter(lecture => 
          lecture.title.toLowerCase().includes(q) || 
          getSheikhName(lecture.sheikhId).toLowerCase().includes(q) || 
          getMosqueName(lecture.mosqueId).toLowerCase().includes(q)
        );
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-800'}`}>{searchQuery ? `نتائج البحث عن: ${searchQuery}` : 'أحدث المحاضرات'}</h2>
            {filteredLectures.length > 0 ? renderLectureGrid(filteredLectures) : (
              <div className={`rounded-[3rem] p-20 text-center border shadow-sm ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                <SearchX className="w-16 h-16 text-slate-500 mx-auto mb-6" />
                <h3 className={`text-2xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>لم نجد نتائج</h3>
                <button onClick={() => setSearchQuery('')} className="mt-8 text-emerald-600 font-black px-6 py-2 border-2 border-emerald-100 rounded-2xl hover:bg-emerald-50 transition-colors">إلغاء البحث</button>
              </div>
            )}
          </div>
        );

      case 'SHEIKHS':
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-800'}`}>علماء ومشايخ اليمن</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {sheikhs.filter(s => s.name.includes(searchQuery)).map(sheikh => (
                <div key={sheikh.id} className={`p-8 rounded-3xl text-center shadow-sm hover:shadow-2xl transition-all-custom cursor-pointer border-2 relative group ${isDark ? 'bg-slate-800 border-slate-700 hover:border-emerald-500' : 'bg-white border-transparent hover:border-emerald-100'}`}>
                  <button onClick={(e) => { e.stopPropagation(); toggleFav('sh', sheikh.id); }} className={`absolute top-4 left-4 p-2 rounded-xl transition-all-custom z-10 ${favSheikhs.includes(sheikh.id) ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <Heart className={`w-4 h-4 ${favSheikhs.includes(sheikh.id) ? 'fill-current' : ''}`} />
                  </button>
                  <div onClick={() => navigateTo('SHEIKH_DETAIL', sheikh)}>
                    <img src={sheikh.image} className="mx-auto w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl mb-6 group-hover:scale-105 transition-transform" />
                    <h3 className={`font-black text-lg ${isDark ? 'text-white' : 'text-slate-800'}`}>{sheikh.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'MOSQUES':
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-800'}`}>بيوت الله والمراكز العلمية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mosques.filter(m => m.name.includes(searchQuery)).map(mosque => (
                <div key={mosque.id} className={`rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all-custom cursor-pointer border relative group ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-transparent'}`}>
                  <button onClick={(e) => { e.stopPropagation(); toggleFav('mq', mosque.id); }} className={`absolute top-4 left-4 p-2.5 rounded-2xl backdrop-blur-md transition-all-custom z-10 ${favMosques.includes(mosque.id) ? 'bg-red-500 text-white' : 'bg-black/20 text-white'}`}>
                    <Heart className={`w-5 h-5 ${favMosques.includes(mosque.id) ? 'fill-current' : ''}`} />
                  </button>
                  <div onClick={() => navigateTo('MOSQUE_DETAIL', mosque)}>
                    <div className="h-56 overflow-hidden"><img src={mosque.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
                    <div className="p-7">
                      <h3 className={`font-black text-2xl mb-3 ${isDark ? 'text-white' : 'text-slate-800'}`}>{mosque.name}</h3>
                      <div className="flex items-center gap-2 text-slate-500 font-bold"><MapPin className="w-5 h-5 text-emerald-500" /><span>{mosque.location} - {mosque.city}</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'ADMIN':
        if (!user || user.role !== 'admin') return <div className="p-20 text-center"><ShieldAlert className="w-20 h-20 text-red-500 mx-auto mb-6" /><h2 className="text-3xl font-black">عذراً، هذه اللوحة للمشرفين فقط</h2><button onClick={() => navigateTo('HOME')} className="mt-8 bg-emerald-600 text-white px-8 py-3 rounded-2xl font-black">العودة للرئيسية</button></div>;
        
        const youtubeIdForPreview = adminTab === 'LECTURES' ? getYoutubeId(formState.youtubeUrl || '') : null;
        const currentPreviewImage = adminTab === 'LECTURES' 
          ? (youtubeIdForPreview ? `https://img.youtube.com/vi/${youtubeIdForPreview}/mqdefault.jpg` : null)
          : formState.image;

        return (
          <div className="space-y-10 animate-fade-in max-w-6xl mx-auto pb-20">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div><h2 className="text-4xl font-black flex items-center gap-4"><ShieldCheck className="text-emerald-400 w-12 h-12" /> لوحة الإدارة</h2><p className="text-slate-400 font-bold mt-2">إدارة المحتوى والمستخدمين</p></div>
              <button onClick={() => navigateTo('HOME')} className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl font-black transition-colors">عودة للرئيسية</button>
            </div>
            
            <div className={`flex p-2 rounded-2xl shadow-xl gap-2 border flex-wrap ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
              {(['LECTURES', 'SHEIKHS', 'MOSQUES', 'USERS'] as const).map(tab => (
                <button key={tab} onClick={() => {setAdminTab(tab); setEditingItem(null); setFormState({});}} className={`flex-1 min-w-[120px] py-4 rounded-xl font-black transition-all-custom ${adminTab === tab ? 'bg-emerald-600 text-white shadow-lg' : isDark ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-500 hover:bg-slate-50'}`}>
                  {tab === 'LECTURES' ? 'المحاضرات' : tab === 'SHEIKHS' ? 'المشايخ' : tab === 'MOSQUES' ? 'المساجد' : 'المستخدمين'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-1">
                {adminTab !== 'USERS' ? (
                  <div className={`p-8 rounded-[2.5rem] shadow-xl border sticky top-10 ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100'}`}>
                    <h3 className="text-2xl font-black mb-8 flex items-center gap-3">{editingItem ? <Edit className="text-amber-500" /> : <PlusCircle className="text-emerald-500" />}{editingItem ? 'تعديل' : 'إضافة'}</h3>
                    <div className={`w-full aspect-video rounded-3xl border-2 border-dashed mb-6 overflow-hidden flex items-center justify-center ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      {currentPreviewImage ? <img src={currentPreviewImage} className="w-full h-full object-cover" alt="Preview" /> : <div className="text-center p-6">{adminTab === 'LECTURES' ? <Play className="w-10 h-10 mx-auto text-slate-400 mb-2" /> : <ImageIcon className="w-10 h-10 mx-auto text-slate-400 mb-2" />}<p className="text-xs font-bold text-slate-500">معاينة</p></div>}
                    </div>
                    <div className="space-y-4">
                      {adminTab === 'LECTURES' && (
                        <>
                          <input placeholder="العنوان" value={formState.title || ''} onChange={e => setFormState({...formState, title: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`} />
                          <input placeholder="رابط يوتيوب" value={formState.youtubeUrl || ''} onChange={e => setFormState({...formState, youtubeUrl: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`} />
                          <select value={formState.sheikhId || ''} onChange={e => setFormState({...formState, sheikhId: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`}>{sheikhs.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
                          <select value={formState.mosqueId || ''} onChange={e => setFormState({...formState, mosqueId: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`}>{mosques.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
                          <button onClick={handleSaveLecture} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2"><Save className="w-5 h-5" /> حفظ</button>
                        </>
                      )}
                      {adminTab === 'SHEIKHS' && (
                        <>
                          <input placeholder="اسم الشيخ" value={formState.name || ''} onChange={e => setFormState({...formState, name: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`} />
                          <div className="relative"><input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" /><button onClick={() => fileInputRef.current?.click()} className={`w-full p-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 font-bold ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}><Upload className="w-5 h-5 text-emerald-500" /><span>تحميل صورة</span></button></div>
                          <textarea placeholder="النبذة" value={formState.bio || ''} onChange={e => setFormState({...formState, bio: e.target.value})} className={`w-full p-4 rounded-2xl border h-32 ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`} />
                          <button onClick={handleSaveSheikh} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2"><Save className="w-5 h-5" /> حفظ</button>
                        </>
                      )}
                      {adminTab === 'MOSQUES' && (
                        <>
                          <input placeholder="اسم المسجد" value={formState.name || ''} onChange={e => setFormState({...formState, name: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`} />
                          <div className="relative"><input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" /><button onClick={() => fileInputRef.current?.click()} className={`w-full p-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 font-bold ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}><Upload className="w-5 h-5 text-emerald-500" /><span>تحميل صورة</span></button></div>
                          <input placeholder="المنطقة" value={formState.location || ''} onChange={e => setFormState({...formState, location: e.target.value})} className={`w-full p-4 rounded-2xl border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-slate-50'}`} />
                          <button onClick={handleSaveMosque} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2"><Save className="w-5 h-5" /> حفظ</button>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className={`p-8 rounded-[2.5rem] shadow-xl border sticky top-10 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                    <ShieldAlert className="w-12 h-12 text-emerald-500 mb-4" />
                    <h3 className="text-xl font-black mb-4">أمن النظام</h3>
                    <p className="text-slate-500 text-xs font-bold leading-relaxed mb-6">
                      كـ مشرف للنظام، يمكنك الاطلاع على بيانات الدخول لجميع المستخدمين لضمان الدعم الفني.
                      <br/><br/>
                      <span className="text-red-500 underline">ملاحظة:</span> حساب مدير النظام الأساسي محمي ضد أي تعديل.
                    </p>
                    <div className="space-y-4">
                      <div className="p-4 bg-emerald-500/10 rounded-2xl flex justify-between items-center"><span className="font-bold">المشرفين:</span><span className="font-black">{registeredUsers.filter(u => u.role === 'admin').length}</span></div>
                      <div className="p-4 bg-slate-500/10 rounded-2xl flex justify-between items-center"><span className="font-bold">المستخدمين:</span><span className="font-black">{registeredUsers.filter(u => u.role === 'user').length}</span></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-2 space-y-4">
                {adminTab === 'LECTURES' && lectures.map(lec => (
                  <div key={lec.id} className={`p-4 rounded-2xl border flex items-center justify-between transition-all-custom ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                    <div className="flex items-center gap-4"><img src={lec.thumbnail} className="w-16 h-10 rounded-lg object-cover" /><h4 className="font-black truncate max-w-xs">{lec.title}</h4></div>
                    <div className="flex gap-2"><button onClick={() => {setEditingItem(lec); setFormState(lec);}} className="p-2 text-amber-500 hover:bg-amber-500/10 rounded-lg"><Edit className="w-5 h-5" /></button><button onClick={() => deleteItem('lec', lec.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 className="w-5 h-5" /></button></div>
                  </div>
                ))}
                {adminTab === 'SHEIKHS' && sheikhs.map(sh => (
                  <div key={sh.id} className={`p-4 rounded-2xl border flex items-center justify-between transition-all-custom ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                    <div className="flex items-center gap-4"><img src={sh.image} className="w-12 h-12 rounded-full object-cover" /><h4 className="font-black">{sh.name}</h4></div>
                    <div className="flex gap-2"><button onClick={() => {setEditingItem(sh); setFormState(sh);}} className="p-2 text-amber-500 hover:bg-amber-500/10 rounded-lg"><Edit className="w-5 h-5" /></button><button onClick={() => deleteItem('sh', sh.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 className="w-5 h-5" /></button></div>
                  </div>
                ))}
                {adminTab === 'MOSQUES' && mosques.map(mq => (
                  <div key={mq.id} className={`p-4 rounded-2xl border flex items-center justify-between transition-all-custom ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                    <div className="flex items-center gap-4"><img src={mq.image} className="w-16 h-10 rounded-lg object-cover" /><h4 className="font-black">{mq.name}</h4></div>
                    <div className="flex gap-2"><button onClick={() => {setEditingItem(mq); setFormState(mq);}} className="p-2 text-amber-500 hover:bg-amber-500/10 rounded-lg"><Edit className="w-5 h-5" /></button><button onClick={() => deleteItem('mq', mq.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 className="w-5 h-5" /></button></div>
                  </div>
                ))}
                {adminTab === 'USERS' && registeredUsers.map(u => (
                  <div key={u.id} className={`p-5 rounded-3xl border flex flex-col gap-4 transition-all-custom ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} ${u.id === 'admin-1' ? 'border-emerald-500 ring-1 ring-emerald-500/20' : ''}`}>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl ${u.role === 'admin' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'}`}>{u.name.charAt(0)}</div>
                        <div className="min-w-0">
                          <h4 className="font-black truncate flex items-center gap-2">
                            {u.name}
                            {u.id === 'admin-1' && <span className="bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1"><ShieldCheck className="w-2.5 h-2.5" /> المدير الأساسي</span>}
                          </h4>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${u.role === 'admin' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{u.role === 'admin' ? 'مشرف' : 'مستخدم'}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                        {u.id !== 'admin-1' ? (
                          <>
                            <button onClick={() => toggleUserRole(u.id)} className={`p-2 rounded-xl transition-colors ${u.role === 'admin' ? 'bg-slate-100 text-slate-500 hover:bg-slate-200' : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'}`} title="تغيير الدور">
                              <ShieldCheck className="w-5 h-5" />
                            </button>
                            <button onClick={() => deleteItem('user', u.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl" title="حذف الحساب">
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </>
                        ) : (
                          <div className="p-2 text-emerald-500 flex items-center gap-1 text-[10px] font-bold"><Lock className="w-4 h-4" /> محمي</div>
                        )}
                      </div>
                    </div>

                    {/* بيانات الدخول كاشفة للمشرف */}
                    <div className={`p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                      <div className="space-y-1">
                        <p className="text-[10px] text-slate-500 font-bold uppercase flex items-center gap-1"><UserIcon className="w-3 h-3" /> البريد الإلكتروني</p>
                        <p className="text-sm font-bold truncate">{u.email || 'لا يوجد بريد'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-slate-500 font-bold uppercase flex items-center gap-1"><Key className="w-3 h-3" /> كلمة المرور</p>
                        <p className="text-sm font-black text-emerald-600 tracking-wider">
                          {u.password || '••••••••'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'SETTINGS':
        return (
          <div className="max-w-4xl mx-auto space-y-10 animate-fade-in pb-20">
            <div className={`rounded-[2.5rem] p-10 shadow-sm border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
              <div className="flex items-center justify-between mb-10 flex-wrap gap-6">
                <div><h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-800'}`}>الإعدادات العامة</h2><p className="text-slate-500 font-bold mt-1">خصص تجربتك في منصة وعظ</p></div>
                <div className="flex gap-4">
                  <button onClick={() => setIsDark(!isDark)} className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black transition-all-custom ${isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-slate-50 text-slate-800 border-slate-200'} border-2`}>
                    {isDark ? <Sun className="w-6 h-6 text-amber-400" /> : <Moon className="w-6 h-6 text-indigo-600" />}<span>{isDark ? 'النهار' : 'الليل'}</span>
                  </button>
                  <button onClick={handleLogout} className="flex items-center gap-3 px-6 py-3 rounded-2xl font-black bg-red-50 text-red-600 border-2 border-red-100 hover:bg-red-100 transition-all-custom"><span>خروج</span></button>
                </div>
              </div>
              <div className="space-y-12">
                <section>
                  <h3 className={`text-2xl font-black mb-8 flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-800'}`}><Heart className="text-red-500 fill-current" /> مفضلاتي</h3>
                  <div className="space-y-10">
                    {/* المحاضرات المفضلة */}
                    <div>
                      <h4 className={`font-black text-lg mb-4 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <Youtube className="w-5 h-5 text-emerald-500" /> المحاضرات ({favLecs.length})
                      </h4>
                      {favLecs.length > 0 ? renderLectureGrid(lectures.filter(l => favLecs.includes(l.id))) : <p className="text-slate-500 italic p-6 border-2 border-dashed border-slate-200 rounded-3xl text-center">لا توجد محاضرات في المفضلة بعد</p>}
                    </div>

                    {/* المشايخ المفضلون */}
                    <div>
                      <h4 className={`font-black text-lg mb-4 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <Users className="w-5 h-5 text-emerald-500" /> المشايخ ({favSheikhs.length})
                      </h4>
                      {favSheikhs.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {sheikhs.filter(s => favSheikhs.includes(s.id)).map(sh => (
                            <div key={sh.id} onClick={() => navigateTo('SHEIKH_DETAIL', sh)} className={`p-4 rounded-2xl border cursor-pointer hover:border-emerald-500 transition-all-custom text-center ${isDark ? 'bg-slate-700 border-slate-600 shadow-sm' : 'bg-slate-50 border-slate-200'}`}>
                              <img src={sh.image} className="w-16 h-16 rounded-full mx-auto mb-2 object-cover border-2 border-white shadow-sm" />
                              <span className={`block font-black text-xs truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>{sh.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : <p className="text-slate-500 italic p-6 border-2 border-dashed border-slate-200 rounded-3xl text-center">لا يوجد مشايخ في المفضلة بعد</p>}
                    </div>

                    {/* المساجد المفضلة */}
                    <div>
                      <h4 className={`font-black text-lg mb-4 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <MapPin className="w-5 h-5 text-emerald-500" /> المساجد ({favMosques.length})
                      </h4>
                      {favMosques.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {mosques.filter(m => favMosques.includes(m.id)).map(mq => (
                            <div key={mq.id} onClick={() => navigateTo('MOSQUE_DETAIL', mq)} className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer hover:border-emerald-500 transition-all-custom ${isDark ? 'bg-slate-700 border-slate-600 shadow-sm' : 'bg-slate-50 border-slate-200'}`}>
                              <img src={mq.image} className="w-16 h-12 rounded-xl object-cover shadow-sm flex-shrink-0" />
                              <div className="min-w-0">
                                <span className={`block font-black text-sm truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>{mq.name}</span>
                                <span className="text-[10px] text-slate-500 font-bold block truncate">{mq.location} - {mq.city}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : <p className="text-slate-500 italic p-6 border-2 border-dashed border-slate-200 rounded-3xl text-center">لا توجد مساجد في المفضلة بعد</p>}
                    </div>
                  </div>
                </section>
                {user?.role === 'admin' && (
                  <div className="pt-8 border-t border-slate-200">
                    <button onClick={() => navigateTo('ADMIN')} className="w-full flex items-center justify-center gap-3 py-5 rounded-[2rem] bg-slate-900 text-white font-black hover:bg-black transition-all-custom shadow-xl"><ShieldCheck className="w-6 h-6" /><span>دخول لوحة التحكم (للمشرفين)</span></button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'SHEIKH_DETAIL':
        if (!selectedSheikh) return null;
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <button onClick={() => setCurrentView('SHEIKHS')} className="flex items-center gap-2 text-emerald-600 font-black"><ArrowRight className="w-5 h-5" /> العودة للمشايخ</button>
            <div className={`p-10 rounded-[3rem] shadow-sm border flex flex-col md:flex-row items-center gap-10 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
              <div className="relative"><img src={selectedSheikh.image} className="w-48 h-48 rounded-full object-cover border-8 border-slate-50 shadow-xl" /><button onClick={() => toggleFav('sh', selectedSheikh.id)} className={`absolute bottom-2 right-2 p-3 rounded-2xl shadow-xl transition-all-custom ${favSheikhs.includes(selectedSheikh.id) ? 'bg-red-500 text-white' : 'bg-white text-slate-400'}`}><Heart className={`w-6 h-6 ${favSheikhs.includes(selectedSheikh.id) ? 'fill-current' : ''}`} /></button></div>
              <div className="text-center md:text-right flex-1"><h2 className={`text-4xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-800'}`}>{selectedSheikh.name}</h2><p className="text-slate-500 font-bold text-lg leading-relaxed">{selectedSheikh.bio}</p></div>
            </div>
            <div className="space-y-6"><h3 className={`text-2xl font-black flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-800'}`}>محاضرات الشيخ</h3>{renderLectureGrid(lectures.filter(l => l.sheikhId === selectedSheikh.id))}</div>
          </div>
        );

      case 'MOSQUE_DETAIL':
        if (!selectedMosque) return null;
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <button onClick={() => setCurrentView('MOSQUES')} className="flex items-center gap-2 text-emerald-600 font-black"><ArrowRight className="w-5 h-5" /> العودة للمساجد</button>
            <div className={`rounded-[3rem] overflow-hidden shadow-sm border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
              <div className="h-72 relative">
                <img src={selectedMosque.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-10 justify-between">
                  <div className="text-white"><h2 className="text-4xl font-black mb-2">{selectedMosque.name}</h2><p className="flex items-center gap-2 font-bold opacity-90"><MapPin className="w-5 h-5" /> {selectedMosque.location} - {selectedMosque.city}</p></div>
                  <button onClick={() => toggleFav('mq', selectedMosque.id)} className={`p-4 rounded-3xl shadow-2xl transition-all-custom ${favMosques.includes(selectedMosque.id) ? 'bg-red-500 text-white' : 'bg-white/20 text-white backdrop-blur-md'}`}><Heart className={`w-8 h-8 ${favMosques.includes(selectedMosque.id) ? 'fill-current' : ''}`} /></button>
                </div>
              </div>
            </div>
            <div className="space-y-6"><h3 className={`text-2xl font-black flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-800'}`}>محاضرات المسجد</h3>{renderLectureGrid(lectures.filter(l => l.mosqueId === selectedMosque.id))}</div>
          </div>
        );
      
      default: return null;
    }
  };

  if (appMode === 'AUTH') {
    return (
      <AuthScreen 
        isDark={isDark} 
        registeredUsers={registeredUsers} 
        onAuth={handleLogin} 
        onSkip={handleSkip} 
        onRegister={u => setRegisteredUsers([...registeredUsers, u])} 
      />
    );
  }

  return (
    <div className={`min-h-screen transition-all-custom font-cairo ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <aside className={`hidden md:flex flex-col w-80 h-screen fixed top-0 right-0 border-l p-8 z-20 shadow-sm transition-all-custom ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
        <div className="flex items-center gap-4 mb-12 px-2 cursor-pointer" onClick={() => navigateTo('HOME')}>
          <div className="bg-emerald-600 p-2.5 rounded-2xl shadow-lg shadow-emerald-900/20"><HomeIcon className="text-white w-7 h-7" /></div>
          <h1 className={`text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>منصة وعظ</h1>
        </div>
        <nav className="flex-1 space-y-3">
          {[
            { id: 'HOME', icon: HomeIcon, label: 'الرئيسية' },
            { id: 'SHEIKHS', icon: Users, label: 'المشايخ' },
            { id: 'MOSQUES', icon: MapPin, label: 'المساجد' },
            { id: 'SETTINGS', icon: SettingsIcon, label: user?.id === 'guest' ? 'الإعدادات' : 'حسابي ومفضلاتي' }
          ].map(item => (
            <button key={item.id} onClick={() => navigateTo(item.id as ViewType)} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black transition-all-custom ${currentView === item.id || (item.id === 'SHEIKHS' && currentView === 'SHEIKH_DETAIL') || (item.id === 'MOSQUES' && currentView === 'MOSQUE_DETAIL') ? 'bg-emerald-600 text-white shadow-2xl shadow-emerald-900/20' : isDark ? 'text-slate-400 hover:bg-slate-700 hover:text-white' : 'text-slate-500 hover:bg-slate-50 hover:text-emerald-700'}`}>
              <item.icon className="w-6 h-6" /><span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className={`mt-auto p-5 rounded-[2rem] flex items-center gap-4 border ${isDark ? 'bg-slate-700/50 border-slate-600' : 'bg-slate-50 border-slate-100'}`}>
           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-xl ${user?.role === 'admin' ? 'bg-emerald-600 shadow-lg shadow-emerald-900/20' : 'bg-slate-400'}`}>{user?.name.charAt(0)}</div>
           <div className="flex-1 min-w-0">
             <p className={`text-sm font-black truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>{user?.name}</p>
             <p className="text-[10px] text-emerald-500 font-bold uppercase">{user?.role === 'admin' ? 'مشرف المنصة' : user?.id === 'guest' ? 'زائر' : 'مستخدم'}</p>
           </div>
        </div>
      </aside>
      <main className="md:pr-80 flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className={`text-4xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {currentView === 'HOME' ? `مرحباً بك في وعظ` : 
               currentView === 'SHEIKHS' ? 'المشايخ الأجلاء' : 
               currentView === 'MOSQUES' ? 'المساجد العامرة' : 
               currentView === 'SETTINGS' ? 'إعدادات الحساب' : 
               currentView === 'ADMIN' ? 'لوحة التحكم' : 'التفاصيل'}
            </h1>
            <p className="text-slate-500 font-bold flex items-center gap-2"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>محاضرات ودروس إسلامية من قلب اليمن</p>
          </div>
          <div className="relative group w-full lg:max-w-lg">
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 group-focus-within:text-emerald-500 transition-colors" />
            <input type="text" placeholder="ابحث عن محاضرة، شيخ، أو مسجد..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className={`w-full border rounded-3xl py-4.5 pr-14 pl-6 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all-custom shadow-sm font-bold ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'}`} />
          </div>
        </header>
        {renderContent()}
      </main>
      <nav className={`md:hidden fixed bottom-6 left-6 right-6 flex justify-around items-center py-4 px-4 z-50 rounded-[2.5rem] shadow-2xl border backdrop-blur-xl ${isDark ? 'bg-slate-800/90 border-slate-700' : 'bg-white/90 border-white/20'}`}>
        {[
          { id: 'HOME', icon: HomeIcon, label: 'الرئيسية' },
          { id: 'SHEIKHS', icon: Users, label: 'المشايخ' },
          { id: 'MOSQUES', icon: MapPin, label: 'المساجد' },
          { id: 'SETTINGS', icon: SettingsIcon, label: 'حسابي' }
        ].map(item => (
          <button key={item.id} onClick={() => navigateTo(item.id as ViewType)} className={`flex flex-col items-center gap-1.5 transition-all-custom ${currentView === item.id ? 'text-emerald-500 scale-110' : 'text-slate-400'}`}>
            <item.icon className="w-7 h-7" /><span className="text-[9px] font-black">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
