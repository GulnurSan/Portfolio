export const projects = [
    {
        id: 1,
        title: "CorgCPU - 16-bit Pipelined CPU",
        description: "Verilog ile tasarlanmış, 5 aşamalı pipeline mimarisine (IF, ID, EX, MEM, WB) sahip 16-bit işlemci. Data hazard ve control hazard durumları için forwarding mekanizmalarını içerir.",
        tags: ["Verilog", "Vivado", "Logisim", "Assembly", "Computer Architecture"],
        link: "https://github.com/GulnurSan",
        image: "/projects/corgcpu.png" // Placeholder image path, user might need to update this
    },
    {
        id: 2,
        title: "Personal Portfolio V1",
        description: "Şu an incelediğiniz bu web sitesi. Modern web teknolojileri kullanılarak geliştirilmiş, tamamen responsive ve performans odaklı kişisel portfolyo.",
        tags: ["Next.js 14", "React", "Tailwind CSS v4", "Framer Motion", "Lucide Icons"],
        link: "https://github.com/GulnurSan",
        image: "/projects/portfolio-v1.png" // Placeholder image path
    }
];

export const skills = [
    {
        category: "Frontend & Web",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"]
    },
    {
        category: "Backend & Database",
        items: ["PostgreSQL", "Supabase", "SQL", "Python", "Java"]
    },
    {
        category: "Hardware & Systems",
        items: ["Verilog", "Vivado", "Logisim", "Pipeline Architecture", "CPU Design"]
    },
    {
        category: "Tools & DevOps",
        items: ["Git", "GitHub", "VS Code", "System Architecture"]
    }
];

export const experiences = [
    {
        year: "2025",
        title: "Online Intern",
        company: "FLO Group",
        description: "Uzaktan çalışma ortamında kurumsal yazılım geliştirme iş akışlarını deneyimledim. Perakende sektöründe web uygulamaları ve veritabanı sistemlerinin iş süreçlerini nasıl desteklediğini analiz ettim."
    },
    {
        year: "2022 - Present",
        title: "Bilgisayar Mühendisliği (B.Sc.)",
        company: "Konya Gıda ve Tarım Üniversitesi",
        description: "%100 İngilizce eğitim. CPU tasarımı, Full-stack web geliştirme ve Siber Güvenlik temelleri üzerine odaklanıyorum."
    }
];

export const socialLinks = {
    email: "gulnursan@icloud.com",
    linkedin: "https://www.linkedin.com/in/gülnur-şan",
    github: "https://github.com/GulnurSan",
    location: "Konya, Türkiye"
};
