import React, { useState } from 'react';

const App = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  //เพิ่มจำนวนงานได้ไม่จำกัด
  const projects = [
    { 
      id: 1, 
      title: "โครงการพัฒนาอัตลักษณ์ ", 
      description: "โครงการที่ส่งเสริมทักษะอาชีของนักศึกษาาประจำปีการศึกษา 2568",
      tags: [], 
      img: "https://i.postimg.cc/8PbwH6SB/ke-yrt-b-trkhe-ar-wm-khorng-ka-rx-tl-ks'n-IT-2-68-(1)-page-0001.jpg" 
    },
    { 
      id: 2, 
      title: "ค่ายอบรม SMSQ", 
      description: "ค่ายฝึกอบรมที่ฝึกทักษะและประเมินความพร้อมก่อนออกฝึกประสบการณ์",
      tags: [], 
      img: "https://i.postimg.cc/gkK4DZWx/na-yxph-r-ks'-x-nt-ahel-k-ke-yrt-b-trsmsq2025-(1)-page-0001.jpg" 
    },
    { 
      id: 3, 
      title: "เเข่งขันกีฬาเซปักตะกร้อ", 
      description: "รายการกีฬาอาชีวะประจำปี2568 รางวัลชนะเลิศอันดับที่ 1 ภาคเหนือ",
      tags: [], 
      img: "https://i.postimg.cc/GpmfYjT2/055cd9e8-c69a-49a4-96d0-e9617137085b.jpg" 
    }
    ,{ 
      id: 4, 
      title: "แข่งขันบอลเดินสาย", 
      description: "รายการ กินลมชมดอยคัพประจำปี2568 รางวัลชนะเลิศอันดับที่ 1",
      tags: [], 
      img: "https://i.postimg.cc/N0jnTx2B/9b4f8215-5458-4ef2-b21d-a9e01db9e3d0.jpg" 
    }
    ,{ 
      id: 5, 
      title: "แข่งขันกีฬาเซปักตะกร้อ", 
      description: "รายการกีฬานักเรียนประจำปี 2568 รางวัลชนะเลิศอันดับที่ 1 เชียงใหม่",
      tags: [], 
      img: "https://i.postimg.cc/tCpw1d3J/e01dfff7-03b0-470b-8375-997b5a4bfd67.jpg" 
    }
    ,{ 
      id: 6, 
      title: "แข่งขันบอลเดินสาย", 
      description: "รายการเตะบอลบุฟเฟต์ประจำปี2568 รางวัลชนะเลิศอันดับที่ 1",
      tags: [], 
      img: "https://i.postimg.cc/P5h9fHtD/669775709-1483733153224925-7738944457313149825-n.jpg" 
    }
    ,{ 
      id: 7, 
      title: "แข่งขันกีฬาเซปักตะกร้อ", 
      description: "รายการกีฬานักเรียนจังหวัดลำพูนประจำปี 2567 รางวัลชนะเลิศอันดับที่ 1",
      tags: [], 
      video : "/222.mp4" 
    }
    ,{ 
      id: 8, 
      title: "แข่งขันกีฬาเซปักตะกร้อ", 
      description: "รายการกีฬาซีเกมประจำปี 2566 รางวัลรองชนะเลิศอันดับที่ 1",
      tags: [], 
      video : "/111.mp4"
    },
    {
    id: 9, 
      title: "แข่งขันกีฬาเซปักตะกร้อ", 
      description: "รายการกีฬานักดรียนประจำปี2566 รางวัลชนะเลิศอันดับที่ 1",
      tags: [], 
      img: "https://i.postimg.cc/WpnSHBZs/d04f7242-d285-486d-ac69-c50aa3c7707d.jpg"
    }
  ];

  const socialLinks = [
    { name: 'Facebook', url: 'https://web.facebook.com/apirak.intalake', icon: 'https://cdn-icons-png.flaticon.com/512/733/733547.png', color: 'hover:border-blue-500' },
    { name: 'Instagram', url: 'https://www.instagram.com/v4biydkn.in/?hl=en', icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png', color: 'hover:border-pink-500' },
    { name: 'Github', url: 'https://github.com/Apiraki1', icon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png', color: 'hover:border-white' }
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-cyan-500/30">
      
      <section className="pt-32 pb-20 px-6 text-center">
        
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 inline-block shadow-[0_0_30px_rgba(6,182,212,0.3)] rounded-full">
            <div className="w-32 h-32 md:w-60 md:h-60 rounded-full border-4 border-cyan-500/30 p-1 bg-slate-800">
              <img 
                src="https://i.postimg.cc/76HNFt9n/b2557a24-3721-46aa-8452-58e232ce8e76.jpg" 
                className="w-full h-full object-cover rounded-full"
                alt="Apirak"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight">
            APIRAK <span className="text-cyan-400 uppercase">Intalake</span>
          </h1>
          
          <div className="text-slate-400 mb-10 text-lg md:text-xl font-medium">
            <p>วิทยาลัยเทคโนโลยีพายัพและบริหารธุรกิจ</p>
            <p className="text-cyan-500/80">สาขาเทคโนโลยีสารสนเทศ (ปวส. 1)</p>
          </div>

          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:scale-110 shadow-lg ${link.color}`}
              >

                <img src={link.icon} className="w-5 h-5 invert opacity-80" alt={link.name} />
                <span className="text-xs font-bold uppercase tracking-widest">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-white/5">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-white italic tracking-tighter uppercase">My Projects</h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((item) => (
  <div 
    key={item.id} 
    className="group bg-slate-800/30 rounded-[2rem] overflow-hidden border border-white/5 cursor-pointer hover:border-cyan-500/50 hover:bg-slate-800/60 transition-all duration-500 shadow-2xl"
    onClick={() => item.img ? setSelectedImg(item.img) : null}
  >

    <div className="aspect-video overflow-hidden relative">
      {item.video ? (
        <video 
          className="w-full h-full object-cover"
          controls
          muted
          playsInline
        >

          <source src={item.video} type="video/mp4" />
          เบราว์เซอร์ไม่รองรับวิดีโอ
        </video>
      ) 
      : (
        <img 
          src={item.img} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          alt={item.title} 
        />
      )}
      
      <div className="absolute inset-0 bg-cyan-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>

    <div className="p-8">
      <div className="flex gap-2 mb-4">
        {item.tags.map(tag => (
          <span key={tag} className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] border border-cyan-400/20 px-2 py-0.5 rounded">
            {tag}
          </span>
        ))}

      </div>
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
        {item.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
        {item.description}
      </p>
    </div>
  </div>
))}
        </div>
      </section>


      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-300" 
          onClick={() => setSelectedImg(null)}
        >

          <div className="relative animate-in zoom-in-95 duration-300">
            <img 
              src={selectedImg} 
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl border border-white/10" 
              alt="Preview" 
            />

            <p className="text-center text-slate-500 text-xs mt-4 tracking-widest uppercase">Click anywhere to close</p>
          </div>
        </div>
      )}


      <footer className="py-20 text-center text-slate-600 text-[10px] tracking-[0.4em] uppercase">
        <p>© 2026 Apirak Intalake • </p>
      </footer>
    </div>
  );
};

export default App;