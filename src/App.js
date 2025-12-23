import React, { useEffect } from 'react';
import {
  TrendingDown,
  AlertTriangle,
  ShieldCheck,
  Target,
  Users,
  Calendar,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Printer,
  Filter,
  Lock,
  Search,
  FileWarning,
  TrendingUp,
  Flag,
  Zap,
  Layout,
} from 'lucide-react';

/**
 * PROJECT: Kiểm Soát Thất Thoát Doanh Thu Từ Nợ Cước
 * STYLE: Amazon Corporate (Data-driven, Logical, Scalable)
 * UPDATE:
 * 1. Fixed Yearly Debt Bar Chart visibility.
 * 2. Updated Strategic Goal text.
 * 3. Enhanced Roadmap visualization with gradient flow.
 */
const Infographic = () => {
  // Khởi tạo Tailwind CSS động
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    script.async = true;

    script.onload = () => {
      if (window.tailwind) {
        window.tailwind.config = {
          theme: {
            extend: {
              colors: {
                amazon: {
                  blue: '#232f3e',
                  orange: '#ff9900',
                  slate: '#37475a',
                },
              },
              animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              },
            },
          },
        };
      }
    };

    document.head.appendChild(script);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800 relative">
      {/* Styles cho chế độ in */}
      <style>{`
        @media print {
          @page { margin: 0; size: auto; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .no-print { display: none !important; }
          .shadow-2xl { box-shadow: none !important; }
          .rounded-xl { border-radius: 0 !important; }
          .bg-slate-50 { background-color: white !important; }
          .print-bg-white { background-color: white !important; color: black !important; }
          .print-border { border: 1px solid #e2e8f0 !important; }
        }
      `}</style>

      {/* Nút Xuất PDF / In */}
      <button
        onClick={handlePrint}
        className="no-print fixed bottom-8 right-8 z-50 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 border-2 border-white"
      >
        <Printer size={20} />
        <span>Xuất PDF / In Báo Cáo</span>
      </button>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden border border-slate-200 print:border-none print:shadow-none print:max-w-full">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-900 to-slate-800 text-white p-8 text-center relative overflow-hidden print:bg-slate-900">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
          <h2 className="text-blue-300 font-bold tracking-widest text-sm mb-2 uppercase">
            Đề Cử Dự Án Xuất Sắc
          </h2>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight uppercase">
            KIỂM SOÁT THẤT THOÁT
            <br />
            DOANH THU TỪ NỢ CƯỚC
          </h1>

          <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm md:text-base text-blue-100">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-blue-400" />
              <span>
                <strong>Category Management:</strong> Nguyễn Hoài Anh, Nguyễn
                Thanh Lâm
              </span>
            </div>
            <div className="flex items-center gap-2 border-l border-slate-700 pl-6">
              <Users size={18} className="text-blue-400" />
              <span>
                <strong>Customer Management:</strong> Nguyễn Thị Hải Phượng,
                Huỳnh Minh Tuấn, Lưu Bảo Lân
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 1: The Crisis - Bối Cảnh */}
        <div className="p-8 bg-red-50 border-b border-red-100 print:bg-red-50">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="text-red-600" size={32} />
            <h3 className="text-2xl font-bold text-red-700 uppercase tracking-tight">
              Bối Cảnh & Vấn Đề (2021 - 2023)
            </h3>
          </div>

          <div className="grid md:grid-cols-12 gap-6">
            <div className="md:col-span-4 bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500 flex flex-col justify-between print:break-inside-avoid">
              <div>
                <p className="text-slate-500 mb-1 font-medium text-sm uppercase tracking-wide">
                  Tổng thất thoát tài chính
                </p>
                <p className="text-5xl font-black text-red-600 mb-2">
                  184.2{' '}
                  <span className="text-2xl font-bold text-red-400">Tỷ</span>
                </p>
                <p className="text-sm text-slate-600 italic border-t border-slate-100 pt-2 mt-2">
                  Nguyên nhân cốt lõi: Lạm dụng hình thức thanh toán cấn trừ COD
                  & Thiếu giám sát nợ thực tế.
                </p>
              </div>

              {/* Yearly Breakdown Visualization - FIXED & ENHANCED */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                    <BarChart3 size={14} /> Biến động nợ (3 năm)
                  </p>
                </div>

                {/* Chart Container - Fixed Height */}
                <div className="h-40 flex items-end justify-between gap-4 px-2 relative bg-slate-50 rounded-lg p-2 border border-slate-100">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none opacity-30">
                    <div className="w-full border-t border-slate-300"></div>
                    <div className="w-full border-t border-slate-300"></div>
                    <div className="w-full border-t border-slate-300"></div>
                    <div className="w-full border-t border-slate-300"></div>
                  </div>

                  {/* 2021 Bar - 100% Height Reference */}
                  <div className="w-1/3 flex flex-col justify-end items-center group relative z-10 h-full">
                    <span className="text-[10px] font-bold text-slate-500 mb-1 group-hover:scale-110 transition-transform">
                      92.2B
                    </span>
                    <div
                      className="w-full bg-red-400 rounded-t-md hover:bg-red-600 transition-all duration-500 shadow-sm"
                      style={{ height: '100%' }}
                    ></div>
                    <span className="mt-2 text-[10px] font-bold text-slate-600">
                      2021
                    </span>
                  </div>

                  {/* 2022 Bar - ~16% Height */}
                  <div className="w-1/3 flex flex-col justify-end items-center group relative z-10 h-full">
                    <span className="text-[10px] font-bold text-slate-500 mb-1 group-hover:scale-110 transition-transform">
                      14.5B
                    </span>
                    <div
                      className="w-full bg-red-300 rounded-t-md hover:bg-red-500 transition-all duration-500 shadow-sm"
                      style={{ height: '16%' }}
                    ></div>
                    <span className="mt-2 text-[10px] font-bold text-slate-600">
                      2022
                    </span>
                  </div>

                  {/* 2023 Bar - ~84% Height */}
                  <div className="w-1/3 flex flex-col justify-end items-center group relative z-10 h-full">
                    <div className="absolute -top-2 bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm animate-bounce">
                      ĐỈNH ĐIỂM
                    </div>
                    <span className="text-[10px] font-bold text-red-600 mb-1 group-hover:scale-110 transition-transform">
                      77.5B
                    </span>
                    <div
                      className="w-full bg-gradient-to-t from-red-600 to-red-500 rounded-t-md hover:to-red-400 transition-all duration-500 shadow-md"
                      style={{ height: '84%' }}
                    ></div>
                    <span className="mt-2 text-[10px] font-black text-slate-800">
                      2023
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <h4 className="font-bold text-slate-700 mb-4 border-b border-slate-200 pb-2 uppercase text-sm tracking-widest">
                Phân Tích Chi Tiết Khoản Nợ
              </h4>

              <div className="bg-white p-4 rounded border border-slate-100 shadow-sm print:break-inside-avoid">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-orange-600 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-orange-500"></span>{' '}
                    1. Nợ cước Shop Ảo
                  </span>
                  <span className="font-bold text-slate-700">
                    49.2 Tỷ{' '}
                    <span className="text-xs font-normal text-slate-400">
                      (26.7%)
                    </span>
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-orange-500 h-2"
                    style={{ width: '26.7%' }}
                  ></div>
                </div>
              </div>

              <div className="bg-white p-4 rounded border border-slate-100 shadow-sm relative overflow-hidden print:break-inside-avoid">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-blue-700 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-600"></span>{' '}
                    2. Nợ cước Shop Thật
                  </span>
                  <span className="font-bold text-slate-700">
                    135 Tỷ{' '}
                    <span className="text-xs font-normal text-slate-400">
                      (73.3%)
                    </span>
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                  <div
                    className="bg-blue-600 h-2"
                    style={{ width: '73.3%' }}
                  ></div>
                </div>

                <div className="pl-6 space-y-3 border-l-2 border-slate-200 ml-1.5">
                  <div>
                    <div className="flex justify-between items-center text-sm mb-1">
                      <span className="text-slate-600 font-medium italic">
                        2.1. Cước gửi đi chưa thu được
                      </span>
                      <span className="font-semibold text-slate-700">
                        125.4 Tỷ
                      </span>
                    </div>
                    <div className="w-full bg-slate-50 rounded-full h-1.5">
                      <div
                        className="bg-blue-400 h-1.5"
                        style={{ width: '92.9%' }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-sm mb-1">
                      <span className="text-slate-600 font-medium italic">
                        2.2. Cước hoàn không thu tiền
                      </span>
                      <span className="font-semibold text-slate-700">
                        9.6 Tỷ
                      </span>
                    </div>
                    <div className="w-full bg-slate-50 rounded-full h-1.5">
                      <div
                        className="bg-blue-300 h-1.5"
                        style={{ width: '7.1%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center print:break-inside-avoid">
            <div className="bg-blue-900 text-white px-8 py-4 rounded-full shadow-lg border border-blue-700 flex items-center gap-4 w-full md:w-auto">
              <Target className="text-green-400 shrink-0" size={32} />
              <div className="text-left">
                <p className="text-[10px] opacity-75 uppercase font-bold tracking-wider mb-1">
                  Mục tiêu chiến lược
                </p>
                <p className="text-base md:text-lg font-bold leading-tight">
                  Giảm thất thoát trên tổng doanh thu Công ty:{' '}
                  <span className="text-green-400 text-xl md:text-2xl">
                    3.6% &rarr; &lt; 0.5%
                  </span>
                  <p className="flex items-center text-[10px] opacity-75 uppercase font-bold tracking-wider mb-1">
                    {' '}
                    Triển khai dự án đã tác động Công ty không bị loss 10
                    tỷ/1tháng từ nợ cước{' '}
                  </p>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: Challenges & Risks */}
        <div className="p-8 bg-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2 uppercase">
            <span className="w-8 h-1 bg-blue-900 block"></span> Thách Thức & Rủi
            Ro Hệ Thống
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex gap-4 print:break-inside-avoid transition-all hover:shadow-md">
              <div className="bg-red-100 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <Lock className="text-red-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">
                  Lỗ hổng Thanh toán Cấn trừ COD
                </h4>
                <p className="text-sm text-slate-600">
                  Khách hàng lên đơn không COD nhưng hệ thống vẫn cho phép cấn
                  trừ cước phí, dẫn đến khoản nợ tăng không giới hạn.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex gap-4 print:break-inside-avoid transition-all hover:shadow-md">
              <div className="bg-orange-100 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <FileWarning className="text-orange-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">
                  Điểm mù hệ thống Megahub-Kho KHL
                </h4>
                <p className="text-sm text-slate-600">
                  Kho KHL chưa tích hợp quy trình thu tiền mặt. Điển hình: Case
                  Loan Lâm nợ hơn 8 tỷ (chiếm 4.2% tổng thất thoát).
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex gap-4 print:break-inside-avoid transition-all hover:shadow-md">
              <div className="bg-blue-100 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <CheckCircle2 className="text-blue-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">
                  Quy trình duyệt lỏng lẻo
                </h4>
                <p className="text-sm text-slate-600">
                  95% yêu cầu mở cấn trừ COD được duyệt tự động (Auto-approve)
                  mà thiếu các bước kiểm tra chéo và giám sát.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex gap-4 print:break-inside-avoid transition-all hover:shadow-md">
              <div className="bg-slate-200 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <Users className="text-slate-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">
                  Gian lận Shop Ảo nội bộ
                </h4>
                <p className="text-sm text-slate-600">
                  Nhân viên trục lợi bằng cách tạo tài khoản ảo để lấy
                  lương/thưởng giao hoàn. Các Shop này hoàn toàn không có dòng
                  tiền COD.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Customer Segmentation Strategy */}
        <div className="p-8 bg-white border-t border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <Filter className="text-blue-600" size={32} />
            <h3 className="text-2xl font-bold text-slate-800 uppercase">
              Chiến Lược Theo Phân Nhóm Khách Hàng
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Nhóm A */}
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 print:break-inside-avoid">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    A
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">
                      Nhóm Doanh Thu Cao
                    </h4>
                    <p className="text-xs text-blue-600 font-medium uppercase tracking-wider">
                      {'>'} 45 Triệu / tháng
                    </p>
                  </div>
                </div>
                <div className="bg-white px-3 py-1 rounded text-xs font-bold text-blue-800 border border-blue-200">
                  41% Thất thoát
                </div>
              </div>
              <p className="text-sm text-slate-700 mb-4 italic">
                Đặc điểm: Có dòng tiền COD ổn định nhưng nợ tồn đọng lớn.
              </p>
              <div className="bg-white p-3 rounded border-l-4 border-blue-600 text-sm">
                <strong>Giải pháp trọng tâm:</strong> Tập trung{' '}
                <em>Xác minh & Thu hồi</em>. Sử dụng dòng tiền đang về để cấn
                trừ dứt điểm nợ cũ.
              </div>
            </div>

            {/* Nhóm E/F */}
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 print:break-inside-avoid">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    E-F
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900">
                      Nhóm Vãng Lai / Shop Ảo
                    </h4>
                    <p className="text-xs text-orange-600 font-medium uppercase tracking-wider">
                      {'<'} 9 Triệu / tháng
                    </p>
                  </div>
                </div>
                <div className="bg-white px-3 py-1 rounded text-xs font-bold text-orange-800 border border-orange-200">
                  59% Thất thoát
                </div>
              </div>
              <p className="text-sm text-slate-700 mb-4 italic">
                Đặc điểm: Tỷ lệ đơn COD 0đ chiếm {'>'}80%, rủi ro bỏ tài khoản
                cao.
              </p>
              <div className="bg-white p-3 rounded border-l-4 border-orange-500 text-sm">
                <strong>Giải pháp trọng tâm:</strong>{' '}
                <em>Kiểm soát tại nguồn</em>. Bắt buộc chuyển sang thanh toán{' '}
                <strong>Tiền mặt</strong> ngay khi tạo đơn.
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: Solutions Timeline - ENHANCED VISUALIZATION */}
        <div className="p-8 bg-gradient-to-b from-blue-50 to-white border-t border-slate-200 print:bg-blue-50">
          <div className="flex items-center gap-3 mb-10">
            <ShieldCheck className="text-blue-700" size={32} />
            <h3 className="text-2xl font-bold text-blue-900 uppercase">
              Lộ Trình Triển Khai
            </h3>
          </div>

          <div className="relative">
            {/* Connecting Line - Gradient */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-blue-600 to-green-500 rounded hidden md:block"></div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Stage 1 */}
              <div className="relative pl-0 md:pl-10 group">
                {/* Visual Marker */}
                <div className="hidden md:flex absolute left-[22px] top-0 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg items-center justify-center z-10 group-hover:scale-125 transition-transform duration-300"></div>

                <div className="bg-white p-6 rounded-xl border-t-4 border-blue-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-700">
                      <Zap size={20} />
                    </div>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">
                      Q4/2023 - Q1/2024
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800 mb-2">
                    PHẢN ỨNG NHANH
                  </h4>
                  <ul className="text-sm space-y-3 text-slate-600">
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-blue-500 mt-0.5 shrink-0"
                      />
                      <span>
                        Thu hồi nóng <strong>14.7 Tỷ</strong> (8% nợ) và liên
                        tục đẩy mạnh xác minh và thu hồi.
                      </span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-blue-500 mt-0.5 shrink-0"
                      />
                      <span>
                        Kiểm soát hình thức thanh toán <strong>34,222</strong>{' '}
                        khách rủi ro gây nợ.
                      </span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-blue-500 mt-0.5 shrink-0"
                      />
                      <span>Giảm 80% nợ cước sau 6 tháng triển khai.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="relative pl-0 md:pl-10 group mt-8 md:mt-0">
                <div className="hidden md:flex absolute left-[22px] top-0 w-6 h-6 bg-blue-800 rounded-full border-4 border-white shadow-lg items-center justify-center z-10 group-hover:scale-125 transition-transform duration-300"></div>

                <div className="bg-white p-6 rounded-xl border-t-4 border-blue-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-900">
                      <Layout size={20} />
                    </div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">
                      Q1 - Q3 / 2024
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800 mb-2">
                    HỆ THỐNG HOÁ
                  </h4>
                  <ul className="text-sm space-y-3 text-slate-600">
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-blue-700 mt-0.5 shrink-0"
                      />
                      <span>Hạn mức và bảo lãnh công nợ tự động (A-F).</span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-blue-700 mt-0.5 shrink-0"
                      />
                      <span>
                        Chặn đơn thông minh khi vượt hạn mức nợ cước được cấp.
                      </span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-blue-700 mt-0.5 shrink-0"
                      />
                      <span>
                        <strong>VietQR:</strong> Triển khai 0% phí, 73% KH
                        chuyển đổi ⇨ Kích thích thanh toán nợ tồn.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Stage 3 */}
              <div className="relative pl-0 md:pl-10 group mt-8 md:mt-0">
                <div className="hidden md:flex absolute left-[22px] top-0 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg items-center justify-center z-10 group-hover:scale-125 transition-transform duration-300 animate-pulse-slow"></div>

                <div className="bg-white p-6 rounded-xl border-t-4 border-green-500 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-green-100 p-2 rounded-lg text-green-700">
                      <Flag size={20} />
                    </div>
                    <span className="text-xs font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded">
                      Hiện Tại
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800 mb-2">
                    KIỂM SOÁT VỀ ĐÍCH
                  </h4>
                  <ul className="text-sm space-y-3 text-slate-600">
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-green-600 mt-0.5 shrink-0"
                      />
                      <span>
                        KPI Quản lý: Kiểm soát tỷ lệ thất thoát {'<'} 0.5%.
                      </span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-green-600 mt-0.5 shrink-0"
                      />
                      <span>
                        Đào tạo, hướng dẫn thực thi: <strong>12,815</strong>{' '}
                        nhân sự (97.3%).
                      </span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <CheckCircle2
                        size={16}
                        className="text-green-600 mt-0.5 shrink-0"
                      />
                      <span>
                        <strong>Kết quả:</strong> Chặn đứng Shop ảo, kiểm soát
                        tỷ lệ thất thoát luôn nhỏ hơn 0,5%
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5: Results Section - ENHANCED HIGH CONTRAST */}
        <div className="p-10 bg-slate-900 text-white print:bg-white print:text-black print:p-8">
          <div className="flex items-center gap-4 mb-10 justify-center">
            <div className="p-3 bg-green-500/20 rounded-full print:bg-transparent">
              <BarChart3
                className="text-green-400 print:text-green-600"
                size={32}
              />
            </div>
            <h3 className="text-3xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 print:text-slate-800 print:bg-none">
              Giá Trị Dự Án Mang Lại
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="relative group bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-green-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] print:bg-white print:border-slate-200 print:shadow-none print:break-inside-avoid">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <TrendingDown
                  size={48}
                  className="text-green-400 print:text-slate-200"
                />
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest print:text-slate-500">
                Tỷ lệ nợ cước
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-slate-500 text-lg line-through decoration-red-500/50">
                  2.5%
                </span>
                ⇨
                <span className="text-4xl font-black text-green-400 print:text-green-600">
                  0.26%
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mt-3 uppercase font-medium tracking-wider">
                (Tháng 11/2024)
              </p>
            </div>

            {/* Card 2 */}
            <div className="relative group bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-green-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] print:bg-white print:border-slate-200 print:shadow-none print:break-inside-avoid">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target
                  size={48}
                  className="text-green-400 print:text-slate-200"
                />
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest print:text-slate-500">
                Tổng thất thoát năm
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-slate-500 text-lg line-through decoration-red-500/50">
                  77.5B
                </span>
                ⇨
                <span className="text-5xl font-black text-green-400 print:text-green-600">
                  13B
                </span>
              </div>
              <div className="inline-block bg-green-500/10 text-green-400 border border-green-500/20 text-[10px] font-black px-3 py-1 rounded-full mt-3 uppercase tracking-wide print:bg-green-100 print:text-green-800 print:border-green-200">
                Giảm 83%
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative group bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-green-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] print:bg-white print:border-slate-200 print:shadow-none print:break-inside-avoid">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Calendar
                  size={48}
                  className="text-green-400 print:text-slate-200"
                />
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest print:text-slate-500">
                Nợ trung bình / tháng
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-slate-500 text-lg line-through decoration-red-500/50">
                  6.46B
                </span>
                ⇨
                <span className="text-5xl font-black text-green-400 print:text-green-600">
                  0.7B
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mt-3 uppercase font-medium tracking-wider">
                So sánh 2023 vs 2024
              </p>
            </div>

            {/* Card 4 */}
            <div className="relative group bg-gradient-to-br from-blue-900 to-slate-900 p-6 rounded-2xl border border-blue-500/30 hover:border-blue-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] flex flex-col justify-center print:bg-white print:border-slate-200 print:shadow-none print:break-inside-avoid">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck
                  size={48}
                  className="text-blue-400 print:text-slate-200"
                />
              </div>
              <p className="text-blue-300 text-xs font-bold uppercase mb-2 tracking-widest print:text-slate-500">
                Hiệu quả ngăn chặn
              </p>
              <span className="text-5xl font-black text-white print:text-blue-600">
                +56{' '}
                <span className="text-2xl text-blue-400 print:text-blue-600">
                  Tỷ
                </span>
              </span>
              <p className="text-[10px] text-blue-200/60 mt-2 italic leading-relaxed print:text-slate-500">
                Chuyển sang cước Tiền mặt thay vì nợ rủi ro từ Cấn trừ COD
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 p-6 text-center text-[10px] uppercase tracking-[0.2em] print:bg-slate-900 print:text-slate-400">
          <p>Tài liệu lưu hành nội bộ - Đề cử dự án xuất sắc © 2024</p>
          <p className="mt-1 opacity-50">Viết bởi: Nguyễn Thanh Lâm</p>
        </footer>
      </div>
    </div>
  );
};

export default Infographic;
