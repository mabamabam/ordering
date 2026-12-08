document.addEventListener("DOMContentLoaded", function(){

        // 도마뱀
        window.addEventListener("scroll", () => {
            const y = window.scrollY;

            document.querySelector(".bg").style.transform =
                `translateY(${y * 0.15}px)`;
        });

        
        // 마우스
        const glow = document.querySelector(".cursor-glow");

        document.addEventListener("mousemove", (e)=>{

            glow.style.left = e.clientX + "px";
            glow.style.top = e.clientY + "px";

        });

    
        // readymade gallery
        const gallery = document.getElementById("gallery");

        const galleryData = [
                        {unsold: "images/red/25.jpg"},
            {unsold: "images/black/15.jpg"},
            {unsold: "images/black/166.webp"},
            {unsold: "images/black/85.jpg"},
            {unsold: "images/black/58.jpg"},
            {unsold: "images/black/73.jpg"},
            {unsold: "images/black/97.jpg"},
            {unsold: "images/black/138.webp"},
            {unsold: "images/black/29.webp"},
            {unsold: "images/black/87.jpg"},
            {unsold: "images/blue/61.jpg"},
            {unsold: "images/black/57.jpg"},
            {unsold: "images/black/69.jpg"},
            {unsold: "images/white/44.jpg"},
            {unsold: "images/white/107.jpg"},
            {unsold: "images/white/18.jpg"},
            {unsold: "images/white/149.webp"},
            {unsold: "images/white/158.webp"},
            {unsold: "images/white/144.webp"},
            {unsold: "images/yell/106.jpg"},
            {unsold: "images/yell/92.jpg"},
            {unsold: "images/yell/123.jpg"},
            {unsold: "images/yell/108(2).webp"},
            {unsold: "images/yell/47.jpg"},
            {unsold: "images/yell/114.jpg"},
            {unsold: "images/yell/22.jpg"},
            {unsold: "images/green/147.webp"},
            {unsold: "images/green/132.webp"},
            {unsold: "images/green/12.jpg"},
            {unsold: "images/green/74.jpg"},
            {unsold: "images/green/54.jpg"},
            {unsold: "images/green/66.jpg"},
            {unsold: "images/green/151.webp"},
            {unsold: "images/green/164.webp"},
            {unsold: "images/green/94.jpg"},
            {unsold: "images/green/141.webp"},
            {unsold: "images/green/59.webp"},
            {unsold: "images/green/102.jpg"},
            {unsold: "images/green/31.jpg"},
            {unsold: "images/blue/28.jpg"},
            {unsold: "images/blue/145.webp"},
            {unsold: "images/blue/95.jpg"},
            {unsold: "images/blue/111.jpg"},
            {unsold: "images/blue/64.jpg"},
            {unsold: "images/blue/40.webp"},
            {unsold: "images/blue/148.webp"},
            {unsold: "images/blue/153.webp"},
            {unsold: "images/blue/33.jpg"},
            {unsold: "images/blue/72.jpg"},
            {unsold: "images/blue/81.jpg"},
            {unsold: "images/blue/45.jpg"},
            {unsold: "images/white/136.webp"},
            {unsold: "images/blue/154.webp"},
            {unsold: "images/blue/155.webp"},
            {unsold: "images/blue/27.jpg"},
            {unsold: "images/blue/8.jpg"},
            {unsold: "images/blue/156.webp"},
            {unsold: "images/blue/46.webp"},
            {unsold: "images/blue/120.webp"},
            {unsold: "images/blue/105.jpg"},
            {unsold: "images/blue/167.webp"},
            {unsold: "images/blue/99.jpg"},
            {unsold: "images/white/161.webp"},
            {unsold: "images/white/86.webp"},
            {unsold: "images/white/113.jpg"},
            {unsold: "images/white/104.jpg"},
            {unsold: "images/white/128.webp"},
            {unsold: "images/white/134.webp"},
            {unsold: "images/red/127.webp"},
            {unsold: "images/red/165.webp"},
            {unsold: "images/red/112.jpg"},
            {unsold: "images/red/121.jpg"},
            {unsold: "images/red/30.jpg"},
            {unsold: "images/red/56.jpg"},
            {unsold: "images/red/146.webp"},
            {unsold: "images/red/100.webp"},
            {unsold: "images/red/140.webp"},
            {unsold: "images/red/68.jpg"},
            {unsold: "images/red/129.webp"},
            {unsold: "images/red/93.jpg"},
            {unsold: "images/yell/7.webp"},
            {unsold: "images/yell/152.webp"},
            {unsold: "images/yell/16.jpg"},
            {unsold: "images/yell/43.jpg"},
            {unsold: "images/yell/119.jpg"},
            {unsold: "images/yell/41.webp"},
            {unsold: "images/yell/159.webp"},
            {unsold: "images/white/126.jpg"},
            {unsold: "images/white/4.jpg"},
            {unsold: "images/black/79.jpg"},
            {unsold: "images/white/168.webp"},
        ];

        function renderGallery() {

        gallery.innerHTML = "";
        galleryData.forEach((item) => {

            const article = document.createElement("article");
            article.classList.add("gallery-item");


            article.innerHTML = `
                <img src="${item.unsold}" />
            `;

            gallery.appendChild(article);

        });

    }

    renderGallery();
    
  
});

