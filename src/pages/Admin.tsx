import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Image as ImageIcon, Check, X, LogIn, Settings, Package, Star, Upload, ArrowUp, ArrowDown } from 'lucide-react';
import { CATEGORIES as categories } from '../constants';

interface Product {
  id: number;
  title: string;
  desc: string;
  img: string;
  category: string;
  isFeatured?: boolean | number;
}

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  img: string;
  createdAt?: string;
}

interface Settings {
  address: string;
  phone: string;
  workingHours: string;
  workflowSteps?: string;
}

interface WorkflowStep {
  icon: string;
  title: string;
  description: string;
  color: string;
  img?: string;
}

import { defaultSettings } from '../context/SettingsContext';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<string>('products');

  useEffect(() => {
    setIsAdding(false);
    setEditingProduct(null);
  }, [activeTab]);

  const [products, setProducts] = useState<Product[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [settings, setSettings] = useState<Settings>({ address: '', phone: '', workingHours: '', workflowSteps: defaultSettings.workflowSteps });
  const [loading, setLoading] = useState(true);
  
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  const [newsSections, setNewsSections] = useState<{title: string, content: string, img: string}[]>([]);

  useEffect(() => {
    if (editingNews) {
      try {
        const parsed = JSON.parse(editingNews.content);
        if (Array.isArray(parsed)) {
          setNewsSections(parsed);
          return;
        }
      } catch (e) {
        // Parse HTML to sections
        const parser = new DOMParser();
        const doc = parser.parseFromString(editingNews.content, 'text/html');
        const parsedSections: { title: string; content: string; img: string }[] = [];
        
        let currentSection: { title: string; content: string; img: string } | null = null;
        
        Array.from(doc.body.children).forEach(child => {
          if (child.tagName.match(/^H[1-6]$/)) {
            if (currentSection && (currentSection.title || currentSection.content)) {
              parsedSections.push(currentSection);
            }
            currentSection = {
              title: child.textContent || '',
              content: '',
              img: ''
            };
          } else {
            if (!currentSection) {
              currentSection = { title: '', content: '', img: '' };
            }
            
            if (child.tagName === 'IMG') {
              if (!currentSection.img) {
                currentSection.img = (child as HTMLImageElement).src;
              }
            } else {
              const imgElement = child.querySelector('img');
              if (imgElement && !currentSection.img) {
                currentSection.img = imgElement.src;
                imgElement.remove();
              }
              let text = child.textContent || '';
              if (child.tagName === 'P') text += '\n\n';
              currentSection.content += text;
            }
          }
        });
        
        if (currentSection && (currentSection.title || currentSection.content)) {
          parsedSections.push(currentSection);
        }
        
        setNewsSections(parsedSections.length > 0 ? parsedSections : [{ title: '', content: editingNews.content, img: '' }]);
      }
    } else {
      setNewsSections([{ title: '', content: '', img: '' }]);
    }
  }, [editingNews?.id]); // Only run when the editing news item changes
  const [isAdding, setIsAdding] = useState(false);
  const [isAddingNews, setIsAddingNews] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      fetchData();
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'aothunplus' && password === 'L@ngtuBu0n') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      setLoginError('');
      setLoading(true);
      fetchData();
    } else {
      setLoginError('Tài khoản hoặc mật khẩu không đúng');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    setUsername('');
    setPassword('');
  };

  const fetchData = async () => {
    try {
      const [productsRes, settingsRes, newsRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/settings'),
        fetch('/api/news')
      ]);
      const productsData = await productsRes.json();
      const settingsData: any = await settingsRes.json();
      const newsData = await newsRes.json();
      
      setProducts(productsData);
      setSettings(prev => ({ ...defaultSettings, ...settingsData }));
      setNews(newsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  const fetchNews = async () => {
    try {
      const res = await fetch('/api/news');
      const data = await res.json();
      setNews(data);
    } catch (error) {
      console.error('Failed to fetch news:', error);
    }
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        alert('Lưu cài đặt thành công!');
      } else {
        alert('Có lỗi xảy ra khi lưu cài đặt.');
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
      alert('Có lỗi xảy ra khi lưu cài đặt.');
    } finally {
      setSavingSettings(false);
    }
  };

  const processImageUrl = (url: string) => {
    if (!url) return url;
    const gDriveRegex = /drive\.google\.com\/file\/d\/([^/]+)/;
    const match = url.match(gDriveRegex);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    }
    return url;
  };

  const handleSaveProduct = async (product: Product) => {
    try {
      if (product.id === 0) {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
        });
        if (res.ok) {
          fetchProducts();
          setIsAdding(false);
        }
      } else {
        const res = await fetch(`/api/products/${product.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
        });
        if (res.ok) {
          fetchProducts();
          setEditingProduct(null);
        }
      }
    } catch (error) {
      console.error('Failed to save product:', error);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProducts();
      }
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  const handleSaveNews = async (article: NewsArticle) => {
    try {
      const articleToSave = {
        ...article,
        content: JSON.stringify(newsSections)
      };

      if (articleToSave.id === 0) {
        const res = await fetch('/api/news', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(articleToSave),
        });
        if (res.ok) {
          fetchNews();
          setIsAddingNews(false);
          setEditingNews(null);
        } else {
          const data: any = await res.json();
          alert(data.error || 'Lỗi khi thêm bài viết');
        }
      } else {
        const res = await fetch(`/api/news/${articleToSave.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(articleToSave),
        });
        if (res.ok) {
          fetchNews();
          setEditingNews(null);
        } else {
          const data: any = await res.json();
          alert(data.error || 'Lỗi khi cập nhật bài viết');
        }
      }
    } catch (error) {
      console.error('Failed to save news:', error);
    }
  };

  const handleDeleteNews = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này?')) return;
    try {
      const res = await fetch(`/api/news/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchNews();
      }
    } catch (error) {
      console.error('Failed to delete news:', error);
    }
  };

  const compressImage = (file: File): Promise<File> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 800;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            if (blob) {
              const newFile = new File([blob], file.name.replace(/\.[^/.]+$/, "") + ".webp", {
                type: 'image/webp',
                lastModified: Date.now(),
              });
              resolve(newFile);
            } else {
              reject(new Error('Canvas to Blob failed'));
            }
          }, 'image/webp', 0.8);
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const uploadGenericImage = async (originalFile: File, namePrefix: string): Promise<string | null> => {
    setUploading(true);
    try {
      const file = await compressImage(originalFile);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('productName', namePrefix);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data: any = await res.json();
      
      if (res.ok) {
        return data.url;
      } else {
        alert(`Lỗi khi tải ảnh lên: ${data.error}`);
        return null;
      }
    } catch (error) {
      console.error('Lỗi upload ảnh:', error);
      alert('Đã xảy ra lỗi khi tải ảnh lên.');
      return null;
    } finally {
      setUploading(false);
    }
  };

  const uploadFile = async (originalFile: File, item: Product | NewsArticle, isNews = false) => {
    setUploading(true);
    try {
      const file = await compressImage(originalFile);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('productName', item.title);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data: any = await res.json();
      
      if (res.ok) {
        if (isNews) {
          if (item.id === 0) {
            setEditingNews({ ...(item as NewsArticle), img: data.url });
          } else {
            handleSaveNews({ ...(item as NewsArticle), img: data.url });
          }
        } else {
          if (item.id === 0) {
            setEditingProduct({ ...(item as Product), img: data.url });
          } else {
            handleSaveProduct({ ...(item as Product), img: data.url });
          }
        }
      } else {
        alert(`Lỗi khi tải ảnh lên: ${data.error}`);
      }
    } catch (error) {
      console.error('Failed to upload image:', error);
      alert('Lỗi khi tải ảnh lên. Vui lòng thử lại.');
    } finally {
      setUploading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, item: Product | NewsArticle, isNews = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file, item, isNews);
  };

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (activeTab === 'settings') return;
      
      const currentItem = activeTab === 'news' ? editingNews : editingProduct;
      if (!currentItem) return;
      
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        const hasImage = Array.from(e.clipboardData?.items || []).some(item => item.type.indexOf('image') !== -1);
        if (!hasImage) return;
      }

      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          e.preventDefault();
          const file = items[i].getAsFile();
          if (file) {
            uploadFile(file, currentItem, activeTab === 'news');
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [editingProduct, editingNews, activeTab]);

  const parsedWorkflowSteps: WorkflowStep[] = React.useMemo(() => {
    if (!settings.workflowSteps) return [];
    try {
      return JSON.parse(settings.workflowSteps);
    } catch (e) {
      return [];
    }
  }, [settings.workflowSteps]);

  const handleUpdateWorkflowStep = (index: number, field: keyof WorkflowStep, value: string) => {
    const newSteps = [...parsedWorkflowSteps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setSettings({ ...settings, workflowSteps: JSON.stringify(newSteps) });
  };

  const handleAddWorkflowStep = () => {
    const newSteps = [...parsedWorkflowSteps, { icon: 'Circle', title: 'Bước mới', description: 'Mô tả bước mới', color: 'bg-zinc-100 text-zinc-600', img: '' }];
    setSettings({ ...settings, workflowSteps: JSON.stringify(newSteps) });
  };

  const handleDeleteWorkflowStep = (index: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bước này?')) return;
    const newSteps = parsedWorkflowSteps.filter((_, i) => i !== index);
    setSettings({ ...settings, workflowSteps: JSON.stringify(newSteps) });
  };

  const handleMoveWorkflowStep = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === parsedWorkflowSteps.length - 1) return;
    const newSteps = [...parsedWorkflowSteps];
    const temp = newSteps[index];
    newSteps[index] = newSteps[direction === 'up' ? index - 1 : index + 1];
    newSteps[direction === 'up' ? index - 1 : index + 1] = temp;
    setSettings({ ...settings, workflowSteps: JSON.stringify(newSteps) });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Đang tải...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-zinc-100">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-zinc-900">Đăng nhập Admin</h1>
            <p className="text-zinc-500 mt-2">Vui lòng đăng nhập để quản lý hệ thống</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Tên đăng nhập</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                placeholder="Nhập tên đăng nhập"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                placeholder="Nhập mật khẩu"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
            >
              <LogIn size={20} />
              Đăng Nhập
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-zinc-900">Quản Trị Hệ Thống</h1>
          <button
            onClick={handleLogout}
            className="text-zinc-500 hover:text-zinc-900 font-medium transition-colors"
          >
            Đăng xuất
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 bg-zinc-200/50 p-1.5 rounded-xl mb-8 w-fit">
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'settings' ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
            }`}
          >
            <Settings size={18} />
            Cài Đặt Chung
          </button>
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'home' ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
            }`}
          >
            Trang Chủ
          </button>
          <div className="w-px bg-zinc-300 mx-1 my-2"></div>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'products' ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
            }`}
          >
            <Package size={18} />
            Tất Cả Sản Phẩm
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'news' ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
            }`}
          >
            Tin Tức
          </button>
          <button
            onClick={() => setActiveTab('workflow')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'workflow' ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
            }`}
          >
            Quy Trình
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === category.id ? 'bg-white text-orange-500 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-6 max-w-2xl">
            <h2 className="text-xl font-bold text-zinc-900 mb-6">Thông tin liên hệ (Header & Footer)</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Địa chỉ</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Số điện thoại / Zalo</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Giờ làm việc</label>
                <input
                  type="text"
                  value={settings.workingHours}
                  onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              <div className="pt-4 border-t border-zinc-100">
                <button
                  onClick={handleSaveSettings}
                  disabled={savingSettings}
                  className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  {savingSettings ? 'Đang lưu...' : 'Lưu Cài Đặt'}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-zinc-900">Quản Lý Tin Tức</h2>
              <button
                onClick={() => {
                  setIsAddingNews(true);
                  setEditingNews({ id: 0, title: '', slug: '', excerpt: '', content: '', img: '' });
                }}
                className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
              >
                <Plus size={20} />
                Thêm Bài Viết
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-200">
                      <th className="p-4 font-medium text-zinc-600">Hình ảnh</th>
                      <th className="p-4 font-medium text-zinc-600">Tiêu đề</th>
                      <th className="p-4 font-medium text-zinc-600">Ngày tạo</th>
                      <th className="p-4 font-medium text-zinc-600 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {news.map(article => (
                      <tr key={article.id} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                        <td className="p-4">
                          <img src={article.img} alt={article.title} className="w-16 h-16 object-cover rounded-lg" />
                        </td>
                        <td className="p-4 font-medium">{article.title}</td>
                        <td className="p-4 text-zinc-500">{article.createdAt ? new Date(article.createdAt.replace(' ', 'T')).toLocaleDateString('vi-VN') : ''}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setEditingNews(article)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors mr-2"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteNews(article.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {news.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-zinc-500">
                          Chưa có bài viết nào
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'workflow' && (
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-zinc-900">Quản Lý Quy Trình Làm Việc</h2>
              <div className="flex gap-2">
                <button
                  onClick={handleSaveSettings}
                  disabled={savingSettings}
                  className="flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-zinc-800 transition-colors disabled:opacity-50"
                >
                  {savingSettings ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                </button>
                <button
                  onClick={handleAddWorkflowStep}
                  className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
                >
                  <Plus size={20} />
                  Thêm Bước
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {parsedWorkflowSteps.map((step, index) => (
                <div key={index} className="flex flex-col md:flex-row gap-4 p-4 border border-zinc-200 rounded-lg bg-zinc-50 relative">
                  <div className="flex flex-col gap-2 absolute right-4 top-4">
                    <div className="flex gap-1">
                      <button onClick={() => handleMoveWorkflowStep(index, 'up')} disabled={index === 0} className="p-1.5 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 rounded disabled:opacity-30">
                        <ArrowUp size={16} />
                      </button>
                      <button onClick={() => handleMoveWorkflowStep(index, 'down')} disabled={index === parsedWorkflowSteps.length - 1} className="p-1.5 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 rounded disabled:opacity-30">
                        <ArrowDown size={16} />
                      </button>
                    </div>
                    <button onClick={() => handleDeleteWorkflowStep(index)} className="p-1.5 text-red-500 hover:bg-red-50 rounded mt-2 self-end">
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex-1 space-y-4 pr-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 mb-1">Tiêu đề</label>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => handleUpdateWorkflowStep(index, 'title', e.target.value)}
                          className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 mb-1">Icon (Tên từ lucide-react)</label>
                        <input
                          type="text"
                          value={step.icon}
                          onChange={(e) => handleUpdateWorkflowStep(index, 'icon', e.target.value)}
                          className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-500 mb-1">Mô tả</label>
                      <textarea
                        value={step.description}
                        onChange={(e) => handleUpdateWorkflowStep(index, 'description', e.target.value)}
                        className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm h-20 resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 mb-1">Màu sắc (Tailwind classes)</label>
                        <input
                          type="text"
                          value={step.color}
                          onChange={(e) => handleUpdateWorkflowStep(index, 'color', e.target.value)}
                          className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 mb-1">Hình ảnh (URL)</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={step.img || ''}
                            onChange={(e) => handleUpdateWorkflowStep(index, 'img', e.target.value)}
                            onPaste={async (e) => {
                              const items = e.clipboardData?.items;
                              if (!items) return;
                              for (let i = 0; i < items.length; i++) {
                                if (items[i].type.indexOf('image') !== -1) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  const file = items[i].getAsFile();
                                  if (file) {
                                    const url = await uploadGenericImage(file, `workflow_${index}`);
                                    if (url) {
                                      handleUpdateWorkflowStep(index, 'img', url);
                                    }
                                  }
                                  break;
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                            placeholder="https://..."
                          />
                          <label className="flex items-center justify-center px-4 py-2 bg-zinc-100 border border-zinc-300 rounded-lg cursor-pointer hover:bg-zinc-200 transition-colors text-sm text-zinc-700 whitespace-nowrap">
                            <span>Tải ảnh lên</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const url = await uploadGenericImage(file, `workflow_${index}`);
                                  if (url) {
                                    handleUpdateWorkflowStep(index, 'img', url);
                                  }
                                }
                              }} 
                              disabled={uploading} 
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {parsedWorkflowSteps.length === 0 && (
                <div className="text-center py-12 text-zinc-500 bg-zinc-50 rounded-lg border border-zinc-200">
                  Chưa có bước quy trình nào. Hãy thêm bước mới.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'home' && (
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-zinc-900">Quản Lý Trang Chủ</h2>
              <button
                onClick={handleSaveSettings}
                disabled={savingSettings}
                className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50"
              >
                {savingSettings ? 'Đang lưu...' : 'Lưu Thay Đổi'}
              </button>
            </div>
            
            <div className="space-y-8">
              <div className="p-4 bg-zinc-50 rounded-lg border border-zinc-200">
                <h3 className="text-lg font-bold text-zinc-900 mb-4">Phần Banner (Hero)</h3>
                <div className="space-y-4">
                  {(() => {
                    let heroData: any = {};
                    try {
                      heroData = JSON.parse(settings.heroSettings || '{}');
                    } catch (e) {}
                    return (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-zinc-700 mb-1">Hình nền (URL)</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={heroData.backgroundImage || ''}
                              onChange={(e) => {
                                const newData = { ...heroData, backgroundImage: e.target.value };
                                setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                              }}
                              onPaste={async (e) => {
                                const items = e.clipboardData?.items;
                                if (!items) return;
                                for (let i = 0; i < items.length; i++) {
                                  if (items[i].type.indexOf('image') !== -1) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    const file = items[i].getAsFile();
                                    if (file) {
                                      const url = await uploadGenericImage(file, 'hero-bg');
                                      if (url) {
                                        const newData = { ...heroData, backgroundImage: url };
                                        setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                                      }
                                    }
                                    break;
                                  }
                                }
                              }}
                              className="flex-1 px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                              placeholder="Nhập URL hoặc Ctrl+V để dán ảnh"
                            />
                            <label className="flex items-center justify-center px-4 py-2 bg-zinc-100 border border-zinc-300 rounded-lg cursor-pointer hover:bg-zinc-200 transition-colors whitespace-nowrap">
                              <span className="text-sm font-medium text-zinc-700">{uploading ? 'Đang tải...' : 'Tải ảnh lên'}</span>
                              <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                disabled={uploading}
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const url = await uploadGenericImage(file, 'hero-bg');
                                    if (url) {
                                      const newData = { ...heroData, backgroundImage: url };
                                      setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                                    }
                                  }
                                }}
                              />
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-zinc-700 mb-1">Badge (Nhãn nhỏ)</label>
                          <input
                            type="text"
                            value={heroData.badge || ''}
                            onChange={(e) => {
                              const newData = { ...heroData, badge: e.target.value };
                              setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                            }}
                            className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-1">Tiêu đề chính 1</label>
                            <input
                              type="text"
                              value={heroData.title1 || ''}
                              onChange={(e) => {
                                const newData = { ...heroData, title1: e.target.value };
                                setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                              }}
                              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-1">Tiêu đề chính 2 (Màu cam)</label>
                            <input
                              type="text"
                              value={heroData.title2 || ''}
                              onChange={(e) => {
                                const newData = { ...heroData, title2: e.target.value };
                                setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                              }}
                              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-zinc-700 mb-1">Mô tả</label>
                          <textarea
                            value={heroData.description || ''}
                            onChange={(e) => {
                              const newData = { ...heroData, description: e.target.value };
                              setSettings({ ...settings, heroSettings: JSON.stringify(newData) });
                            }}
                            className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-24"
                          />
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              <div className="p-4 bg-zinc-50 rounded-lg border border-zinc-200">
                <h3 className="text-lg font-bold text-zinc-900 mb-4">Hình ảnh Đại diện Danh mục (Trên Trang Chủ)</h3>
                <div className="space-y-6">
                  {categories.map(category => {
                    let catData: any = {};
                    try {
                      catData = JSON.parse(settings.categorySeo || '{}')[category.id] || {};
                    } catch (e) {}
                    
                    return (
                      <div key={category.id} className="border-b border-zinc-200 pb-4 last:border-0 last:pb-0">
                        <h4 className="font-medium text-zinc-800 mb-2">{category.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-zinc-500 mb-1">Hình ảnh (URL)</label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={catData.image || ''}
                                onChange={(e) => {
                                  try {
                                    const allData = JSON.parse(settings.categorySeo || '{}');
                                    if (!allData[category.id]) allData[category.id] = {};
                                    allData[category.id].image = e.target.value;
                                    setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                  } catch (err) {}
                                }}
                                onPaste={async (e) => {
                                  const items = e.clipboardData?.items;
                                  if (!items) return;
                                  for (let i = 0; i < items.length; i++) {
                                    if (items[i].type.indexOf('image') !== -1) {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      const file = items[i].getAsFile();
                                      if (file) {
                                        const url = await uploadGenericImage(file, `cat-${category.id}`);
                                        if (url) {
                                          try {
                                            const allData = JSON.parse(settings.categorySeo || '{}');
                                            if (!allData[category.id]) allData[category.id] = {};
                                            allData[category.id].image = url;
                                            setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                          } catch (err) {}
                                        }
                                      }
                                      break;
                                    }
                                  }
                                }}
                                className="flex-1 px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                                placeholder="Để trống để dùng ảnh mặc định (Hỗ trợ Ctrl+V)"
                              />
                              <label className="flex items-center justify-center px-3 py-2 bg-zinc-100 border border-zinc-300 rounded-lg cursor-pointer hover:bg-zinc-200 transition-colors whitespace-nowrap">
                                <span className="text-xs font-medium text-zinc-700">{uploading ? 'Đang tải...' : 'Tải lên'}</span>
                                <input
                                  type="file"
                                  className="hidden"
                                  accept="image/*"
                                  disabled={uploading}
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const url = await uploadGenericImage(file, `cat-${category.id}`);
                                      if (url) {
                                        try {
                                          const allData = JSON.parse(settings.categorySeo || '{}');
                                          if (!allData[category.id]) allData[category.id] = {};
                                          allData[category.id].image = url;
                                          setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                        } catch (err) {}
                                      }
                                    }
                                  }}
                                />
                              </label>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-zinc-500 mb-1">Mô tả ngắn (Trên trang chủ)</label>
                            <textarea
                              value={catData.description || ''}
                              onChange={(e) => {
                                try {
                                  const allData = JSON.parse(settings.categorySeo || '{}');
                                  if (!allData[category.id]) allData[category.id] = {};
                                  allData[category.id].description = e.target.value;
                                  setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                } catch (err) {}
                              }}
                              className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm h-10"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'settings' && activeTab !== 'news' && activeTab !== 'workflow' && activeTab !== 'home' && (
          <>
            {activeTab !== 'products' && (
              <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-6 mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-zinc-900">Nội dung Trang {categories.find(c => c.id === activeTab)?.name}</h2>
                  <button
                    onClick={handleSaveSettings}
                    disabled={savingSettings}
                    className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50"
                  >
                    {savingSettings ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                  </button>
                </div>
                
                {(() => {
                  let catData: any = {};
                  try {
                    catData = JSON.parse(settings.categorySeo || '{}')[activeTab] || {};
                  } catch (e) {}
                  
                  return (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-1">Tiêu đề (Title)</label>
                        <input
                          type="text"
                          value={catData.title || ''}
                          onChange={(e) => {
                            try {
                              const allData = JSON.parse(settings.categorySeo || '{}');
                              if (!allData[activeTab]) allData[activeTab] = {};
                              allData[activeTab].title = e.target.value;
                              setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                            } catch (err) {}
                          }}
                          className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-1">Mô tả ngắn (Description)</label>
                        <textarea
                          value={catData.description || ''}
                          onChange={(e) => {
                            try {
                              const allData = JSON.parse(settings.categorySeo || '{}');
                              if (!allData[activeTab]) allData[activeTab] = {};
                              allData[activeTab].description = e.target.value;
                              setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                            } catch (err) {}
                          }}
                          className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-24"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-sm font-medium text-zinc-700">Nội dung chi tiết (Các đoạn)</label>
                          <button
                            type="button"
                            onClick={() => {
                              try {
                                const allData = JSON.parse(settings.categorySeo || '{}');
                                if (!allData[activeTab]) allData[activeTab] = {};
                                let sections = [];
                                try {
                                  sections = JSON.parse(allData[activeTab].seoContent || '[]');
                                  if (!Array.isArray(sections)) sections = [];
                                } catch (e) {
                                  sections = [];
                                }
                                sections.push({ title: '', content: '', img: '' });
                                allData[activeTab].seoContent = JSON.stringify(sections);
                                setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                              } catch (err) {}
                            }}
                            className="flex items-center gap-2 text-sm bg-orange-100 text-orange-600 px-3 py-1.5 rounded-lg font-medium hover:bg-orange-200 transition-colors"
                          >
                            <Plus size={16} />
                            Thêm đoạn
                          </button>
                        </div>
                        
                        <div className="space-y-4">
                          {(() => {
                            let sections: any[] = [];
                            try {
                              sections = JSON.parse(catData.seoContent || '[]');
                              if (!Array.isArray(sections)) sections = [];
                            } catch (e) {
                              // Fallback for old HTML content
                              if (catData.seoContent) {
                                sections = [{ title: 'Nội dung cũ', content: catData.seoContent, img: '' }];
                              }
                            }
                            
                            if (sections.length === 0) {
                              return <div className="text-sm text-zinc-500 italic p-4 bg-zinc-50 rounded-lg border border-zinc-200 text-center">Chưa có nội dung chi tiết. Hãy thêm đoạn mới!</div>;
                            }
                            
                            return sections.map((section, index) => (
                              <div key={index} className="p-4 border border-zinc-200 rounded-xl bg-zinc-50 relative">
                                <button
                                  type="button"
                                  onClick={() => {
                                    try {
                                      const allData = JSON.parse(settings.categorySeo || '{}');
                                      const newSections = [...sections];
                                      newSections.splice(index, 1);
                                      allData[activeTab].seoContent = JSON.stringify(newSections);
                                      setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                    } catch (err) {}
                                  }}
                                  className="absolute top-2 right-2 p-1.5 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                                  title="Xóa đoạn này"
                                >
                                  <Trash2 size={16} />
                                </button>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                  <div className="space-y-4">
                                    <div>
                                      <label className="block text-xs font-medium text-zinc-500 mb-1">Tiêu đề đoạn</label>
                                      <input
                                        type="text"
                                        value={section.title}
                                        onChange={(e) => {
                                          try {
                                            const allData = JSON.parse(settings.categorySeo || '{}');
                                            const newSections = [...sections];
                                            newSections[index].title = e.target.value;
                                            allData[activeTab].seoContent = JSON.stringify(newSections);
                                            setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                          } catch (err) {}
                                        }}
                                        className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                                        placeholder="Ví dụ: Chất liệu vải cao cấp..."
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-xs font-medium text-zinc-500 mb-1">Nội dung đoạn</label>
                                      <textarea
                                        value={section.content}
                                        onChange={(e) => {
                                          try {
                                            const allData = JSON.parse(settings.categorySeo || '{}');
                                            const newSections = [...sections];
                                            newSections[index].content = e.target.value;
                                            allData[activeTab].seoContent = JSON.stringify(newSections);
                                            setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                          } catch (err) {}
                                        }}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm resize-none"
                                        placeholder="Mô tả chi tiết..."
                                      />
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <label className="block text-xs font-medium text-zinc-500 mb-1">Hình ảnh minh họa</label>
                                    <div className="flex flex-col gap-2">
                                      <div className="relative w-full h-32 bg-zinc-100 rounded-lg flex flex-col items-center justify-center overflow-hidden border border-zinc-200 group">
                                        {section.img ? (
                                          <img src={section.img} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                          <ImageIcon className="text-zinc-300 mb-2" size={24} />
                                        )}
                                        <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                                          <span className="text-white text-sm font-medium">{uploading ? 'Đang tải...' : 'Tải ảnh lên'}</span>
                                          <span className="text-zinc-300 text-xs mt-1">hoặc Ctrl+V</span>
                                          <input 
                                            type="file" 
                                            className="hidden" 
                                            accept="image/*" 
                                            onChange={async (e) => {
                                              const file = e.target.files?.[0];
                                              if (!file) return;
                                              const url = await uploadGenericImage(file, `cat_seo_${activeTab}_${index}`);
                                              if (url) {
                                                try {
                                                  const allData = JSON.parse(settings.categorySeo || '{}');
                                                  const newSections = [...sections];
                                                  newSections[index].img = url;
                                                  allData[activeTab].seoContent = JSON.stringify(newSections);
                                                  setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                                } catch (err) {}
                                              }
                                            }} 
                                            disabled={uploading} 
                                          />
                                        </label>
                                      </div>
                                      <input
                                        type="text"
                                        value={section.img}
                                        onChange={(e) => {
                                          try {
                                            const allData = JSON.parse(settings.categorySeo || '{}');
                                            const newSections = [...sections];
                                            newSections[index].img = processImageUrl(e.target.value);
                                            allData[activeTab].seoContent = JSON.stringify(newSections);
                                            setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                          } catch (err) {}
                                        }}
                                        onPaste={async (e) => {
                                          const items = e.clipboardData?.items;
                                          if (!items) return;
                                          for (let i = 0; i < items.length; i++) {
                                            if (items[i].type.indexOf('image') !== -1) {
                                              e.preventDefault();
                                              e.stopPropagation();
                                              const file = items[i].getAsFile();
                                              if (file) {
                                                const url = await uploadGenericImage(file, `cat_seo_${activeTab}_${index}`);
                                                if (url) {
                                                  try {
                                                    const allData = JSON.parse(settings.categorySeo || '{}');
                                                    const newSections = [...sections];
                                                    newSections[index].img = url;
                                                    allData[activeTab].seoContent = JSON.stringify(newSections);
                                                    setSettings({ ...settings, categorySeo: JSON.stringify(allData) });
                                                  } catch (err) {}
                                                }
                                              }
                                              break;
                                            }
                                          }
                                        }}
                                        className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                                        placeholder="Hoặc dán URL ảnh vào đây..."
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ));
                          })()}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-zinc-900">
                {activeTab === 'products' ? 'Tất cả sản phẩm' : `Sản phẩm: ${categories.find(c => c.id === activeTab)?.name}`}
              </h2>
              <button
                onClick={() => {
                  setIsAdding(true);
                  setEditingProduct({ id: 0, title: '', desc: '', img: '', category: activeTab === 'products' ? categories[0].id : activeTab, isFeatured: 0 });
                }}
                className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
              >
                <Plus size={20} />
                Thêm Sản Phẩm
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-200">
                      <th className="p-4 font-semibold text-zinc-600">Hình ảnh</th>
                      <th className="p-4 font-semibold text-zinc-600">Tên sản phẩm</th>
                      <th className="p-4 font-semibold text-zinc-600">Mô tả</th>
                      <th className="p-4 font-semibold text-zinc-600">Danh mục (Trang con)</th>
                      <th className="p-4 font-semibold text-zinc-600 text-center">Trang chủ</th>
                      <th className="p-4 font-semibold text-zinc-600 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isAdding && editingProduct?.id === 0 && (
                      <tr className="border-b border-zinc-100 bg-orange-50/50">
                        <td className="p-4">
                          <div className="flex flex-col gap-2">
                            <div className="relative w-20 h-20 bg-zinc-100 rounded-lg flex flex-col items-center justify-center overflow-hidden border border-zinc-200 shrink-0 group">
                              {editingProduct.img ? (
                                <img src={editingProduct.img} alt="Preview" className="w-full h-full object-cover" />
                              ) : (
                                <ImageIcon className="text-zinc-400 mb-1" size={24} />
                              )}
                              <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                                <span className="text-white text-xs font-medium text-center px-1">{uploading ? 'Đang tải...' : 'Tải lên'}</span>
                                <span className="text-zinc-300 text-[10px] mt-1 text-center px-1">hoặc Ctrl+V</span>
                                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, editingProduct)} disabled={uploading} />
                              </label>
                            </div>
                            <input
                              type="text"
                              value={editingProduct.img}
                              onChange={(e) => setEditingProduct({ ...editingProduct, img: processImageUrl(e.target.value) })}
                              onPaste={async (e) => {
                                const items = e.clipboardData?.items;
                                if (!items) return;
                                for (let i = 0; i < items.length; i++) {
                                  if (items[i].type.indexOf('image') !== -1) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    const file = items[i].getAsFile();
                                    if (file) {
                                      const url = await uploadGenericImage(file, `product_${editingProduct.id || 'new'}`);
                                      if (url) {
                                        setEditingProduct({ ...editingProduct, img: url });
                                      }
                                    }
                                    break;
                                  }
                                }
                              }}
                              className="w-full px-2 py-1 text-xs border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                              placeholder="Hoặc dán link ảnh..."
                            />
                          </div>
                        </td>
                        <td className="p-4">
                          <input
                            type="text"
                            value={editingProduct.title}
                            onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                            className="w-full px-3 py-2 border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="Tên sản phẩm"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="text"
                            value={editingProduct.desc}
                            onChange={(e) => setEditingProduct({ ...editingProduct, desc: e.target.value })}
                            className="w-full px-3 py-2 border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="Mô tả ngắn"
                          />
                        </td>
                        <td className="p-4">
                          <select
                            value={editingProduct.category}
                            onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                            className="w-full px-3 py-2 border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                          >
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => setEditingProduct({ ...editingProduct, isFeatured: !editingProduct.isFeatured })}
                            className={`p-2 rounded-md transition-colors ${editingProduct.isFeatured ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' : 'text-zinc-400 hover:bg-zinc-100'}`}
                            title={editingProduct.isFeatured ? 'Đang hiển thị ở trang chủ' : 'Không hiển thị ở trang chủ'}
                          >
                            <Star size={20} fill={editingProduct.isFeatured ? 'currentColor' : 'none'} />
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleSaveProduct(editingProduct)} className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors" title="Lưu">
                              <Check size={20} />
                            </button>
                            <button onClick={() => { setIsAdding(false); setEditingProduct(null); }} className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Hủy">
                              <X size={20} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}

                    {products
                      .filter(p => activeTab === 'products' || p.category === activeTab)
                      .map((product) => (
                      <tr key={product.id} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                        {editingProduct?.id === product.id ? (
                          <>
                            <td className="p-4">
                              <div className="flex flex-col gap-2">
                                <div className="relative w-20 h-20 bg-zinc-100 rounded-lg flex flex-col items-center justify-center overflow-hidden border border-zinc-200 shrink-0 group">
                                  <img src={editingProduct.img} alt={editingProduct.title} className="w-full h-full object-cover" />
                                  <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                                    <span className="text-white text-xs font-medium text-center px-1">{uploading ? 'Đang tải...' : 'Đổi ảnh'}</span>
                                    <span className="text-zinc-300 text-[10px] mt-1 text-center px-1">hoặc Ctrl+V</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, editingProduct)} disabled={uploading} />
                                  </label>
                                </div>
                                <input
                                  type="text"
                                  value={editingProduct.img}
                                  onChange={(e) => setEditingProduct({ ...editingProduct, img: processImageUrl(e.target.value) })}
                                  onPaste={async (e) => {
                                    const items = e.clipboardData?.items;
                                    if (!items) return;
                                    for (let i = 0; i < items.length; i++) {
                                      if (items[i].type.indexOf('image') !== -1) {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        const file = items[i].getAsFile();
                                        if (file) {
                                          const url = await uploadGenericImage(file, `product_${editingProduct.id || 'new'}`);
                                          if (url) {
                                            setEditingProduct({ ...editingProduct, img: url });
                                          }
                                        }
                                        break;
                                      }
                                    }
                                  }}
                                  className="w-full px-2 py-1 text-xs border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                  placeholder="Hoặc dán link ảnh..."
                                />
                              </div>
                            </td>
                            <td className="p-4">
                              <input
                                type="text"
                                value={editingProduct.title}
                                onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                                className="w-full px-3 py-2 border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                              />
                            </td>
                            <td className="p-4">
                              <input
                                type="text"
                                value={editingProduct.desc}
                                onChange={(e) => setEditingProduct({ ...editingProduct, desc: e.target.value })}
                                className="w-full px-3 py-2 border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                              />
                            </td>
                            <td className="p-4">
                              <select
                                value={editingProduct.category}
                                onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                                className="w-full px-3 py-2 border border-zinc-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                              >
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                              </select>
                            </td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => setEditingProduct({ ...editingProduct, isFeatured: !editingProduct.isFeatured })}
                                className={`p-2 rounded-md transition-colors ${editingProduct.isFeatured ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' : 'text-zinc-400 hover:bg-zinc-100'}`}
                                title={editingProduct.isFeatured ? 'Đang hiển thị ở trang chủ' : 'Không hiển thị ở trang chủ'}
                              >
                                <Star size={20} fill={editingProduct.isFeatured ? 'currentColor' : 'none'} />
                              </button>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex justify-end gap-2">
                                <button onClick={() => handleSaveProduct(editingProduct)} className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors" title="Lưu">
                                  <Check size={20} />
                                </button>
                                <button onClick={() => setEditingProduct(null)} className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Hủy">
                                  <X size={20} />
                                </button>
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="p-4">
                              <div className="w-20 h-20 rounded-lg overflow-hidden border border-zinc-200">
                                <img src={product.img} alt={product.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                            </td>
                            <td className="p-4 font-medium text-zinc-900">{product.title}</td>
                            <td className="p-4 text-zinc-600">{product.desc}</td>
                            <td className="p-4 text-zinc-600">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-800">
                                {categories.find(c => c.id === product.category)?.name || product.category}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => handleSaveProduct({ ...product, isFeatured: !product.isFeatured })}
                                className={`p-2 rounded-md transition-colors ${product.isFeatured ? 'text-yellow-500 hover:bg-yellow-50' : 'text-zinc-300 hover:bg-zinc-100'}`}
                                title={product.isFeatured ? 'Bỏ hiển thị trang chủ' : 'Thêm vào trang chủ'}
                              >
                                <Star size={20} fill={product.isFeatured ? 'currentColor' : 'none'} />
                              </button>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex justify-end gap-2">
                                <button onClick={() => setEditingProduct(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Sửa">
                                  <Edit size={20} />
                                </button>
                                <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Xóa">
                                  <Trash2 size={20} />
                                </button>
                              </div>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {products.length === 0 && !isAdding && (
                  <div className="p-8 text-center text-zinc-500">
                    Chưa có sản phẩm nào. Hãy thêm sản phẩm mới!
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
      {/* Add/Edit News Modal */}
      {(isAddingNews || editingNews) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-zinc-200 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold">
                {isAddingNews ? 'Thêm Bài Viết Mới' : 'Sửa Bài Viết'}
              </h2>
              <button
                onClick={() => {
                  setIsAddingNews(false);
                  setEditingNews(null);
                }}
                className="text-zinc-400 hover:text-zinc-600"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Tiêu đề</label>
                <input
                  type="text"
                  value={isAddingNews ? (editingNews?.title || '') : editingNews?.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    const slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                    if (isAddingNews) {
                      setEditingNews({ ...(editingNews as NewsArticle), title, slug, id: 0 });
                    } else if (editingNews) {
                      setEditingNews({ ...editingNews, title, slug });
                    }
                  }}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Đường dẫn (Slug)</label>
                <input
                  type="text"
                  value={editingNews?.slug || ''}
                  onChange={(e) => {
                    if (editingNews) {
                      setEditingNews({ ...editingNews, slug: e.target.value });
                    }
                  }}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Mô tả ngắn (Excerpt)</label>
                <textarea
                  value={editingNews?.excerpt || ''}
                  onChange={(e) => {
                    if (editingNews) {
                      setEditingNews({ ...editingNews, excerpt: e.target.value });
                    }
                  }}
                  rows={3}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-medium text-zinc-700">Các đoạn nội dung (Ziczac)</label>
                  <button
                    type="button"
                    onClick={() => setNewsSections([...newsSections, { title: '', content: '', img: '' }])}
                    className="flex items-center gap-2 text-sm bg-orange-100 text-orange-600 px-3 py-1.5 rounded-lg font-medium hover:bg-orange-200 transition-colors"
                  >
                    <Plus size={16} />
                    Thêm đoạn
                  </button>
                </div>
                
                <div className="space-y-4">
                  {newsSections.map((section, index) => (
                    <div key={index} className="p-4 border border-zinc-200 rounded-xl bg-zinc-50 relative">
                      <button
                        type="button"
                        onClick={() => {
                          const newSections = [...newsSections];
                          newSections.splice(index, 1);
                          setNewsSections(newSections);
                        }}
                        className="absolute top-4 right-4 p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                      
                      <div className="space-y-4 pr-10">
                        <div>
                          <label className="block text-xs font-medium text-zinc-500 mb-1">Tiêu đề đoạn (Heading)</label>
                          <input
                            type="text"
                            value={section.title}
                            onChange={(e) => {
                              const newSections = [...newsSections];
                              newSections[index].title = e.target.value;
                              setNewsSections(newSections);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                            placeholder="Ví dụ: 1. Tại sao việc chọn vải lại quan trọng?"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-zinc-500 mb-1">Nội dung chữ</label>
                          <textarea
                            value={section.content}
                            onChange={(e) => {
                              const newSections = [...newsSections];
                              newSections[index].content = e.target.value;
                              setNewsSections(newSections);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm h-24 resize-none"
                            placeholder="Nhập nội dung cho đoạn này..."
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-zinc-500 mb-1">Hình ảnh minh họa (URL)</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={section.img}
                              onChange={(e) => {
                                const newSections = [...newsSections];
                                newSections[index].img = e.target.value;
                                setNewsSections(newSections);
                              }}
                              onPaste={async (e) => {
                                const items = e.clipboardData?.items;
                                if (!items) return;
                                for (let i = 0; i < items.length; i++) {
                                  if (items[i].type.indexOf('image') !== -1) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    const file = items[i].getAsFile();
                                    if (file) {
                                      const url = await uploadGenericImage(file, `news_section_${index}`);
                                      if (url) {
                                        const newSections = [...newsSections];
                                        newSections[index].img = url;
                                        setNewsSections(newSections);
                                      }
                                    }
                                    break;
                                  }
                                }
                              }}
                              className="flex-1 px-3 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                              placeholder="https://..."
                            />
                            <label className="flex items-center justify-center px-4 py-2 bg-zinc-100 border border-zinc-300 rounded-lg cursor-pointer hover:bg-zinc-200 transition-colors text-sm text-zinc-700 whitespace-nowrap">
                              <span>Tải ảnh lên</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const url = await uploadGenericImage(file, `news_section_${index}`);
                                    if (url) {
                                      const newSections = [...newsSections];
                                      newSections[index].img = url;
                                      setNewsSections(newSections);
                                    }
                                  }
                                }} 
                                disabled={uploading} 
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Hình ảnh</label>
                <div className="flex gap-4 items-start">
                  {editingNews?.img && (
                    <img src={editingNews.img} alt="Preview" className="w-32 h-32 object-cover rounded-lg border border-zinc-200" />
                  )}
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={editingNews?.img || ''}
                      onChange={(e) => {
                        if (editingNews) {
                          setEditingNews({ ...editingNews, img: e.target.value });
                        }
                      }}
                      onPaste={async (e) => {
                        const items = e.clipboardData?.items;
                        if (!items) return;
                        for (let i = 0; i < items.length; i++) {
                          if (items[i].type.indexOf('image') !== -1) {
                            e.preventDefault();
                            e.stopPropagation();
                            const file = items[i].getAsFile();
                            if (file && editingNews) {
                              const url = await uploadGenericImage(file, `news_${editingNews.id}`);
                              if (url) {
                                setEditingNews({ ...editingNews, img: url });
                              }
                            }
                            break;
                          }
                        }
                      }}
                      placeholder="URL hình ảnh"
                      className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, editingNews as NewsArticle, true)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={uploading}
                      />
                      <button 
                        type="button"
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-700 rounded-lg hover:bg-zinc-200 transition-colors"
                        disabled={uploading}
                      >
                        <Upload size={20} />
                        {uploading ? 'Đang tải lên...' : 'Hoặc tải ảnh lên (Hỗ trợ Paste)'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-zinc-200 flex justify-end gap-3 sticky bottom-0 bg-white z-10">
              <button
                onClick={() => {
                  setIsAddingNews(false);
                  setEditingNews(null);
                }}
                className="px-6 py-2 text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={() => {
                  if (editingNews) {
                    handleSaveNews(editingNews);
                  }
                }}
                disabled={uploading}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
              >
                Lưu Bài Viết
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
