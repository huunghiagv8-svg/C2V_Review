import React, { useState } from 'react';
import { User, Play, AlertTriangle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('tu_dong_cat');

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#cccccc] font-sans flex flex-col text-[13px] select-none">
      {/* Top Tabs */}
      <div className="flex bg-[#1a1a1a] border-b border-[#222]">
        <button 
          onClick={() => setActiveTab('dich_video')}
          className={`px-6 py-2 ${activeTab === 'dich_video' ? 'text-[#c5a85c] border-b-2 border-[#c5a85c] font-medium bg-[#222]' : 'text-[#888] hover:text-[#ccc]'}`}
        >
          Dịch Video
        </button>
        <button 
          onClick={() => setActiveTab('tu_dong_cat')}
          className={`px-6 py-2 ${activeTab === 'tu_dong_cat' ? 'text-[#c5a85c] border-b-2 border-[#c5a85c] font-medium bg-[#222]' : 'text-[#888] hover:text-[#ccc]'}`}
        >
          Tự động cắt
        </button>
        <button 
          onClick={() => setActiveTab('chinh_sua_kich_ban')}
          className={`px-6 py-2 uppercase ${activeTab === 'chinh_sua_kich_ban' ? 'text-[#c5a85c] border-b-2 border-[#c5a85c] font-medium bg-[#222]' : 'text-[#888] hover:text-[#ccc]'}`}
        >
          CHỈNH SỬA KỊCH BẢN
        </button>
      </div>

      {activeTab === 'dich_video' && (
        <div className="flex flex-col flex-1 overflow-hidden">

      {/* User Info */}
      <div className="flex items-center gap-4 px-4 py-1.5 border-b border-[#222] bg-[#0e0e0e]">
        <div className="flex items-center gap-1.5 text-[#c5a85c]">
          <User size={14} />
          <span>iozymmo</span>
        </div>
        <div className="text-[#555]">|</div>
        <div className="flex items-center gap-1 text-[#e53935]">
          <span className="bg-[#222] px-1 rounded text-[11px] border border-[#333]">Hết hạn: 2099-12-31</span>
        </div>
        <div className="text-[#555]">|</div>
        <div className="flex items-center gap-1 text-[#c5a85c]">
          <span className="bg-[#222] px-1 rounded text-[11px] border border-[#333]">Còn: 26962 ngày</span>
        </div>
        <button className="ml-2 px-3 py-0.5 bg-[#222] text-[#e53935] rounded hover:bg-[#333] border border-[#444] text-xs">Đăng xuất</button>
      </div>

      {/* Folder Selection */}
      <div className="px-4 py-3 border-b border-[#222] flex flex-col gap-2 relative mt-2">
        <span className="absolute -top-2.5 left-4 bg-[#0e0e0e] px-1 text-xs text-[#888]">Dữ liệu Video</span>
        <div className="flex justify-between items-center mt-1">
          <span className="text-[#666] text-xs">Chưa chọn folder</span>
          <button className="px-4 py-1 bg-[#222] border border-[#444] rounded hover:bg-[#333] text-xs">Chọn Folder đầu vào</button>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#666] text-xs">Chưa chọn folder đầu ra</span>
          <button className="px-4 py-1 bg-[#222] border border-[#444] rounded hover:bg-[#333] text-xs">Chọn Folder đầu ra</button>
        </div>
      </div>

      {/* Main Content (3 cols) */}
      <div className="flex flex-1 p-3 gap-3 overflow-hidden">
        {/* Col 1 */}
        <div className="w-[22%] flex flex-col gap-3">
          {/* Danh sách Video */}
          <div className="border border-[#c5a85c] rounded p-2 flex-1 flex flex-col relative min-h-[150px]">
            <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Danh sách Video</span>
          </div>
          
          {/* Tabs Ảnh, Nhạc, Hiệu ứng */}
          <div className="border border-[#c5a85c] rounded p-2 flex-[2] flex flex-col relative mt-1">
            <div className="flex gap-3 mb-2 absolute -top-2.5 left-2 bg-[#0e0e0e] px-1">
                <button className="text-[#c5a85c] text-xs border-b border-[#c5a85c]">Ảnh</button>
                <button className="text-[#888] text-xs hover:text-[#ccc]">Nhạc</button>
                <button className="text-[#888] text-xs hover:text-[#ccc]">Hiệu ứng</button>
            </div>
            <div className="mt-3 flex-1 flex flex-col">
                <span className="text-xs text-[#888] mb-1.5">Thư viện Ảnh</span>
                <button className="w-full py-1 bg-[#222] border border-[#444] rounded text-xs mb-2 hover:bg-[#333]">Import Ảnh</button>
                <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1 custom-scrollbar">
                  {/* Image items */}
                  <div className="bg-[#1a1a1a] p-1.5 rounded border border-[#333]">
                      <div className="h-24 bg-[#e8e8d8] mb-1.5"></div>
                      <div className="text-[10px] text-center text-[#aaa] mb-1.5">BE.png</div>
                      <button className="w-full py-1 bg-[#4caf50] hover:bg-[#45a049] text-white text-xs rounded">Thêm</button>
                  </div>
                  <div className="bg-[#1a1a1a] p-1.5 rounded border border-[#333]">
                      <div className="h-24 bg-[#d0d0d0] mb-1.5"></div>
                      <div className="text-[10px] text-center text-[#aaa] mb-1.5">BAC.png</div>
                      <button className="w-full py-1 bg-[#4caf50] hover:bg-[#45a049] text-white text-xs rounded">Thêm</button>
                  </div>
                  <div className="bg-[#1a1a1a] p-1.5 rounded border border-[#333]">
                      <div className="h-24 bg-gradient-to-b from-[#eee] to-[#888] mb-1.5"></div>
                      <div className="text-[10px] text-center text-[#aaa] mb-1.5">BAC XAM.png</div>
                      <button className="w-full py-1 bg-[#4caf50] hover:bg-[#45a049] text-white text-xs rounded">Thêm</button>
                  </div>
                </div>
            </div>
          </div>
        </div>

        {/* Col 2 */}
        <div className="w-[43%] border border-[#444] rounded p-3 flex flex-col relative">
          <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Xem trước Video và Chọn vùng làm mờ</span>
          
          <div className="flex items-center justify-between mb-3 mt-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#aaa]">Tỷ lệ khung hình:</span>
                <select className="bg-[#1a1a1a] border border-[#444] rounded px-2 py-0.5 text-[#ccc] outline-none"><option>16:9</option></select>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#aaa]">Nền khung:</span>
                <div className="w-5 h-5 bg-black border border-[#555] rounded-sm cursor-pointer"></div>
              </div>
          </div>

          <div className="flex items-center gap-3 mb-3 text-xs">
              <span className="text-[#aaa]">Tốc độ video:</span>
              <div className="w-3 h-3 rounded-full bg-[#e53935]"></div>
              <input type="range" className="flex-1 accent-[#e53935] h-1 bg-[#333] rounded-lg appearance-none cursor-pointer" defaultValue={50} />
              <div className="flex items-center bg-[#1a1a1a] border border-[#444] rounded">
                <input type="text" value="1.0x" className="w-10 bg-transparent px-1 py-0.5 text-center text-[#ccc] outline-none" readOnly />
                <div className="flex flex-col border-l border-[#444]">
                  <button className="text-[8px] leading-none px-1 hover:bg-[#333] border-b border-[#444]">▲</button>
                  <button className="text-[8px] leading-none px-1 hover:bg-[#333]">▼</button>
                </div>
              </div>
          </div>

          <div className="flex-1 bg-[#050505] border border-[#222] rounded flex items-center justify-center mb-3 relative">
              <span className="text-[#444] text-sm">Chưa có video</span>
          </div>

          <div className="flex items-center gap-3 text-xs mb-3">
              <button className="text-[#ccc] hover:text-white"><Play size={16} fill="currentColor" /></button>
              <div className="w-3 h-3 rounded-full bg-[#e53935]"></div>
              <input type="range" className="flex-1 accent-[#e53935] h-1 bg-[#333] rounded-lg appearance-none cursor-pointer" defaultValue={0} />
              <span className="text-[#aaa] font-mono">00:00 / 00:00</span>
          </div>

          <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-[#222] border border-[#444] rounded text-xs hover:bg-[#333]">Làm mờ</button>
              <button className="px-4 py-1.5 bg-[#222] border border-[#444] rounded text-xs hover:bg-[#333]">Xóa vùng đã chọn</button>
          </div>
        </div>

        {/* Col 3 */}
        <div className="w-[35%] flex flex-col gap-3">
          {/* Cài đặt Phụ đề */}
          <div className="border border-[#c5a85c] rounded p-3 relative flex flex-col gap-3 text-xs">
              <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-[#ccc]">Cài đặt Phụ đề (ghi vào video)</span>
              
              <label className="flex items-center gap-2 mt-1 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2196f3] w-3.5 h-3.5" />
                <span>Ghi phụ đề đích vào video</span>
              </label>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-[#aaa]">Phụ đề - Màu chữ:</span>
                    <div className="w-5 h-5 bg-white border border-[#555] rounded-sm cursor-pointer"></div>
                </div>
                <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-[#2196f3] w-3.5 h-3.5" />
                    <span>Nền</span>
                </label>
                <div className="flex items-center gap-2">
                    <span className="text-[#aaa]">Màu nền:</span>
                    <div className="w-5 h-5 bg-black border border-[#555] rounded-sm cursor-pointer"></div>
                </div>
                <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-[#2196f3] w-3.5 h-3.5" />
                    <span>Viền</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#aaa] whitespace-nowrap">Text cố định trên video:</span>
                <input type="text" placeholder="Nhập text muốn dán cố định lên video..." className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none placeholder-[#555]" />
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-[#aaa]">Text cố định - Màu chữ:</span>
                    <div className="w-5 h-5 bg-white border border-[#555] rounded-sm cursor-pointer"></div>
                </div>
                <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-[#2196f3] w-3.5 h-3.5" />
                    <span>Nền</span>
                </label>
                <div className="flex items-center gap-2">
                    <span className="text-[#aaa]">Màu nền:</span>
                    <div className="w-5 h-5 bg-black border border-[#555] rounded-sm cursor-pointer"></div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 flex-1">
                    <span className="text-[#aaa]">Chiều rộng (%):</span>
                    <div className="w-3 h-3 rounded-full bg-[#e53935]"></div>
                    <input type="range" className="flex-1 accent-[#e53935] h-1 bg-[#333] rounded-lg appearance-none cursor-pointer" defaultValue={60} />
                    <span className="w-8 text-right">60%</span>
                </div>
                <div className="flex items-center gap-2 flex-1">
                    <span className="text-[#aaa]">Chiều cao (%):</span>
                    <div className="w-3 h-3 rounded-full bg-[#e53935]"></div>
                    <input type="range" className="flex-1 accent-[#e53935] h-1 bg-[#333] rounded-lg appearance-none cursor-pointer" defaultValue={18} />
                    <span className="w-8 text-right">18%</span>
                </div>
              </div>
          </div>

          {/* Cài đặt Ngôn ngữ */}
          <div className="border border-[#c5a85c] rounded p-3 relative flex flex-col gap-2 text-xs">
              <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-[#ccc]">Cài đặt Ngôn ngữ</span>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-2 flex-1">
                    <span className="text-[#aaa] whitespace-nowrap">Ngôn ngữ nguồn:</span>
                    <select className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none"><option>Tiếng Trung (Giản thể)</option></select>
                </div>
                <div className="flex items-center gap-2 flex-1">
                    <span className="text-[#aaa] whitespace-nowrap">Ngôn ngữ đích:</span>
                    <select className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none"><option>Tiếng Việt</option></select>
                </div>
              </div>
          </div>

          {/* Cài đặt TTS */}
          <div className="border border-[#c5a85c] rounded p-3 relative flex flex-col gap-3 text-xs">
              <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-[#ccc]">Cài đặt TTS (Text-to-Speech)</span>
              
              <div className="flex items-center gap-2 mt-1 p-1.5 border border-[#c5a85c] rounded w-fit">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-[#c5a85c] w-3.5 h-3.5" />
                    <span className="text-[#ccc]">Giữ nguyên âm thanh gốc (không tạo voice)</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-[#aaa]">TTS Provider:</span>
                <select className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none"><option>Google</option></select>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="w-24 text-[#aaa]">Voice Edge:</span>
                <select className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none"></select>
              </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions & Logs */}
      <div className="p-3 flex flex-col gap-3 border-t border-[#222]">
        <div className="flex gap-3">
          <button className="px-6 py-1.5 bg-[#e53935] hover:bg-[#d32f2f] text-white rounded text-sm font-medium shadow-sm">Bắt đầu Xử lý</button>
          <button className="px-6 py-1.5 bg-[#222] hover:bg-[#333] text-white rounded text-sm border border-[#444]">Dừng</button>
        </div>
        
        <div className="border border-[#444] rounded p-2.5 relative h-28 bg-[#111] overflow-y-auto custom-scrollbar">
          <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Nhật ký Xử lý</span>
          <div className="text-xs text-[#aaa] font-mono mt-1 leading-relaxed">
            <div className="flex gap-2 items-start">
                <AlertTriangle size={14} className="text-[#c5a85c] shrink-0 mt-0.5" />
                <span>Không tìm thấy voices_7.0.2.json, sẽ dùng tất cả voices<br/>Đã load 550 voices từ voices.json (không lọc)</span>
            </div>
          </div>
        </div>
      </div>

        </div>
      )}

      {activeTab === 'tu_dong_cat' && (
        <div className="flex-1 flex flex-col p-3 gap-4 overflow-hidden">
          {/* Cài đặt Cắt Video */}
          <div className="border border-[#c5a85c] rounded p-3 relative flex items-center gap-6 mt-1">
            <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Cài đặt Cắt Video</span>
            
            <div className="flex items-center gap-2">
              <span className="text-[#aaa] text-xs">Số phần:</span>
              <div className="flex items-center bg-[#1a1a1a] border border-[#444] rounded">
                <input type="text" defaultValue="3" className="w-8 bg-transparent px-1 py-0.5 text-center text-[#ccc] outline-none text-xs" />
                <div className="flex flex-col border-l border-[#444]">
                  <button className="text-[8px] leading-none px-1 hover:bg-[#333] border-b border-[#444]">▲</button>
                  <button className="text-[8px] leading-none px-1 hover:bg-[#333]">▼</button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#aaa] text-xs">Thời lượng mỗi phần (giây):</span>
              <div className="flex items-center bg-[#1a1a1a] border border-[#444] rounded">
                <input type="text" defaultValue="200" className="w-10 bg-transparent px-1 py-0.5 text-center text-[#ccc] outline-none text-xs" />
                <div className="flex flex-col border-l border-[#444]">
                  <button className="text-[8px] leading-none px-1 hover:bg-[#333] border-b border-[#444]">▲</button>
                  <button className="text-[8px] leading-none px-1 hover:bg-[#333]">▼</button>
                </div>
              </div>
            </div>
          </div>

          {/* Thư mục */}
          <div className="border border-[#c5a85c] rounded p-3 relative flex flex-col gap-3 mt-1">
            <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Thư mục</span>
            
            <div className="flex justify-between items-center mt-1">
              <span className="text-[#666] text-xs">Chưa chọn folder đầu vào</span>
              <button className="px-4 py-1 bg-[#222] border border-[#444] rounded hover:bg-[#333] text-xs">Chọn Folder đầu vào</button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#666] text-xs">Chưa chọn folder đầu ra</span>
              <button className="px-4 py-1 bg-[#222] border border-[#444] rounded hover:bg-[#333] text-xs">Chọn Folder đầu ra</button>
            </div>
            
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <input type="checkbox" defaultChecked className="accent-[#c5a85c] w-3.5 h-3.5" />
              <span className="text-[#ccc] text-xs">Mỗi video một folder riêng khi xuất</span>
            </label>
          </div>

          {/* Danh sách Video */}
          <div className="border border-[#c5a85c] rounded p-2 flex-1 relative min-h-[200px] bg-[#1a1a1a] mt-1">
            <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Danh sách Video</span>
          </div>

          {/* Bottom Actions & Logs */}
          <div className="flex flex-col gap-3 mt-1">
            <div className="flex gap-3">
              <button className="px-6 py-1.5 bg-[#e53935] hover:bg-[#d32f2f] text-white rounded text-sm font-medium shadow-sm">Bắt đầu Cắt</button>
              <button className="px-6 py-1.5 bg-[#222] hover:bg-[#333] text-white rounded text-sm border border-[#444]">Dừng</button>
            </div>
            
            <div className="border border-[#444] rounded p-2.5 relative h-40 bg-[#111] overflow-y-auto custom-scrollbar mt-1">
              <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Nhật ký Cắt Video</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'chinh_sua_kich_ban' && (
        <div className="flex-1 flex flex-col p-3 gap-4 overflow-hidden">
          {/* File SRT */}
          <div className="border border-[#c5a85c] rounded p-3 relative flex flex-col gap-3 mt-1">
            <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">File SRT</span>
            
            <span className="text-[#888] text-xs">Chưa mở file SRT</span>
            
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-[#222] border border-[#444] rounded text-xs hover:bg-[#333]">Mở file SRT</button>
              <button className="px-4 py-1.5 bg-[#222] border border-[#444] rounded text-xs hover:bg-[#333]">Lưu SRT</button>
              <button className="px-4 py-1.5 bg-[#222] border border-[#444] rounded text-xs hover:bg-[#333]">Lưu thành file khác</button>
            </div>

            <div className="flex items-center gap-4 mt-1">
              <div className="flex items-center gap-2 flex-1">
                <span className="text-[#ccc] text-xs whitespace-nowrap">Tìm:</span>
                <input type="text" placeholder="Nhập từ cần tìm, ví dụ: Tôi" className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none placeholder-[#555] text-xs" />
              </div>
              <div className="flex items-center gap-2 flex-1">
                <span className="text-[#ccc] text-xs whitespace-nowrap">Thay bằng:</span>
                <input type="text" placeholder="Nhập từ mới, ví dụ: Vinh" className="flex-1 bg-[#1a1a1a] border border-[#444] rounded px-2 py-1.5 text-[#ccc] outline-none placeholder-[#555] text-xs" />
              </div>
              <button className="px-4 py-1.5 bg-[#222] border border-[#444] rounded text-xs hover:bg-[#333] whitespace-nowrap">Thay thế trong Nội dung</button>
            </div>
          </div>

          {/* Kịch bản */}
          <div className="border border-[#c5a85c] rounded p-2 relative flex-1 flex flex-col mt-1 bg-[#0e0e0e]">
            <span className="absolute -top-2.5 left-2 bg-[#0e0e0e] px-1 text-xs text-[#ccc]">Kịch bản (chỉnh sửa nội dung và thời gian)</span>
            
            <div className="flex-1 border border-[#444] rounded mt-2 overflow-hidden flex flex-col bg-[#2d2d35]">
              {/* Table Header */}
              <div className="flex bg-[#333] border-b border-[#444] text-[#c5a85c] text-xs py-2">
                <div className="w-16 text-center border-r border-[#444]">STT</div>
                <div className="w-24 text-center border-r border-[#444]">Bắt đầu</div>
                <div className="w-24 text-center border-r border-[#444]">Kết thúc</div>
                <div className="flex-1 px-4">Nội dung</div>
              </div>
              {/* Table Body */}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {/* Empty state */}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="px-3 py-1.5 text-[11px] text-[#666] border-t border-[#222]">
        ADMIN: Thành Vinh , zalo: 0385.561.045
      </div>
    </div>
  );
}
