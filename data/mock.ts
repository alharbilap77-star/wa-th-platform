
import { Sheikh, Mosque, Lecture } from '../types';

export const initialSheikhs: Sheikh[] = [
  { id: '1', name: 'الشيخ محمد بن علي', image: 'https://picsum.photos/seed/sheikh1/400/400', bio: 'أحد كبار العلماء في مدينة عدن.' },
  { id: '2', name: 'الشيخ صالح اليافعي', image: 'https://picsum.photos/seed/sheikh2/400/400', bio: 'إمام وخطيب متمكن وباحث إسلامي.' },
  { id: '3', name: 'الشيخ عبدالرحمن العدني', image: 'https://picsum.photos/seed/sheikh3/400/400', bio: 'متخصص في علوم القرآن والتفسير.' }
];

export const initialMosques: Mosque[] = [
  { id: '1', name: 'جامع أبان', location: 'كريتر', city: 'عدن', image: 'https://picsum.photos/seed/mosque1/600/400' },
  { id: '2', name: 'مسجد الفردوس', location: 'المنصورة', city: 'عدن', image: 'https://picsum.photos/seed/mosque2/600/400' },
  { id: '3', name: 'مسجد العيدروس', location: 'كريتر', city: 'عدن', image: 'https://picsum.photos/seed/mosque3/600/400' }
];

export const initialLectures: Lecture[] = [
  { 
    id: 'l1', 
    title: 'فضل الصيام والقيام', 
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    sheikhId: '1', 
    mosqueId: '1', 
    date: '2024-03-20',
    views: 1250
  },
  { 
    id: 'l2', 
    title: 'شرح كتاب التوحيد', 
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    sheikhId: '2', 
    mosqueId: '2', 
    date: '2024-03-18',
    views: 840
  },
  { 
    id: 'l3', 
    title: 'أهمية الأخلاق في المجتمع', 
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    sheikhId: '3', 
    mosqueId: '3', 
    date: '2024-03-15',
    views: 2100
  },
  { 
    id: 'l4', 
    title: 'حقوق الوالدين في الإسلام', 
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    sheikhId: '1', 
    mosqueId: '2', 
    date: '2024-03-10',
    views: 3400
  }
];
